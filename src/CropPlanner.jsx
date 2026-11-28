
import { useState, useEffect } from "react";
import { auth, db } from "./firebase";
import { ref, get, set, remove } from "firebase/database";
import "./CropPlanner.css";

const text = {
  en: {
    title: "Crop Planner",
    subtitle: "Plan and manage your farming activities.",
    add: "Add New Crop",
    name: "Crop Name",
    select: "Select Crop",
    other: "Other Crop",
    custom: "Enter Crop Name",
    area: "Field Area (Acres)",
    date: "Sowing Date",
    irrigation: "Last Irrigation Date",
    fertilizer: "Fertilizer Details",
    notes: "Additional Notes",
    save: "Save Crop",
    saved: "My Saved Crops",
    empty: "No crops added yet.",
    delete: "Delete",
    success: "Crop saved successfully!",
    required: "Please enter valid crop details.",
    optional: "Optional",
    wheat: "Wheat",
    rice: "Rice",
    maize: "Maize",
    sugarcane: "Sugarcane",
    cotton: "Cotton",
    potato: "Potato",
    mustard: "Mustard",
  },
  hi: {
    title: "फसल योजना",
    subtitle: "अपनी खेती और फसलों की जानकारी संभालें।",
    add: "नई फसल जोड़ें",
    name: "फसल का नाम",
    select: "फसल चुनें",
    other: "अन्य फसल",
    custom: "फसल का नाम लिखें",
    area: "खेत का क्षेत्रफल (एकड़)",
    date: "बुवाई की तारीख",
    irrigation: "पिछली सिंचाई की तारीख",
    fertilizer: "खाद की जानकारी",
    notes: "अतिरिक्त जानकारी",
    save: "फसल सेव करें",
    saved: "मेरी सेव की गई फसलें",
    empty: "अभी कोई फसल नहीं जोड़ी गई।",
    delete: "हटाएं",
    success: "फसल सफलतापूर्वक सेव हो गई!",
    required: "फसल की सही जानकारी भरें।",
    optional: "वैकल्पिक",
    wheat: "गेहूं",
    rice: "धान",
    maize: "मक्का",
    sugarcane: "गन्ना",
    cotton: "कपास",
    potato: "आलू",
    mustard: "सरसों",
  },
  pa: {
    title: "ਫਸਲ ਯੋਜਨਾ",
    subtitle: "ਆਪਣੀਆਂ ਫਸਲਾਂ ਅਤੇ ਖੇਤੀ ਦੀ ਜਾਣਕਾਰੀ ਸੰਭਾਲੋ।",
    add: "ਨਵੀਂ ਫਸਲ ਜੋੜੋ",
    name: "ਫਸਲ ਦਾ ਨਾਮ",
    select: "ਫਸਲ ਚੁਣੋ",
    other: "ਹੋਰ ਫਸਲ",
    custom: "ਫਸਲ ਦਾ ਨਾਮ ਲਿਖੋ",
    area: "ਖੇਤ ਦਾ ਰਕਬਾ (ਏਕੜ)",
    date: "ਬਿਜਾਈ ਦੀ ਤਾਰੀਖ",
    irrigation: "ਪਿਛਲੀ ਸਿੰਚਾਈ ਦੀ ਤਾਰੀਖ",
    fertilizer: "ਖਾਦ ਦੀ ਜਾਣਕਾਰੀ",
    notes: "ਵਾਧੂ ਜਾਣਕਾਰੀ",
    save: "ਫਸਲ ਸੇਵ ਕਰੋ",
    saved: "ਮੇਰੀਆਂ ਸੇਵ ਕੀਤੀਆਂ ਫਸਲਾਂ",
    empty: "ਅਜੇ ਕੋਈ ਫਸਲ ਨਹੀਂ ਜੋੜੀ ਗਈ।",
    delete: "ਹਟਾਓ",
    success: "ਫਸਲ ਸਫਲਤਾਪੂਰਵਕ ਸੇਵ ਹੋ ਗਈ!",
    required: "ਫਸਲ ਦੀ ਸਹੀ ਜਾਣਕਾਰੀ ਭਰੋ।",
    optional: "ਵਿਕਲਪਿਕ",
    wheat: "ਕਣਕ",
    rice: "ਝੋਨਾ",
    maize: "ਮੱਕੀ",
    sugarcane: "ਗੰਨਾ",
    cotton: "ਕਪਾਹ",
    potato: "ਆਲੂ",
    mustard: "ਸਰ੍ਹੋਂ",
  },
  bn: {
    title: "ফসল পরিকল্পনা",
    subtitle: "আপনার ফসল ও চাষের তথ্য সংরক্ষণ করুন।",
    add: "নতুন ফসল যোগ করুন",
    name: "ফসলের নাম",
    select: "ফসল নির্বাচন করুন",
    other: "অন্যান্য ফসল",
    custom: "ফসলের নাম লিখুন",
    area: "জমির পরিমাণ (একর)",
    date: "বপনের তারিখ",
    irrigation: "শেষ সেচের তারিখ",
    fertilizer: "সারের তথ্য",
    notes: "অতিরিক্ত তথ্য",
    save: "ফসল সংরক্ষণ করুন",
    saved: "আমার সংরক্ষিত ফসল",
    empty: "এখনও কোনো ফসল যোগ করা হয়নি।",
    delete: "মুছুন",
    success: "ফসল সফলভাবে সংরক্ষিত হয়েছে!",
    required: "সঠিক ফসলের তথ্য দিন।",
    optional: "ঐচ্ছিক",
    wheat: "গম",
    rice: "ধান",
    maize: "ভুট্টা",
    sugarcane: "আখ",
    cotton: "তুলা",
    potato: "আলু",
    mustard: "সরিষা",
  },
};

