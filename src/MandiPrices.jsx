
import { useState } from "react";
import "./MandiPrices.css";

const labels = {
  hi: {
    title: "मंडी भाव",
    subtitle: "अपने क्षेत्र के सरकारी मंडी भाव देखें",
    realTitle: "सरकारी मंडी भाव",
    location: "मेरी लोकेशन",
    state: "राज्य",
    district: "जिला",
    tehsil: "तहसील",
    village: "गांव",
    crop: "फसल चुनें",
    all: "सभी फसलें",
    search: "मंडी भाव खोजें",
    loading: "सरकारी मंडी भाव लोड हो रहे हैं...",
    empty: "इस क्षेत्र में अभी कोई सरकारी भाव उपलब्ध नहीं है।",
    market: "मंडी",
    date: "तारीख",
    min: "न्यूनतम भाव",
    max: "अधिकतम भाव",
    modal: "मॉडल भाव",
    permission: "लोकेशन की अनुमति दें।",
    error: "मंडी भाव प्राप्त नहीं हो सके।",
    saved: "मेरे सेव किए गए भाव",
    add: "मंडी भाव जोड़ें",
    searchSaved: "फसल या मंडी खोजें...",
    delete: "हटाएं",
    noSaved: "अभी कोई भाव सेव नहीं है",
    manual: "ये आपके द्वारा दर्ज किए गए भाव हैं।",
    savedMsg: "मंडी भाव सेव हो गया!",
    noDataHelp: "आपके जिले के लिए सरकारी रिकॉर्ड नहीं मिला। दूसरे नजदीकी जिले का नाम डालकर भी खोज सकते हैं।",
    locationNote: "तहसील और गांव की जानकारी स्थान पहचानने के लिए है। सरकारी भाव मंडी के अनुसार मिलते हैं।",
  },
  en: {
    title: "Mandi Prices",
    subtitle: "Check government mandi prices in your area",
    realTitle: "Government Mandi Prices",
    location: "My Location",
    state: "State",
    district: "District",
    tehsil: "Tehsil",
    village: "Village",
    crop: "Select Crop",
    all: "All Crops",
    search: "Search Mandi Prices",
    loading: "Loading government prices...",
    empty: "No government prices are currently available for this area.",
    market: "Market",
    date: "Date",
    min: "Minimum Price",
    max: "Maximum Price",
    modal: "Modal Price",
    permission: "Please allow location access.",
    error: "Unable to fetch mandi prices.",
    saved: "My Saved Prices",
    add: "Add Mandi Price",
    searchSaved: "Search crop or mandi...",
    delete: "Delete",
    noSaved: "No saved prices yet",
    manual: "These are manually entered prices.",
    savedMsg: "Mandi price saved!",
    noDataHelp: "No government records were found for this district. You can also search using another nearby district.",
    locationNote: "Tehsil and village help identify your location. Government prices are reported mandi-wise.",
  },
  pa: {
    title: "ਮੰਡੀ ਭਾਅ",
    subtitle: "ਆਪਣੇ ਇਲਾਕੇ ਦੇ ਸਰਕਾਰੀ ਮੰਡੀ ਭਾਅ ਵੇਖੋ",
    realTitle: "ਸਰਕਾਰੀ ਮੰਡੀ ਭਾਅ",
    location: "ਮੇਰੀ ਲੋਕੇਸ਼ਨ",
    state: "ਰਾਜ",
    district: "ਜ਼ਿਲ੍ਹਾ",
    tehsil: "ਤਹਿਸੀਲ",
    village: "ਪਿੰਡ",
    crop: "ਫਸਲ ਚੁਣੋ",
    all: "ਸਾਰੀਆਂ ਫਸਲਾਂ",
    search: "ਮੰਡੀ ਭਾਅ ਲੱਭੋ",
    loading: "ਭਾਅ ਲੋਡ ਹੋ ਰਹੇ ਹਨ...",
    empty: "ਇਸ ਇਲਾਕੇ ਲਈ ਕੋਈ ਸਰਕਾਰੀ ਭਾਅ ਨਹੀਂ ਮਿਲਿਆ।",
    market: "ਮੰਡੀ",
    date: "ਤਾਰੀਖ",
    min: "ਘੱਟੋ-ਘੱਟ ਭਾਅ",
    max: "ਵੱਧ ਤੋਂ ਵੱਧ ਭਾਅ",
    modal: "ਮਾਡਲ ਭਾਅ",
    permission: "ਲੋਕੇਸ਼ਨ ਦੀ ਇਜਾਜ਼ਤ ਦਿਓ।",
    error: "ਭਾਅ ਪ੍ਰਾਪਤ ਨਹੀਂ ਹੋ ਸਕੇ।",
    saved: "ਮੇਰੇ ਸੇਵ ਕੀਤੇ ਭਾਅ",
    add: "ਮੰਡੀ ਭਾਅ ਜੋੜੋ",
    searchSaved: "ਫਸਲ ਜਾਂ ਮੰਡੀ ਲੱਭੋ...",
    delete: "ਹਟਾਓ",
    noSaved: "ਕੋਈ ਭਾਅ ਸੇਵ ਨਹੀਂ",
    manual: "ਇਹ ਤੁਹਾਡੇ ਦਰਜ ਕੀਤੇ ਭਾਅ ਹਨ।",
    savedMsg: "ਭਾਅ ਸੇਵ ਹੋ ਗਿਆ!",
    noDataHelp: "ਇਸ ਜ਼ਿਲ੍ਹੇ ਲਈ ਸਰਕਾਰੀ ਰਿਕਾਰਡ ਨਹੀਂ ਮਿਲਿਆ। ਕਿਸੇ ਹੋਰ ਨੇੜਲੇ ਜ਼ਿਲ੍ਹੇ ਨਾਲ ਖੋਜੋ।",
    locationNote: "ਤਹਿਸੀਲ ਅਤੇ ਪਿੰਡ ਸਥਾਨ ਪਛਾਣਨ ਵਿੱਚ ਮਦਦ ਕਰਦੇ ਹਨ। ਭਾਅ ਮੰਡੀ ਅਨੁਸਾਰ ਮਿਲਦੇ ਹਨ।",
  },
  bn: {
    title: "মান্ডির দাম",
    subtitle: "নিজের এলাকার সরকারি বাজারদর দেখুন",
    realTitle: "সরকারি বাজারদর",
    location: "আমার অবস্থান",
    state: "রাজ্য",
    district: "জেলা",
    tehsil: "তহসিল",
    village: "গ্রাম",
    crop: "ফসল নির্বাচন করুন",
    all: "সব ফসল",
    search: "বাজারদর খুঁজুন",
    loading: "দাম লোড হচ্ছে...",
    empty: "এই এলাকার জন্য কোনো সরকারি দাম পাওয়া যায়নি।",
    market: "বাজার",
    date: "তারিখ",
    min: "সর্বনিম্ন দাম",
    max: "সর্বোচ্চ দাম",
    modal: "মডেল দাম",
    permission: "লোকেশনের অনুমতি দিন।",
    error: "দাম পাওয়া যায়নি।",
    saved: "আমার সংরক্ষিত দাম",
    add: "দাম যোগ করুন",
    searchSaved: "ফসল বা বাজার খুঁজুন...",
    delete: "মুছুন",
    noSaved: "কোনো দাম সংরক্ষিত নেই",
    manual: "এগুলো আপনার দেওয়া দাম।",
    savedMsg: "দাম সংরক্ষিত হয়েছে!",
    noDataHelp: "এই জেলার জন্য সরকারি রেকর্ড পাওয়া যায়নি। অন্য কাছাকাছি জেলা দিয়ে খুঁজুন।",
    locationNote: "তহসিল ও গ্রামের তথ্য অবস্থান শনাক্ত করতে সাহায্য করে। সরকারি দাম বাজার অনুযায়ী পাওয়া যায়।",
  },
};

