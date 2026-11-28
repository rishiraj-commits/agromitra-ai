
const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");

require("dotenv").config({
  path: path.join(__dirname, ".env"),
});

const app = express();
const PORT = 5000;

// --------------------------------------
// GEMINI CONFIGURATION
// --------------------------------------

let geminiClientPromise;

async function getGemini() {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is missing in backend/.env");
  }

  if (!geminiClientPromise) {
    geminiClientPromise = import("@google/genai").then(
      ({ GoogleGenAI }) =>
        new GoogleGenAI({
          apiKey: process.env.GEMINI_API_KEY,
        })
    );
  }

  return geminiClientPromise;
}

// --------------------------------------
// MIDDLEWARE
// --------------------------------------

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
      "http://localhost:5175",
      "http://localhost:5176",
    ],
  })
);

app.use(express.json());

const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: {
    fileSize: 8 * 1024 * 1024,
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Please upload a valid image."));
    }
  },
});

// --------------------------------------
// BACKEND TEST
// --------------------------------------

app.get("/", (req, res) => {
  res.json({
    message: "AgroMitra AI Backend is running!",
    ai: "Gemini",
    mandi: "AGMARKNET",
  });
});

// --------------------------------------
// AI CROP DOCTOR
// --------------------------------------

app.post(
  "/api/crop-doctor",
  upload.single("photo"),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          error: "Please upload a crop photo.",
        });
      }

      const crop = req.body.crop || "Unknown";
      const symptoms = req.body.symptoms || "Not provided";
      const language = req.body.language || "English";

      const base64Image = req.file.buffer.toString("base64");

      const prompt = `
You are AgroMitra AI, an agricultural crop health assistant.

Analyze the uploaded crop photograph carefully.

Farmer's crop: ${crop}
Farmer's symptoms: ${symptoms}
Required language: ${language}

Identify:
1. Likely crop name.
2. Possible disease or pest.
3. Visible symptoms.
4. Possible causes.
5. Severity: Low, Medium, High or Uncertain.
6. Recommended immediate steps.
7. Prevention methods.
8. Suitable treatment or medicine category.

Important rules:
- Never invent a disease if the image is unclear.
- Do not claim certainty from an image alone.
- Do not prescribe an exact pesticide dose.
- Ask the farmer to verify chemical treatment and label
  instructions with a qualified local agricultural expert.
- Mention if a clearer photo is required.
- Use simple language understandable to farmers.

Return the result in ${language}.

Use these headings:
Crop Name:
Possible Disease:
Symptoms:
Possible Causes:
Severity:
Treatment:
Prevention:
Medicine Recommendation:
Confidence:
      `;

      console.log("Crop Doctor request received.");
      console.log("Crop:", crop);

      const ai = await getGemini();

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: [
          {
            inlineData: {
              mimeType: req.file.mimetype,
              data: base64Image,
            },
          },
          {
            text: prompt,
          },
        ],
      });

      const diagnosis = response.text;

      if (!diagnosis) {
        return res.status(502).json({
          error: "Gemini returned an empty response. Please try again.",
        });
      }

      console.log("Crop Doctor diagnosis completed.");

      return res.json({
        success: true,
        diagnosis,
      });
    } catch (error) {
      console.error("Gemini Crop Doctor Error:", error);

      const status = error.status || error.code;

      if (status === 503 || status === 429) {
        return res.status(503).json({
          error: "Gemini is temporarily busy. Please try again shortly.",
        });
      }

      if (status === 404) {
        return res.status(502).json({
          error: "Gemini model is unavailable. Check model access.",
        });
      }

      if (status === 401 || status === 403) {
        return res.status(502).json({
          error: "Gemini API key is invalid or does not have access.",
        });
      }

      return res.status(500).json({
        error: "AI crop analysis failed. Check backend terminal.",
      });
    }
  }
);

// --------------------------------------
// GOVERNMENT MANDI API - AGMARKNET
// --------------------------------------

