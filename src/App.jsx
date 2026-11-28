
import { useState, useEffect } from "react";

import {
  onAuthStateChanged,
  signOut,
} from "firebase/auth";

import { ref, get } from "firebase/database";
import { auth, db } from "./firebase";

import Login from "./Login";
import Weather from "./Weather";
import BaseDashboard from "./BaseDashboard";
import CropPlanner from "./CropPlanner";
import CropHistory from "./CropHistory";
import CropDoctor from "./CropDoctor";
import ShopInventory from "./ShopInventory";
import BlockWiseMedicines from "./BlockWiseMedicines";
import StockRecord from "./StockRecord";
import UserProfile from "./UserProfile";
import MandiPrices from "./MandiPrices";
import AIAssistant from "./AIAssistant";
import VoiceAssistant from "./VoiceAssistant";

import { translations } from "./translations";
import "./App.css";

function App() {
  const [page, setPage] = useState("dashboard");
  const [language, setLanguage] = useState("hi");

  const [user, setUser] = useState(null);
  const [userRole, setUserRole] = useState("farmer");
  const [authLoading, setAuthLoading] = useState(true);

  // Firebase authentication + offline cached profile
  useEffect(() => {
    let currentUid = null;

    const unsubscribe = onAuthStateChanged(
      auth,
      async (firebaseUser) => {
        currentUid = firebaseUser?.uid || null;

        if (!firebaseUser) {
          setUser(null);
          setUserRole("farmer");
          setAuthLoading(false);
          return;
        }

        const uid = firebaseUser.uid;
        const cacheKey = `agromitra-profile-${uid}`;

        // Load previously saved profile from browser
        let cachedRole = "farmer";

        try {
          const cachedProfile = JSON.parse(
            localStorage.getItem(cacheKey) || "null"
          );

          if (
            cachedProfile?.role === "farmer" ||
            cachedProfile?.role === "shopkeeper"
          ) {
            cachedRole = cachedProfile.role;
          }
        } catch (error) {
          console.warn("Cached profile error:", error);
        }

        // Open dashboard using existing Firebase session
        setUser(firebaseUser);
        setUserRole(cachedRole);
        setAuthLoading(false);

        // Try fetching latest profile from Firebase
        try {
          const snapshot = await get(
            ref(db, `users/${uid}`)
          );

          // Ignore old response if account changed
          if (currentUid !== uid) return;

          if (snapshot.exists()) {
            const userData = snapshot.val();
            const role = userData.role || "farmer";

            setUserRole(role);

            localStorage.setItem(
              cacheKey,
              JSON.stringify({ role })
            );
          } else {
            setUser(null);
            setUserRole("farmer");
            localStorage.removeItem(cacheKey);
          }
        } catch (error) {
          // Keep cached session when internet is unavailable
          console.warn(
            "Firebase profile unavailable. Using cached profile:",
            error
          );
        }
      }
    );

    return () => {
      currentUid = null;
      unsubscribe();
    };
  }, []);

  async function handleLogout() {
    try {
      await signOut(auth);
      setPage("dashboard");
    } catch (error) {
      console.error("Logout error:", error);
      alert("Logout failed. Please try again.");
    }
  }

  if (authLoading) {
    return (
      <div className="agro-loading-screen">
        🌱 Loading AgroMitra AI...
      </div>
    );
  }

  if (!user) {
    return (
      <Login
        onLogin={(firebaseUser, role) => {
          setUser(firebaseUser);
          setUserRole(role);

          if (firebaseUser?.uid) {
            localStorage.setItem(
              `agromitra-profile-${firebaseUser.uid}`,
              JSON.stringify({
                role: role || "farmer",
              })
            );
          }
        }}
      />
    );
  }

  const t = translations[language] || translations.en;

  const extraNames = {
    hi: {
      history: "फसल का इतिहास",
      inventory: "दुकान का स्टॉक",
      stockRecord: "स्टॉक रिकॉर्ड",
      blockMedicine: "ब्लॉक के अनुसार दवाइयाँ",
      profile: "मेरी प्रोफाइल",
    },
    en: {
      history: "Crop History",
      inventory: "Shop Inventory",
      stockRecord: "Stock Record",
      blockMedicine: "Block-wise Medicines",
      profile: "My Profile",
    },
    pa: {
      history: "ਫਸਲ ਦਾ ਇਤਿਹਾਸ",
      inventory: "ਦੁਕਾਨ ਦਾ ਸਟਾਕ",
      stockRecord: "ਸਟਾਕ ਰਿਕਾਰਡ",
      blockMedicine: "ਬਲਾਕ ਅਨੁਸਾਰ ਦਵਾਈਆਂ",
      profile: "ਮੇਰੀ ਪ੍ਰੋਫਾਈਲ",
    },
    bn: {
      history: "ফসলের ইতিহাস",
      inventory: "দোকানের স্টক",
      stockRecord: "স্টক রেকর্ড",
      blockMedicine: "ব্লক অনুযায়ী ওষুধ",
      profile: "আমার প্রোফাইল",
    },
  };

  const names = extraNames[language] || extraNames.en;

  const menuItems = [
    { id: "dashboard", icon: "🏠", name: t.dashboard },
    { id: "weather", icon: "🌦️", name: t.weather },
    { id: "crops", icon: "🌾", name: t.crops },
    { id: "history", icon: "📖", name: names.history },
    { id: "doctor", icon: "🦠", name: t.doctor },
    { id: "market", icon: "💰", name: t.market },
    { id: "assistant", icon: "🤖", name: t.assistant },
    { id: "inventory", icon: "📦", name: names.inventory },
    { id: "stockRecord", icon: "📋", name: names.stockRecord },
    { id: "blockMedicine", icon: "🧴", name: names.blockMedicine },
    { id: "profile", icon: "👤", name: names.profile },
  ];

  function handleDashboardNavigate(title) {
    const pages = {
      "Crop Planner": "crops",
      "Crop History": "history",
      "Crop Doctor": "doctor",
      "Mandi Prices": "market",
      "AI Assistant": "assistant",
      "Inventory": "inventory",
      "Shop Inventory": "inventory",
      "Stock Record": "stockRecord",
      "Stock Records": "stockRecord",
      "Block-wise Medicines": "blockMedicine",
      "Shop Profile": "profile",
    };

    const target = pages[title];

    if (target) {
      setPage(target);
    } else {
      alert(`${title} ka page next step mein banayenge.`);
    }
  }

  return (
    <div className="agro-layout" lang={language}>
      <style>{`
        .agro-sidebar .agro-brand {
          color: #17633A !important;
          font-size: 25px !important;
          font-weight: 800 !important;
          line-height: 1.5 !important;
          padding: 20px 12px !important;
          white-space: nowrap;
          display: block;
          opacity: 1 !important;
          visibility: visible !important;
        }

        .agro-sidebar .agro-sidebar-caption {
          color: #47765A !important;
        }

        .agro-layout .agro-topbar {
          display: flex !important;
          justify-content: space-between !important;
          align-items: center !important;
          flex-wrap: wrap !important;
          gap: 18px !important;
          height: auto !important;
          min-height: 120px;
          padding: 18px 22px !important;
          overflow: visible !important;
          box-sizing: border-box;
        }

        .agro-topbar-title {
          flex: 1 1 180px;
          min-width: 0;
        }

        .agro-topbar-title h2 {
          color: #17633A !important;
          font-weight: 800 !important;
          margin: 5px 0 !important;
          line-height: 1.4 !important;
        }

        .agro-header-controls {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          justify-content: center;
          gap: 12px;
          flex: 0 0 auto;
          min-width: 180px;
          height: auto !important;
          overflow: visible !important;
        }

        .agro-language-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          min-height: 52px;
          height: auto !important;
          padding: 5px 13px;
          background: #E8F5EC;
          border: 2px solid #69A982;
          border-radius: 13px;
          color: #17633A;
          box-sizing: border-box;
          overflow: visible !important;
        }

        .agro-language-icon {
          font-size: 21px;
          flex-shrink: 0;
        }

        .agro-language-select {
          display: block;
          width: 145px;
          min-width: 145px;
          height: 42px !important;
          min-height: 42px !important;
          padding: 5px 8px !important;
          margin: 0 !important;
          border: none !important;
          outline: none !important;
          background: transparent !important;
          color: #17633A !important;
          font-family: inherit;
          font-size: 16px !important;
          font-weight: 700 !important;
          line-height: 1.5 !important;
          cursor: pointer;
          box-sizing: border-box;
        }

        .agro-language-select option {
          color: #17633A;
          background: white;
          font-size: 16px;
          padding: 8px;
        }

        .agro-account-row {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          flex-wrap: wrap;
          gap: 11px;
          min-height: 44px;
          height: auto !important;
          overflow: visible !important;
        }

        .agro-role-label {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 40px;
          padding: 8px 14px;
          border-radius: 10px;
          background: #E8F5EC;
          color: #17633A;
          font-size: 14px;
          font-weight: 700;
          white-space: nowrap;
          box-sizing: border-box;
        }

        .agro-logout-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 40px;
          padding: 9px 17px;
          border: none;
          border-radius: 9px;
          background: #DC3545;
          color: white;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
        }

        .agro-logout-button:hover {
          background: #B92D3A;
        }

        .agro-back-button {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 11px 18px;
          margin-bottom: 18px;
          background: #198754;
          color: white;
          border: none;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
        }

        .agro-loading-screen {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          font-weight: bold;
          color: #17633A;
          background: #F5FAF6;
        }

        @media (max-width: 650px) {
          .agro-layout .agro-topbar {
            flex-direction: column !important;
            align-items: stretch !important;
            padding: 16px !important;
          }

          .agro-header-controls {
            width: 100%;
            min-width: 0;
            align-items: flex-start;
          }

          .agro-language-row {
            max-width: 100%;
          }

          .agro-account-row {
            width: 100%;
            justify-content: flex-start;
          }

          .agro-sidebar .agro-brand {
            font-size: 22px !important;
          }
        }
      `}</style>

      <aside className="agro-sidebar">
        <div className="agro-brand">
          🌱 AgroMitra AI
        </div>

        <p className="agro-sidebar-caption">
          {t.subtitle}
        </p>

        <nav className="agro-nav">
          {menuItems.map((item) => (
            <button
              key={item.id}
              className={page === item.id ? "active" : ""}
              onClick={() => setPage(item.id)}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="agro-sidebar-bottom">
          <p>🌱 {t.footer}</p>
        </div>
      </aside>

      <main className="agro-content">
        {page !== "dashboard" && (
          <button
            type="button"
            onClick={() => setPage("dashboard")}
            className="agro-back-button"
          >
            ← Back to Dashboard
          </button>
        )}

        <header className="agro-topbar">
          <div className="agro-topbar-title">
            <span className="agro-eyebrow">
              {t.workspace}
            </span>

            <h2>AgroMitra AI</h2>
          </div>

          <div className="agro-header-controls">
            <div className="agro-language-row">
              <span className="agro-language-icon">🌐</span>

              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                aria-label="Select language"
                className="agro-language-select"
              >
                <option value="hi">हिन्दी</option>
                <option value="en">English</option>
                <option value="pa">ਪੰਜਾਬੀ</option>
                <option value="bn">বাংলা</option>
              </select>
            </div>

            <div className="agro-account-row">
              <span className="agro-role-label">
                {userRole === "farmer"
                  ? "👨‍🌾 Farmer"
                  : "🏪 Shopkeeper"}
              </span>

              <button
                type="button"
                onClick={handleLogout}
                className="agro-logout-button"
              >
                Logout
              </button>
            </div>
          </div>
        </header>

        {page === "dashboard" && (
          <BaseDashboard onNavigate={handleDashboardNavigate} />
        )}

        {page === "weather" && (
          <Weather language={language} t={t} />
        )}

        {page === "crops" && (
          <CropPlanner language={language} />
        )}

        {page === "history" && (
          <CropHistory language={language} />
        )}

        {page === "doctor" && (
          <CropDoctor language={language} />
        )}

        {page === "market" && (
          <MandiPrices language={language} />
        )}

        {page === "assistant" && (
          <AIAssistant language={language} />
        )}

        {page === "inventory" && (
          <ShopInventory language={language} />
        )}

        {page === "stockRecord" && (
          <StockRecord language={language} />
        )}

        {page === "blockMedicine" && (
          <BlockWiseMedicines language={language} />
        )}

        {page === "profile" && (
          <UserProfile language={language} />
        )}
      </main>

      <VoiceAssistant
        language={language}
        onNavigate={setPage}
      />
    </div>
  );
}

export default App;
