
import { useState, useEffect } from "react";
import { auth, db } from "./firebase";
import { ref, get, set } from "firebase/database";
import "./UserProfile.css";

const labels = {
  hi: {
    title: "मेरी प्रोफाइल",
    subtitle: "अपनी जानकारी जोड़ें और अपडेट करें",
    farmer: "किसान",
    shopkeeper: "दुकानदार",
    name: "पूरा नाम",
    village: "गांव",
    district: "जिला",
    state: "राज्य",
    area: "कुल खेती (एकड़)",
    crop: "मुख्य फसल",
    shop: "दुकान का नाम",
    owner: "मालिक का नाम",
    block: "ब्लॉक",
    phone: "मोबाइल नंबर",
    save: "प्रोफाइल सेव करें",
    saved: "जानकारी सेव हो गई!",
    details: "सेव की गई जानकारी",
    empty: "अभी कोई जानकारी सेव नहीं है",
  },
  en: {
    title: "My Profile",
    subtitle: "Add and update your information",
    farmer: "Farmer",
    shopkeeper: "Shopkeeper",
    name: "Full Name",
    village: "Village",
    district: "District",
    state: "State",
    area: "Total Farm Area (Acres)",
    crop: "Main Crop",
    shop: "Shop Name",
    owner: "Owner Name",
    block: "Block",
    phone: "Mobile Number",
    save: "Save Profile",
    saved: "Profile saved successfully!",
    details: "Saved Information",
    empty: "No information saved yet",
  },
  pa: {
    title: "ਮੇਰੀ ਪ੍ਰੋਫਾਈਲ",
    subtitle: "ਆਪਣੀ ਜਾਣਕਾਰੀ ਜੋੜੋ ਅਤੇ ਅਪਡੇਟ ਕਰੋ",
    farmer: "ਕਿਸਾਨ",
    shopkeeper: "ਦੁਕਾਨਦਾਰ",
    name: "ਪੂਰਾ ਨਾਮ",
    village: "ਪਿੰਡ",
    district: "ਜ਼ਿਲ੍ਹਾ",
    state: "ਰਾਜ",
    area: "ਕੁੱਲ ਖੇਤੀ (ਏਕੜ)",
    crop: "ਮੁੱਖ ਫਸਲ",
    shop: "ਦੁਕਾਨ ਦਾ ਨਾਮ",
    owner: "ਮਾਲਕ ਦਾ ਨਾਮ",
    block: "ਬਲਾਕ",
    phone: "ਮੋਬਾਈਲ ਨੰਬਰ",
    save: "ਪ੍ਰੋਫਾਈਲ ਸੇਵ ਕਰੋ",
    saved: "ਜਾਣਕਾਰੀ ਸੇਵ ਹੋ ਗਈ!",
    details: "ਸੇਵ ਕੀਤੀ ਜਾਣਕਾਰੀ",
    empty: "ਅਜੇ ਕੋਈ ਜਾਣਕਾਰੀ ਸੇਵ ਨਹੀਂ ਹੈ",
  },
  bn: {
    title: "আমার প্রোফাইল",
    subtitle: "আপনার তথ্য যোগ ও আপডেট করুন",
    farmer: "কৃষক",
    shopkeeper: "দোকানদার",
    name: "পুরো নাম",
    village: "গ্রাম",
    district: "জেলা",
    state: "রাজ্য",
    area: "মোট জমি (একর)",
    crop: "প্রধান ফসল",
    shop: "দোকানের নাম",
    owner: "মালিকের নাম",
    block: "ব্লক",
    phone: "মোবাইল নম্বর",
    save: "প্রোফাইল সংরক্ষণ করুন",
    saved: "তথ্য সংরক্ষিত হয়েছে!",
    details: "সংরক্ষিত তথ্য",
    empty: "এখনও কোনো তথ্য সংরক্ষিত নেই",
  },
};

const fields = {
  farmer: ["name", "village", "district", "state", "area", "crop"],
  shopkeeper: ["shop", "owner", "district", "state", "block", "phone"],
};

