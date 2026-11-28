
import { useState, useEffect } from "react";
import { auth, db } from "./firebase";
import { ref, get, set, remove } from "firebase/database";
import "./CropHistory.css";

const words = {
  en: {
    title: "Crop History",
    subtitle: "Keep records of your farming activities.",
    crop: "Select Crop",
    activity: "Activity Type",
    irrigation: "Irrigation",
    fertilizer: "Fertilizer",
    medicine: "Crop Medicine",
    other: "Other Activity",
    date: "Activity Date",
    details: "Activity Details",
    placeholder: "What did you do in the field?",
    save: "Save Activity",
    records: "Activity History",
    empty: "No activities recorded yet.",
    noCrops: "First add a crop in Crop Planner.",
    choose: "Choose a crop",
    delete: "Delete",
    success: "Activity saved successfully!",
    required: "Please complete all required fields.",
    area: "Acres",
  },
  hi: {
    title: "फसल का इतिहास",
    subtitle: "अपनी खेती के सभी कामों का रिकॉर्ड रखें।",
    crop: "फसल चुनें",
    activity: "काम का प्रकार",
    irrigation: "सिंचाई",
    fertilizer: "खाद",
    medicine: "फसल की दवा",
    other: "अन्य काम",
    date: "काम की तारीख",
    details: "काम की जानकारी",
    placeholder: "खेत में क्या काम किया?",
    save: "रिकॉर्ड सेव करें",
    records: "खेती का रिकॉर्ड",
    empty: "अभी कोई रिकॉर्ड नहीं है।",
    noCrops: "पहले Crop Planner में फसल जोड़ें।",
    choose: "फसल चुनें",
    delete: "हटाएं",
    success: "रिकॉर्ड सेव हो गया!",
    required: "सभी जरूरी जानकारी भरें।",
    area: "एकड़",
  },
  pa: {
    title: "ਫਸਲ ਦਾ ਇਤਿਹਾਸ",
    subtitle: "ਆਪਣੀਆਂ ਖੇਤੀ ਗਤੀਵਿਧੀਆਂ ਦਾ ਰਿਕਾਰਡ ਰੱਖੋ।",
    crop: "ਫਸਲ ਚੁਣੋ",
    activity: "ਕੰਮ ਦੀ ਕਿਸਮ",
    irrigation: "ਸਿੰਚਾਈ",
    fertilizer: "ਖਾਦ",
    medicine: "ਫਸਲ ਦੀ ਦਵਾਈ",
    other: "ਹੋਰ ਕੰਮ",
    date: "ਕੰਮ ਦੀ ਤਾਰੀਖ",
    details: "ਕੰਮ ਦੀ ਜਾਣਕਾਰੀ",
    placeholder: "ਖੇਤ ਵਿੱਚ ਕੀ ਕੰਮ ਕੀਤਾ?",
    save: "ਰਿਕਾਰਡ ਸੇਵ ਕਰੋ",
    records: "ਖੇਤੀ ਦਾ ਰਿਕਾਰਡ",
    empty: "ਅਜੇ ਕੋਈ ਰਿਕਾਰਡ ਨਹੀਂ ਹੈ।",
    noCrops: "ਪਹਿਲਾਂ Crop Planner ਵਿੱਚ ਫਸਲ ਜੋੜੋ।",
    choose: "ਫਸਲ ਚੁਣੋ",
    delete: "ਹਟਾਓ",
    success: "ਰਿਕਾਰਡ ਸੇਵ ਹੋ ਗਿਆ!",
    required: "ਸਾਰੀ ਜ਼ਰੂਰੀ ਜਾਣਕਾਰੀ ਭਰੋ।",
    area: "ਏਕੜ",
  },
  bn: {
    title: "ফসলের ইতিহাস",
    subtitle: "আপনার চাষের কাজের রেকর্ড রাখুন।",
    crop: "ফসল নির্বাচন করুন",
    activity: "কাজের ধরন",
    irrigation: "সেচ",
    fertilizer: "সার",
    medicine: "ফসলের ওষুধ",
    other: "অন্যান্য কাজ",
    date: "কাজের তারিখ",
    details: "কাজের বিবরণ",
    placeholder: "জমিতে কী কাজ করেছেন?",
    save: "রেকর্ড সংরক্ষণ করুন",
    records: "চাষের রেকর্ড",
    empty: "এখনও কোনো রেকর্ড নেই।",
    noCrops: "প্রথমে Crop Planner-এ ফসল যোগ করুন।",
    choose: "ফসল নির্বাচন করুন",
    delete: "মুছুন",
    success: "রেকর্ড সংরক্ষিত হয়েছে!",
    required: "সব প্রয়োজনীয় তথ্য দিন।",
    area: "একর",
  },
};

const cropNames = {
  wheat: ["Wheat", "गेहूं", "ਕਣਕ", "গম"],
  rice: ["Rice", "धान", "ਝੋਨਾ", "ধান"],
  maize: ["Maize", "मक्का", "ਮੱਕੀ", "ভুট্টা"],
  sugarcane: ["Sugarcane", "गन्ना", "ਗੰਨਾ", "আখ"],
  cotton: ["Cotton", "कपास", "ਕਪਾਹ", "তুলা"],
  potato: ["Potato", "आलू", "ਆਲੂ", "আলু"],
  mustard: ["Mustard", "सरसों", "ਸਰ੍ਹੋਂ", "সরিষা"],
};

const languageIndex = { en: 0, hi: 1, pa: 2, bn: 3 };