const MANDI_RESOURCE_ID =
  "9ef84268-d588-465a-a308-a864a43d0070";

function normalize(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}

function getVariants(value, type) {
  const original = String(value || "").trim();

  if (!original) return [];

  const variants = [original];

  if (type === "state") {
    if (normalize(original) === "uttarakhand") {
      variants.push("Uttaranchal");
    }

    if (normalize(original) === "uttaranchal") {
      variants.push("Uttarakhand");
    }
  }

  if (type === "district") {
    if (normalize(original) === "haridwar") {
      variants.push("Hardwar");
    }

    if (normalize(original) === "hardwar") {
      variants.push("Haridwar");
    }
  }

  return [...new Set(variants)];
}

function recordMatches(record, state, district) {
  const stateVariants = getVariants(state, "state").map(normalize);
  const districtVariants = getVariants(district, "district").map(normalize);

  const recordState = normalize(record.state);
  const recordDistrict = normalize(record.district);

  const stateOK =
    !state || stateVariants.includes(recordState);

  const districtOK =
    !district || districtVariants.includes(recordDistrict);

  return stateOK && districtOK;
}

// Fetch pages from Government API
async function fetchMandiPages(apiKey, filters = {}) {
  const records = [];
  const pageSize = 100;
  const maxPages = 10;

  let pagesFetched = 0;
  let total = null;

  for (let page = 0; page < maxPages; page++) {
    const url = new URL(
      `https://api.data.gov.in/resource/${MANDI_RESOURCE_ID}`
    );

    url.searchParams.set("api-key", apiKey);
    url.searchParams.set("format", "json");
    url.searchParams.set("limit", String(pageSize));
    url.searchParams.set("offset", String(page * pageSize));

    // State filter: supports both API field formats
    if (filters.state) {
      const stateField =
        filters.stateField || "state.keyword";

      url.searchParams.set(
        `filters[${stateField}]`,
        filters.state
      );
    }

    if (filters.district) {
      url.searchParams.set(
        "filters[district]",
        filters.district
      );
    }

    if (filters.market) {
      url.searchParams.set(
        "filters[market]",
        filters.market
      );
    }

    if (filters.commodity) {
      url.searchParams.set(
        "filters[commodity]",
        filters.commodity
      );
    }

    const response = await fetch(url, {
      signal: AbortSignal.timeout(20000),
    });

    if (!response.ok) {
      throw new Error(
        `Government API returned HTTP ${response.status}`
      );
    }

    const data = await response.json();

    if (!Array.isArray(data.records)) {
      throw new Error(
        data.message ||
        data.error ||
        "Government API returned unexpected data."
      );
    }

    pagesFetched++;
    records.push(...data.records);

    if (
      data.total !== undefined &&
      Number.isFinite(Number(data.total))
    ) {
      total = Number(data.total);
    }

    if (
      data.records.length < pageSize ||
      (total !== null && records.length >= total)
    ) {
      break;
    }
  }

  return {
    records,
    pagesFetched,
    total,
  };
}

// --------------------------------------
// MANDI SEARCH ROUTE
// --------------------------------------