function readOldProfile(role) {
  try {
    return JSON.parse(
      localStorage.getItem(`agromitra-profile-${role}`) || "{}"
    );
  } catch {
    return {};
  }
}

export default function UserProfile({ language = "hi" }) {
  const t = labels[language] || labels.en;

  const [role, setRole] = useState("farmer");

  const [profiles, setProfiles] = useState({
    farmer: {},
    shopkeeper: {},
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  // Firebase se dono profiles load karna
  useEffect(() => {
    async function loadProfiles() {
      const user = auth.currentUser;

      if (!user) {
        setMessage("Please login first.");
        setLoading(false);
        return;
      }

      try {
        const profileRef = ref(db, `users/${user.uid}/profiles`);
        const snapshot = await get(profileRef);

        let savedProfiles = snapshot.exists()
          ? snapshot.val()
          : {};

        const farmerData =
          savedProfiles.farmer || readOldProfile("farmer");

        const shopkeeperData =
          savedProfiles.shopkeeper || readOldProfile("shopkeeper");

        setProfiles({
          farmer: farmerData,
          shopkeeper: shopkeeperData,
        });
      } catch (error) {
        console.error("Profile loading error:", error);
        setMessage("Unable to load profile. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    loadProfiles();
  }, []);

  const current = profiles[role] || {};

  function changeRole(nextRole) {
    setRole(nextRole);
    setMessage("");
  }

  function update(field, value) {
    setProfiles((old) => ({
      ...old,
      [role]: {
        ...old[role],
        [field]: value,
      },
    }));

    setMessage("");
  }

  // Firebase mein profile save karna
  async function saveProfile(event) {
    event.preventDefault();

    const user = auth.currentUser;

    if (!user) {
      setMessage("Please login first.");
      return;
    }

    setSaving(true);
    setMessage("");

    try {
      await set(
        ref(db, `users/${user.uid}/profiles/${role}`),
        current
      );

      setMessage(t.saved);
    } catch (error) {
      console.error("Profile saving error:", error);
      setMessage("Unable to save profile. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="user-profile">
        <p>Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="user-profile">
      <div className="profile-hero">
        <span>🌱 AgroMitra AI</span>
        <h1>👤 {t.title}</h1>
        <p>{t.subtitle}</p>
      </div>

      <div className="profile-switch">
        <button
          type="button"
          className={role === "farmer" ? "selected" : ""}
          onClick={() => changeRole("farmer")}
        >
          👨‍🌾 {t.farmer}
        </button>

        <button
          type="button"
          className={role === "shopkeeper" ? "selected" : ""}
          onClick={() => changeRole("shopkeeper")}
        >
          🏪 {t.shopkeeper}
        </button>
      </div>

      <div className="profile-panel">
        <h2>
          {role === "farmer" ? t.farmer : t.shopkeeper}
        </h2>

        <form onSubmit={saveProfile}>
          <div className="profile-grid">
            {fields[role].map((field) => (
              <label key={field}>
                {t[field]}

                <input
                  type={
                    field === "area"
                      ? "number"
                      : field === "phone"
                      ? "tel"
                      : "text"
                  }
                  min={field === "area" ? "0" : undefined}
                  step={field === "area" ? "any" : undefined}
                  value={current[field] || ""}
                  onChange={(e) => update(field, e.target.value)}
                  required
                />
              </label>
            ))}
          </div>

          <button
            className="profile-save"
            type="submit"
            disabled={saving}
          >
            💾 {saving ? "Saving..." : t.save}
          </button>

          {message && (
            <p className="profile-message" role="status">
              {message}
            </p>
          )}
        </form>
      </div>

      <div className="profile-panel">
        <h2>📋 {t.details}</h2>

        {fields[role].some((field) => current[field]) ? (
          <div className="profile-details">
            {fields[role].map((field) => (
              <p key={field}>
                <strong>{t[field]}:</strong>{" "}
                {current[field] || "—"}
              </p>
            ))}
          </div>
        ) : (
          <p>{t.empty}</p>
        )}
      </div>
    </div>
  );
}