const crops = [
  "All", "Wheat", "Rice", "Maize", "Mustard",
  "Cotton", "Potato", "Sugarcane", "Onion",
  "Banana", "Turmeric",
];

const API_URL = "/api/mandi";

function loadPrices() {
  try {
    const data = JSON.parse(
      localStorage.getItem("agromitra-mandi-prices") || "[]"
    );
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export default function MandiPrices({ language = "hi" }) {
  const t = labels[language] || labels.en;

  const [prices, setPrices] = useState(loadPrices);
  const [search, setSearch] = useState("");

  const [state, setState] = useState("");
  const [district, setDistrict] = useState("");
  const [tehsil, setTehsil] = useState("");
  const [village, setVillage] = useState("");
  const [crop, setCrop] = useState("All");

  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);
  const [apiMessage, setApiMessage] = useState("");
  const [apiInfo, setApiInfo] = useState(null);
  const [message, setMessage] = useState("");
  const [nationalFallback, setNationalFallback] = useState(false);

  const [form, setForm] = useState({
    crop: "Wheat",
    mandi: "",
    district: "",
    price: "",
    date: new Date().toLocaleDateString("en-CA"),
  });

  async function getCurrentLocation() {
    if (!navigator.geolocation) {
      setError("Your browser does not support location.");
      return;
    }

    setLocationLoading(true);
    setError("");
    setApiMessage("");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;

          const url = new URL(
            "https://nominatim.openstreetmap.org/reverse"
          );

          url.searchParams.set("format", "jsonv2");
          url.searchParams.set("lat", latitude);
          url.searchParams.set("lon", longitude);
          url.searchParams.set("addressdetails", "1");

          const response = await fetch(url);

          if (!response.ok) {
            throw new Error("Location lookup failed.");
          }

          const data = await response.json();
          const address = data.address || {};

          const detectedState = address.state || "";
          const detectedDistrict =
            address.state_district ||
            address.county ||
            address.city_district ||
            address.city ||
            "";

          const detectedTehsil =
            address.subdistrict ||
            address.municipality ||
            address.county ||
            "";

          const detectedVillage =
            address.village ||
            address.town ||
            address.suburb ||
            address.hamlet ||
            address.city ||
            "";

          if (detectedState) setState(detectedState);
          if (detectedDistrict) setDistrict(detectedDistrict);
          if (detectedTehsil) setTehsil(detectedTehsil);
          if (detectedVillage) setVillage(detectedVillage);

          if (!detectedState || !detectedDistrict) {
            throw new Error(
              "Could not identify state or district. Please enter them manually."
            );
          }
        } catch (err) {
          setError(err.message);
        } finally {
          setLocationLoading(false);
        }
      },
      () => {
        setError(t.permission);
        setLocationLoading(false);
      },
      {
        enableHighAccuracy: false,
        timeout: 15000,
      }
    );
  }

  async function fetchPrices(event) {
    event?.preventDefault();

    if (!state.trim() || !district.trim()) {
      setError("Please enter state and district.");
      return;
    }

    setLoading(true);
    setError("");
    setApiMessage("");
    setApiInfo(null);
    setNationalFallback(false);
    setSearched(true);
    setRecords([]);

    try {
      const params = new URLSearchParams({
        state: state.trim(),
        district: district.trim(),
      });

      // First: search the selected state and district.
      let response = await fetch(`${API_URL}?${params.toString()}`);
      let data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || t.error);
      }

      let result = Array.isArray(data.records)
        ? data.records
        : [];

      let usedFallback = false;

      // If no district records are available, request available
      // Government records without location filters.
      if (result.length === 0) {
        const fallbackResponse = await fetch(API_URL);
        const fallbackData = await fallbackResponse.json();

        if (!fallbackResponse.ok) {
          throw new Error(fallbackData.error || t.error);
        }

        if (
          Array.isArray(fallbackData.records) &&
          fallbackData.records.length > 0
        ) {
          result = fallbackData.records;
          data = fallbackData;
          usedFallback = true;
        }
      }

      setNationalFallback(usedFallback);

      setApiInfo({
        count: result.length,
        pagesFetched: data.pagesFetched,
        searchMethod: data.searchMethod,
      });

      setApiMessage(
        usedFallback
          ? "Selected district data was unavailable. Showing actual Government AGMARKNET records from other available areas."
          : data.message || ""
      );

      // Filter crop without changing the original government records.
      if (crop !== "All") {
        const query = crop.toLowerCase();

        result = result.filter((item) => {
          const commodity = String(
            item.commodity || ""
          ).toLowerCase();

          if (crop === "Rice") {
            return (
              commodity.includes("rice") ||
              commodity.includes("paddy")
            );
          }

          return commodity.includes(query);
        });
      }

      setRecords(result);
    } catch (err) {
      setError(err.message || t.error);
    } finally {
      setLoading(false);
    }
  }

  function saveManualPrices(updated) {
    try {
      localStorage.setItem(
        "agromitra-mandi-prices",
        JSON.stringify(updated)
      );
      setPrices(updated);
      return true;
    } catch {
      setMessage("Unable to save price.");
      return false;
    }
  }

  function addPrice(event) {
    event.preventDefault();

    if (
      !form.mandi.trim() ||
      !form.district.trim() ||
      !form.price ||
      Number(form.price) <= 0
    ) {
      return;
    }

    const record = {
      ...form,
      mandi: form.mandi.trim(),
      district: form.district.trim(),
      price: Number(form.price),
      id:
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : String(Date.now()),
    };

    if (saveManualPrices([record, ...prices])) {
      setForm((old) => ({
        ...old,
        mandi: "",
        district: "",
        price: "",
      }));

      setMessage(t.savedMsg);
    }
  }

  function deletePrice(id) {
    saveManualPrices(
      prices.filter((item) => item.id !== id)
    );
  }

  const filtered = prices.filter((item) => {
    const query = search.toLowerCase();

    return (
      String(item.crop || "").toLowerCase().includes(query) ||
      String(item.mandi || "").toLowerCase().includes(query) ||
      String(item.district || "").toLowerCase().includes(query)
    );
  });

  const inputStyle = {
    width: "100%",
    padding: "11px",
    border: "1px solid #cbd5d1",
    borderRadius: "8px",
    marginTop: "6px",
    boxSizing: "border-box",
  };

  const cardStyle = {
    background: "white",
    border: "1px solid #dce9df",
    borderRadius: "12px",
    padding: "15px",
    marginTop: "12px",
  };

  return (
    <div className="mandi-page">
      <div className="mandi-hero">
        <span>🌱 AgroMitra AI</span>
        <h1>💰 {t.title}</h1>
        <p>{t.subtitle}</p>
      </div>

      <section
        className="mandi-panel"
        style={{
          background: "#eaf7ee",
          border: "1px solid #b9dfc7",
        }}
      >
        <h2>🌐 {t.realTitle}</h2>
        <p>Government of India - AGMARKNET</p>

        <button
          type="button"
          onClick={getCurrentLocation}
          disabled={locationLoading}
          style={{
            background: "#198754",
            color: "white",
            padding: "12px 18px",
            border: "none",
            borderRadius: "9px",
            cursor: "pointer",
            fontWeight: "bold",
            margin: "10px 0",
          }}
        >
          📍 {locationLoading ? "Locating..." : t.location}
        </button>

        <form onSubmit={fetchPrices}>
          <div className="mandi-grid">
            <label>
              {t.state}
              <input
                style={inputStyle}
                value={state}
                onChange={(e) => setState(e.target.value)}
                placeholder="e.g. Uttarakhand"
                required
              />
            </label>

            <label>
              {t.district}
              <input
                style={inputStyle}
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                placeholder="e.g. Haridwar"
                required
              />
            </label>

            <label>
              {t.tehsil}
              <input
                style={inputStyle}
                value={tehsil}
                onChange={(e) => setTehsil(e.target.value)}
                placeholder="e.g. Roorkee"
              />
            </label>

            <label>
              {t.village}
              <input
                style={inputStyle}
                value={village}
                onChange={(e) => setVillage(e.target.value)}
                placeholder="Enter village name"
              />
            </label>

            <label>
              {t.crop}
              <select
                style={inputStyle}
                value={crop}
                onChange={(e) => setCrop(e.target.value)}
              >
                {crops.map((item) => (
                  <option key={item} value={item}>
                    {item === "All" ? t.all : item}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <p style={{ fontSize: "12px", color: "#52685a" }}>
            ℹ️ {t.locationNote}
          </p>

          <button
            type="submit"
            disabled={loading}
            style={{
              background: "#166534",
              color: "white",
              padding: "12px 20px",
              border: "none",
              borderRadius: "9px",
              marginTop: "15px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            {loading ? t.loading : `🔎 ${t.search}`}
          </button>
        </form>

        {error && (
          <p role="alert" style={{ color: "#b91c1c" }}>
            {error}
          </p>
        )}

        {loading && <p>{t.loading}</p>}

        {!loading && nationalFallback && records.length > 0 && (
          <div
            style={{
              background: "#fff7ed",
              border: "1px solid #fed7aa",
              borderRadius: "10px",
              padding: "12px",
              marginTop: "16px",
              color: "#9a3412",
            }}
          >
            ⚠️ Selected district data is unavailable. These are actual
            Government AGMARKNET records from other available areas,
            not prices confirmed for your selected district. Check the
            market, location and arrival date before using them.
          </div>
        )}

        {!loading && searched && records.length === 0 && (
          <div
            style={{
              background: "#fff7ed",
              border: "1px solid #fed7aa",
              borderRadius: "10px",
              padding: "14px",
              marginTop: "16px",
            }}
          >
            <strong>{t.empty}</strong>
            <p>{apiMessage || t.noDataHelp}</p>
            <p style={{ fontSize: "13px" }}>{t.noDataHelp}</p>
            {apiInfo && (
              <small>
                API records: {apiInfo.count}
                {apiInfo.pagesFetched !== undefined
                  ? ` | Pages checked: ${apiInfo.pagesFetched}`
                  : ""}
              </small>
            )}
          </div>
        )}

        {!loading && records.length > 0 && (
          <div style={{ marginTop: "20px" }}>
            <p>
              <strong>{records.length}</strong> government records found
            </p>

            {records.map((item, index) => (
              <div
                key={`${item.market}-${item.commodity}-${index}`}
                style={cardStyle}
              >
                <h3 style={{ margin: "0 0 8px" }}>
                  🌾 {item.commodity}
                </h3>

                <p>
                  📍 <strong>{t.market}:</strong> {item.market}
                </p>

                <p>
                  {item.district}, {item.state}
                </p>

                <p>
                  <strong>{t.date}:</strong> {item.arrival_date}
                </p>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit,minmax(120px,1fr))",
                    gap: "8px",
                  }}
                >
                  <div>
                    <small>{t.min}</small>
                    <h3>
                      ₹{Number(item.min_price).toLocaleString("en-IN")}
                    </h3>
                  </div>

                  <div>
                    <small>{t.max}</small>
                    <h3>
                      ₹{Number(item.max_price).toLocaleString("en-IN")}
                    </h3>
                  </div>

                  <div>
                    <small>{t.modal}</small>
                    <h3 style={{ color: "#15803d" }}>
                      ₹{Number(item.modal_price).toLocaleString("en-IN")}
                    </h3>
                  </div>
                </div>

                <small>
                  Variety: {item.variety || "N/A"} | Grade: {item.grade || "N/A"}
                </small>
              </div>
            ))}
          </div>
        )}

        <p style={{ fontSize: "12px", color: "#52685a", marginTop: "15px" }}>
          Source: Government of India - AGMARKNET.
          Prices are reported mandi prices, not guaranteed selling prices.
          Always check the arrival date.
        </p>
      </section>

      <div className="mandi-panel">
        <h2>➕ {t.add}</h2>
        <p className="mandi-note">{t.manual}</p>

        <form onSubmit={addPrice}>
          <div className="mandi-grid">
            <label>
              Crop
              <select
                style={inputStyle}
                value={form.crop}
                onChange={(e) =>
                  setForm({ ...form, crop: e.target.value })
                }
              >
                {crops.filter((item) => item !== "All").map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>

            <label>
              Mandi
              <input
                style={inputStyle}
                value={form.mandi}
                onChange={(e) =>
                  setForm({ ...form, mandi: e.target.value })
                }
                required
              />
            </label>

            <label>
              District
              <input
                style={inputStyle}
                value={form.district}
                onChange={(e) =>
                  setForm({ ...form, district: e.target.value })
                }
                required
              />
            </label>

            <label>
              Price (₹ per quintal)
              <input
                style={inputStyle}
                type="number"
                min="0.01"
                step="0.01"
                value={form.price}
                onChange={(e) =>
                  setForm({ ...form, price: e.target.value })
                }
                required
              />
            </label>

            <label>
              Date
              <input
                style={inputStyle}
                type="date"
                value={form.date}
                onChange={(e) =>
                  setForm({ ...form, date: e.target.value })
                }
                required
              />
            </label>
          </div>

          <button className="mandi-save" type="submit">
            💾 {t.add}
          </button>

          {message && (
            <p className="mandi-message" role="status">
              {message}
            </p>
          )}
        </form>
      </div>

      <div className="mandi-panel">
        <h2>📋 {t.saved}</h2>

        <input
          className="mandi-search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t.searchSaved}
        />

        {filtered.length === 0 ? (
          <p>{t.noSaved}</p>
        ) : (
          <div className="mandi-list">
            {filtered.map((item) => (
              <div className="mandi-card" key={item.id}>
                <div>
                  <h3>🌾 {item.crop}</h3>
                  <p>📍 {item.mandi}, {item.district}</p>
                  <strong>
                    ₹{Number(item.price).toLocaleString("en-IN")} / quintal
                  </strong>
                  <p>📅 {item.date}</p>
                </div>

                <button
                  type="button"
                  onClick={() => deletePrice(item.id)}
                >
                  🗑️ {t.delete}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
