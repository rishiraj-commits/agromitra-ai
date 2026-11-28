
import { useEffect, useMemo, useState } from "react";
import { auth, db } from "./firebase";
import { ref, get } from "firebase/database";
import "./BlockWiseMedicines.css";

const words = {
  en: {
    title: "Block-wise Medicines",
    subtitle: "Find medicines according to their purpose and category.",
    search: "Search medicine, company or block...",
    all: "All Categories",
    medicine: "Medicine",
    fertilizer: "Fertilizer",
    pesticide: "Pesticide",
    seeds: "Seeds",
    other: "Other",
    products: "Total Products",
    low: "Low Stock",
    blocks: "Total Blocks",
    quantity: "Quantity",
    price: "Price",
    company: "Company",
    noProducts: "No medicines found.",
    noBlock: "Unassigned Block",
    lowStock: "Low Stock",
  },
  hi: {
    title: "ब्लॉक के अनुसार दवाइयाँ",
    subtitle: "उपयोग और श्रेणी के अनुसार दवाइयाँ देखें।",
    search: "दवाई, कंपनी या ब्लॉक खोजें...",
    all: "सभी श्रेणियाँ",
    medicine: "दवाई",
    fertilizer: "खाद",
    pesticide: "कीटनाशक",
    seeds: "बीज",
    other: "अन्य",
    products: "कुल प्रोडक्ट",
    low: "कम स्टॉक",
    blocks: "कुल ब्लॉक",
    quantity: "मात्रा",
    price: "कीमत",
    company: "कंपनी",
    noProducts: "कोई दवाई नहीं मिली।",
    noBlock: "बिना ब्लॉक",
    lowStock: "स्टॉक कम है",
  },
  pa: {
    title: "ਬਲਾਕ ਅਨੁਸਾਰ ਦਵਾਈਆਂ",
    subtitle: "ਵਰਤੋਂ ਅਤੇ ਸ਼੍ਰੇਣੀ ਅਨੁਸਾਰ ਦਵਾਈਆਂ ਵੇਖੋ।",
    search: "ਦਵਾਈ, ਕੰਪਨੀ ਜਾਂ ਬਲਾਕ ਖੋਜੋ...",
    all: "ਸਾਰੀਆਂ ਸ਼੍ਰੇਣੀਆਂ",
    medicine: "ਦਵਾਈ",
    fertilizer: "ਖਾਦ",
    pesticide: "ਕੀਟਨਾਸ਼ਕ",
    seeds: "ਬੀਜ",
    other: "ਹੋਰ",
    products: "ਕੁੱਲ ਉਤਪਾਦ",
    low: "ਘੱਟ ਸਟਾਕ",
    blocks: "ਕੁੱਲ ਬਲਾਕ",
    quantity: "ਮਾਤਰਾ",
    price: "ਕੀਮਤ",
    company: "ਕੰਪਨੀ",
    noProducts: "ਕੋਈ ਦਵਾਈ ਨਹੀਂ ਮਿਲੀ।",
    noBlock: "ਬਿਨਾਂ ਬਲਾਕ",
    lowStock: "ਸਟਾਕ ਘੱਟ ਹੈ",
  },
  bn: {
    title: "ব্লক অনুযায়ী ওষুধ",
    subtitle: "ব্যবহার ও বিভাগ অনুযায়ী ওষুধ দেখুন।",
    search: "ওষুধ, কোম্পানি বা ব্লক খুঁজুন...",
    all: "সব বিভাগ",
    medicine: "ওষুধ",
    fertilizer: "সার",
    pesticide: "কীটনাশক",
    seeds: "বীজ",
    other: "অন্যান্য",
    products: "মোট পণ্য",
    low: "কম স্টক",
    blocks: "মোট ব্লক",
    quantity: "পরিমাণ",
    price: "দাম",
    company: "কোম্পানি",
    noProducts: "কোনো ওষুধ পাওয়া যায়নি।",
    noBlock: "কোনো ব্লক নেই",
    lowStock: "স্টক কম",
  },
};

const categoryIcons = {
  medicine: "💊",
  fertilizer: "🌱",
  pesticide: "🛡️",
  seeds: "🌾",
  other: "📦",
};