const cropOptions = [
  "wheat",
  "rice",
  "maize",
  "sugarcane",
  "cotton",
  "potato",
  "mustard",
  "other",
];

const emptyForm = {
  crop: "",
  customCrop: "",
  area: "",
  sowingDate: "",
  irrigationDate: "",
  fertilizer: "",
  notes: "",
};

export default function CropPlanner({ language = "hi" }) {
  const t = text[language] || text.en;

  const [form, setForm] = useState(emptyForm);
  const [crops, setCrops] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  // Firebase se current user ki crops load karo
  useEffect(() => {
    async function loadCrops() {
      const uid = auth.currentUser?.uid;

      if (!uid) {
        setCrops([]);
        localStorage.setItem("agromitra-crops", "[]");
        setLoading(false);
        return;
      }

      try {
        const snapshot = await get(
          ref(db, `users/${uid}/crops`)
        );

        if (snapshot.exists()) {
          const data = snapshot.val();

          const savedCrops = Object.entries(data).map(
            ([id, crop]) => ({
              ...crop,
              id,
            })
          );

          setCrops(savedCrops);

          // Crop History compatibility cache
          localStorage.setItem(
            "agromitra-crops",
            JSON.stringify(savedCrops)
          );
        } else {
          setCrops([]);
          localStorage.setItem("agromitra-crops", "[]");
        }
      } catch (error) {
        console.error("Crop loading error:", error);
        setMessage("Unable to load crops. Please refresh.");
      } finally {
        setLoading(false);
      }
    }

    loadCrops();
  }, []);

  function updateField(field, value) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    setMessage("");
  }

  // Firebase mein crop save karo
  async function saveCrop(event) {
    event.preventDefault();

    const cropName =
      form.crop === "other"
        ? form.customCrop.trim()
        : form.crop;

    const area = Number(form.area);

    if (
      !cropName ||
      !Number.isFinite(area) ||
      area <= 0 ||
      !form.sowingDate
    ) {
      setMessage(t.required);
      return;
    }

    const uid = auth.currentUser?.uid;

    if (!uid) {
      setMessage("Please login again.");
      return;
    }

    const newCrop = {
      ...form,
      id:
        typeof crypto !== "undefined" &&
        crypto.randomUUID
          ? crypto.randomUUID()
          : String(Date.now()),
      cropName,
      area,
    };

    try {
      await set(
        ref(db, `users/${uid}/crops/${newCrop.id}`),
        newCrop
      );

      const updated = [newCrop, ...crops];

      setCrops(updated);

      // Crop History ke liye local cache update
      localStorage.setItem(
        "agromitra-crops",
        JSON.stringify(updated)
      );

      setForm(emptyForm);
      setMessage(t.success);
    } catch (error) {
      console.error("Crop saving error:", error);
      setMessage("Unable to save crop. Please try again.");
    }
  }

  // Firebase se crop delete karo
  async function deleteCrop(id) {
    const uid = auth.currentUser?.uid;

    if (!uid) {
      setMessage("Please login again.");
      return;
    }

    try {
      await remove(
        ref(db, `users/${uid}/crops/${id}`)
      );

      const updated = crops.filter(
        (crop) => crop.id !== id
      );

      setCrops(updated);

      localStorage.setItem(
        "agromitra-crops",
        JSON.stringify(updated)
      );
    } catch (error) {
      console.error("Crop deletion error:", error);
      setMessage("Unable to delete crop. Please try again.");
    }
  }

  function displayCropName(crop) {
    return text.en[crop.cropName]
      ? t[crop.cropName]
      : crop.cropName;
  }

  if (loading) {
    return (
      <div className="crop-planner">
        <p>Loading your saved crops...</p>
      </div>
    );
  }

  return (
    <div className="crop-planner">
      <div className="crop-planner-header">
        <span>🌾 AgroMitra AI</span>
        <h1>{t.title}</h1>
        <p>{t.subtitle}</p>
      </div>

      <div className="crop-planner-panel">
        <h2>🌱 {t.add}</h2>

        <form onSubmit={saveCrop}>
          <div className="crop-planner-grid">
            <label>
              {t.name}
              <select
                value={form.crop}
                onChange={(e) =>
                  updateField("crop", e.target.value)
                }
                required
              >
                <option value="">{t.select}</option>

                {cropOptions.map((crop) => (
                  <option key={crop} value={crop}>
                    {t[crop]}
                  </option>
                ))}
              </select>
            </label>

            {form.crop === "other" && (
              <label>
                {t.custom}
                <input
                  value={form.customCrop}
                  onChange={(e) =>
                    updateField("customCrop", e.target.value)
                  }
                  required
                />
              </label>
            )}

            <label>
              {t.area}
              <input
                type="number"
                min="0.01"
                step="any"
                value={form.area}
                onChange={(e) =>
                  updateField("area", e.target.value)
                }
                placeholder="e.g. 2.5"
                required
              />
            </label>

            <label>
              {t.date}
              <input
                type="date"
                value={form.sowingDate}
                onChange={(e) =>
                  updateField("sowingDate", e.target.value)
                }
                required
              />
            </label>

            <label>
              {t.irrigation}
              <input
                type="date"
                value={form.irrigationDate}
                onChange={(e) =>
                  updateField("irrigationDate", e.target.value)
                }
              />
            </label>
          </div>

          <label>
            {t.fertilizer} ({t.optional})
            <textarea
              rows="2"
              value={form.fertilizer}
              onChange={(e) =>
                updateField("fertilizer", e.target.value)
              }
            />
          </label>

          <label>
            {t.notes} ({t.optional})
            <textarea
              rows="2"
              value={form.notes}
              onChange={(e) =>
                updateField("notes", e.target.value)
              }
            />
          </label>

          <button
            type="submit"
            className="crop-planner-save"
          >
            💾 {t.save}
          </button>

          {message && (
            <p className="crop-planner-message" role="status">
              {message}
            </p>
          )}
        </form>
      </div>

      <div className="crop-planner-panel">
        <h2>📋 {t.saved}</h2>

        {crops.length === 0 ? (
          <p className="crop-planner-empty">
            {t.empty}
          </p>
        ) : (
          <div className="crop-planner-list">
            {crops.map((crop) => (
              <div
                className="crop-planner-card"
                key={crop.id}
              >
                <div>
                  <h3>
                    🌿 {displayCropName(crop)}
                  </h3>

                  <p>
                    📏 {t.area}: {crop.area}
                  </p>

                  <p>
                    📅 {t.date}: {crop.sowingDate}
                  </p>

                  {crop.irrigationDate && (
                    <p>
                      💧 {t.irrigation}:{" "}
                      {crop.irrigationDate}
                    </p>
                  )}

                  {crop.fertilizer && (
                    <p>
                      🌱 {t.fertilizer}:{" "}
                      {crop.fertilizer}
                    </p>
                  )}

                  {crop.notes && (
                    <p>
                      📝 {t.notes}: {crop.notes}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  className="crop-planner-delete"
                  onClick={() => deleteCrop(crop.id)}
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