function readSaved(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export default function CropHistory({ language = "hi" }) {
  const t = words[language] || words.en;

  const [crops] = useState(() =>
    readSaved("agromitra-crops")
  );

  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    cropId: "",
    activity: "irrigation",
    date: new Date().toLocaleDateString("en-CA"),
    details: "",
  });

  const [message, setMessage] = useState("");

  // Firebase se logged-in user ka history load karo
  useEffect(() => {
    async function loadHistory() {
      const uid = auth.currentUser?.uid;

      if (!uid) {
        setRecords([]);
        setLoading(false);
        return;
      }

      try {
        const snapshot = await get(
          ref(db, `users/${uid}/cropHistory`)
        );

        if (snapshot.exists()) {
          const data = snapshot.val();

          const savedRecords = Object.entries(data).map(
            ([id, record]) => ({
              ...record,
              id,
            })
          );

          savedRecords.sort((a, b) =>
            String(b.date).localeCompare(String(a.date))
          );

          setRecords(savedRecords);
        } else {
          setRecords([]);
        }
      } catch (error) {
        console.error("History loading error:", error);
        setMessage("Unable to load crop history.");
      } finally {
        setLoading(false);
      }
    }

    loadHistory();
  }, []);

  function getCropName(crop) {
    if (!crop) return "Crop";

    const names = cropNames[crop.cropName];

    return names
      ? names[languageIndex[language] ?? 0]
      : crop.cropName;
  }

  function update(field, value) {
    setForm((old) => ({ ...old, [field]: value }));
    setMessage("");
  }

  // Firebase mein activity save karo
  async function saveActivity(event) {
    event.preventDefault();

    if (
      !form.cropId ||
      !form.activity ||
      !form.date ||
      !form.details.trim()
    ) {
      setMessage(t.required);
      return;
    }

    const uid = auth.currentUser?.uid;

    if (!uid) {
      setMessage("Please login again.");
      return;
    }

    const selectedCrop = crops.find(
      (crop) => String(crop.id) === form.cropId
    );

    const newRecord = {
      ...form,
      id:
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : String(Date.now()),
      cropName: selectedCrop?.cropName || "Crop",
      cropArea: selectedCrop?.area || "",
      details: form.details.trim(),
    };

    try {
      await set(
        ref(db, `users/${uid}/cropHistory/${newRecord.id}`),
        newRecord
      );

      const updated = [newRecord, ...records];

      setRecords(updated);
      setForm((old) => ({ ...old, details: "" }));
      setMessage(t.success);
    } catch (error) {
      console.error("History saving error:", error);
      setMessage("Unable to save activity. Please try again.");
    }
  }

  // Firebase se activity delete karo
  async function deleteActivity(id) {
    const uid = auth.currentUser?.uid;

    if (!uid) {
      setMessage("Please login again.");
      return;
    }

    try {
      await remove(
        ref(db, `users/${uid}/cropHistory/${id}`)
      );

      setRecords((old) =>
        old.filter((record) => record.id !== id)
      );
    } catch (error) {
      console.error("History deletion error:", error);
      setMessage("Unable to delete activity.");
    }
  }

  // Purane records bhi show honge, chahe crop list mein na hon
  const visibleRecords = records;

  return (
    <div className="crop-history">
      <div className="history-hero">
        <span>🌱 AgroMitra AI</span>
        <h1>📖 {t.title}</h1>
        <p>{t.subtitle}</p>
      </div>

      <div className="history-panel">
        <h2>➕ {t.activity}</h2>

        {crops.length === 0 ? (
          <p>{t.noCrops}</p>
        ) : (
          <form onSubmit={saveActivity}>
            <div className="history-grid">
              <label>
                {t.crop}
                <select
                  value={form.cropId}
                  onChange={(e) =>
                    update("cropId", e.target.value)
                  }
                  required
                >
                  <option value="">{t.choose}</option>

                  {crops.map((crop) => (
                    <option
                      key={crop.id}
                      value={String(crop.id)}
                    >
                      {getCropName(crop)} — {crop.area} {t.area}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                {t.activity}
                <select
                  value={form.activity}
                  onChange={(e) =>
                    update("activity", e.target.value)
                  }
                >
                  <option value="irrigation">
                    {t.irrigation}
                  </option>
                  <option value="fertilizer">
                    {t.fertilizer}
                  </option>
                  <option value="medicine">
                    {t.medicine}
                  </option>
                  <option value="other">
                    {t.other}
                  </option>
                </select>
              </label>

              <label>
                {t.date}
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) =>
                    update("date", e.target.value)
                  }
                  required
                />
              </label>
            </div>

            <label>
              {t.details}
              <textarea
                rows="3"
                placeholder={t.placeholder}
                value={form.details}
                onChange={(e) =>
                  update("details", e.target.value)
                }
                required
              />
            </label>

            <button className="history-save" type="submit">
              💾 {t.save}
            </button>

            {message && (
              <p className="history-message" role="status">
                {message}
              </p>
            )}
          </form>
        )}
      </div>

      <div className="history-panel">
        <h2>📋 {t.records}</h2>

        {loading ? (
          <p>Loading your crop history...</p>
        ) : visibleRecords.length === 0 ? (
          <p>{t.empty}</p>
        ) : (
          <div className="history-records">
            {visibleRecords.map((record) => {
              const crop = crops.find(
                (item) => String(item.id) === record.cropId
              );

              const displayCrop =
                crop || { cropName: record.cropName || "Crop" };

              return (
                <div
                  className="history-record"
                  key={record.id}
                >
                  <div>
                    <h3>
                      🌾 {getCropName(displayCrop)}
                    </h3>

                    <p>
                      {t[record.activity] || t.other}
                    </p>

                    <p>📅 {record.date}</p>
                    <p>📝 {record.details}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => deleteActivity(record.id)}
                  >
                    🗑️ {t.delete}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