app.get("/api/mandi", async (req, res) => {
  const attempts = [];

  try {
    const apiKey = process.env.DATA_GOV_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: "DATA_GOV_API_KEY is missing in backend/.env",
      });
    }

    const state = String(req.query.state || "").trim();
    const district = String(req.query.district || "").trim();
    const market = String(req.query.market || "").trim();
    const commodity = String(req.query.commodity || "").trim();

    const stateVariants = getVariants(state, "state");
    const districtVariants = getVariants(district, "district");

    let matchedRecords = [];
    let pagesFetched = 0;
    let searchMethod = "";

    async function runSearch(filters, description) {
      const result = await fetchMandiPages(apiKey, filters);

      pagesFetched += result.pagesFetched;

      const matches = result.records.filter((record) =>
        recordMatches(record, state, district)
      );

      attempts.push({
        method: description,
        apiRecords: result.records.length,
        matchingRecords: matches.length,
      });

      console.log(
        `Mandi attempt: ${description} | API: ${result.records.length} | Matches: ${matches.length}`
      );

      return matches;
    }

    // 1. State + District search using both state field formats
    if (state && district) {
      searchLoop:
      for (const stateField of ["state.keyword", "state"]) {
        for (const stateName of stateVariants) {
          for (const districtName of districtVariants) {
            const matches = await runSearch(
              {
                state: stateName,
                stateField,
                district: districtName,
                market,
                commodity,
              },
              `${stateField}: ${stateName} + ${districtName}`
            );

            matchedRecords.push(...matches);

            if (matchedRecords.length > 0) {
              searchMethod = "State + District";
              break searchLoop;
            }
          }
        }
      }
    }

    // 2. District-only fallback
    if (matchedRecords.length === 0 && district) {
      for (const districtName of districtVariants) {
        const matches = await runSearch(
          {
            district: districtName,
            market,
            commodity,
          },
          `District only: ${districtName}`
        );

        matchedRecords.push(...matches);

        if (matchedRecords.length > 0) {
          searchMethod = "District fallback";
          break;
        }
      }
    }

    // 3. State-only fallback using both field formats
    if (matchedRecords.length === 0 && state) {
      stateLoop:
      for (const stateField of ["state.keyword", "state"]) {
        for (const stateName of stateVariants) {
          const matches = await runSearch(
            {
              state: stateName,
              stateField,
              market,
              commodity,
            },
            `State only: ${stateField} = ${stateName}`
          );

          matchedRecords.push(...matches);

          if (matchedRecords.length > 0) {
            searchMethod = "State fallback";
            break stateLoop;
          }
        }
      }
    }

    // 4. General latest records when no location is supplied
    if (!state && !district) {
      const result = await fetchMandiPages(apiKey, {
        market,
        commodity,
      });

      pagesFetched += result.pagesFetched;
      matchedRecords = result.records;
      searchMethod = "General latest records";

      attempts.push({
        method: "General latest records",
        apiRecords: result.records.length,
        matchingRecords: result.records.length,
      });
    }

    // Remove duplicate records
    const uniqueRecords = Array.from(
      new Map(
        matchedRecords.map((record) => [
          [
            record.state,
            record.district,
            record.market,
            record.commodity,
            record.arrival_date,
          ].join("|"),
          record,
        ])
      ).values()
    );

    console.log("Mandi search completed:", {
      state,
      district,
      count: uniqueRecords.length,
      pagesFetched,
      searchMethod,
    });

    return res.json({
      source: "Government of India - AGMARKNET",
      state,
      district,
      count: uniqueRecords.length,
      pagesFetched,
      searchMethod,
      attempts,
      message:
        uniqueRecords.length > 0
          ? "Government mandi records retrieved successfully."
          : "The Government API did not return matching records. This may mean the current dataset has no matching entries for this location.",
      records: uniqueRecords,
    });
  } catch (error) {
    console.error("Mandi API error:", error);

    return res.status(500).json({
      error: "Unable to fetch mandi prices.",
      details: error.message,
      attempts,
    });
  }
});

// --------------------------------------
// ERROR HANDLING
// --------------------------------------

app.use((error, req, res, next) => {
  console.error("Server error:", error);

  if (error instanceof multer.MulterError) {
    return res.status(400).json({
      error: "Image upload failed. Maximum image size is 8 MB.",
    });
  }

  if (error.message === "Please upload a valid image.") {
    return res.status(400).json({
      error: error.message,
    });
  }

  return res.status(500).json({
    error: "Something went wrong on the server.",
  });
});

// --------------------------------------
// START SERVER
// --------------------------------------

app.listen(PORT, () => {
  console.log(
    `AgroMitra AI Backend running at http://localhost:${PORT}`
  );

  console.log("AI Provider: Gemini");
  console.log("Crop Doctor: Ready");
  console.log("Mandi API: Ready");
});