export default function BlockWiseMedicines({ language = "hi" }) {
  const t = words[language] || words.en;

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const loadInventory = async () => {
      const user = auth.currentUser;

      if (!user) {
        if (active) {
          setProducts([]);
          setLoading(false);
        }
        return;
      }

      try {
        setLoading(true);
        setError("");

        const inventoryRef = ref(db, `users/${user.uid}/inventory`);
        const snapshot = await get(inventoryRef);

        if (!active) return;

        if (snapshot.exists()) {
          const data = snapshot.val();

          const list = Object.entries(data).map(([id, item]) => ({
            id,
            ...item,
          }));

          setProducts(list);
        } else {
          setProducts([]);
        }
      } catch (err) {
        console.error("Inventory loading error:", err);
        if (active) {
          setError("Inventory load nahi ho paaya. Please refresh karke dekhein.");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadInventory();

    return () => {
      active = false;
    };
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        (item.name || "").toLowerCase().includes(searchText) ||
        (item.company || "").toLowerCase().includes(searchText) ||
        (item.block || "").toLowerCase().includes(searchText);

      const matchesCategory =
        category === "all" || item.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [products, search, category]);

  const groupedProducts = useMemo(() => {
    return filteredProducts.reduce((groups, item) => {
      const blockName = item.block?.trim() || t.noBlock;

      if (!groups[blockName]) {
        groups[blockName] = [];
      }

      groups[blockName].push(item);
      return groups;
    }, {});
  }, [filteredProducts, t.noBlock]);

  const lowStockCount = products.filter(
    (item) => Number(item.quantity) <= 5
  ).length;

  const categories = [
    { id: "all", label: t.all },
    { id: "medicine", label: t.medicine },
    { id: "fertilizer", label: t.fertilizer },
    { id: "pesticide", label: t.pesticide },
    { id: "seeds", label: t.seeds },
    { id: "other", label: t.other },
  ];

  return (
    <div className="blockwise-page">
      <div className="blockwise-hero">
        <div>
          <span className="blockwise-tag">🌿 AgroMitra AI</span>
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>
        <div className="blockwise-hero-icon">🧴</div>
      </div>

      <div className="blockwise-stats">
        <div className="blockwise-stat-card">
          <span>📦</span>
          <div>
            <h3>{products.length}</h3>
            <p>{t.products}</p>
          </div>
        </div>

        <div className="blockwise-stat-card">
          <span>⚠️</span>
          <div>
            <h3>{lowStockCount}</h3>
            <p>{t.low}</p>
          </div>
        </div>

        <div className="blockwise-stat-card">
          <span>🗂️</span>
          <div>
            <h3>
              {new Set(
                products.map((p) => p.block?.trim()).filter(Boolean)
              ).size}
            </h3>
            <p>{t.blocks}</p>
          </div>
        </div>
      </div>

      <div className="blockwise-toolbar">
        <input
          type="text"
          placeholder={t.search}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="blockwise-filters">
          {categories.map((item) => (
            <button
              key={item.id}
              className={category === item.id ? "active" : ""}
              onClick={() => setCategory(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="blockwise-message">Loading inventory...</div>
      ) : error ? (
        <div className="blockwise-message">{error}</div>
      ) : filteredProducts.length === 0 ? (
        <div className="blockwise-empty">
          <span>🔍</span>
          <h3>{t.noProducts}</h3>
          <p>पहले Shop Inventory में products add करें।</p>
        </div>
      ) : (
        <div className="blockwise-groups">
          {Object.entries(groupedProducts).map(([blockName, items]) => (
            <section className="blockwise-group" key={blockName}>
              <div className="blockwise-group-heading">
                <h2>🗂️ {blockName}</h2>
                <span>{items.length} Products</span>
              </div>

              <div className="blockwise-product-grid">
                {items.map((item) => (
                  <div className="blockwise-product-card" key={item.id}>
                    <div className="blockwise-product-top">
                      <span className="blockwise-product-icon">
                        {categoryIcons[item.category] || "📦"}
                      </span>

                      <span
                        className={`blockwise-stock ${
                          Number(item.quantity) <= 5 ? "low" : "available"
                        }`}
                      >
                        {Number(item.quantity) <= 5
                          ? `⚠️ ${t.lowStock}`
                          : "✓ Available"}
                      </span>
                    </div>

                    <h3>{item.name || "Unnamed Product"}</h3>

                    <p className="blockwise-company">
                      {t.company}: {item.company || "-"}
                    </p>

                    <div className="blockwise-product-details">
                      <div>
                        <small>{t.quantity}</small>
                        <strong>
                          {item.quantity || 0} {item.unit || ""}
                        </strong>
                      </div>

                      <div>
                        <small>{t.price}</small>
                        <strong>₹{item.price || 0}</strong>
                      </div>
                    </div>

                    <span className="blockwise-category">
                      {t[item.category] || t.other}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
