
import { useState, useEffect } from "react";
import { auth, db } from "./firebase";
import { ref, get, set, remove } from "firebase/database";
import "./ShopInventory.css";

const translations = {
  en: {
    title: "Shopkeeper Inventory",
    subtitle: "Manage medicines, fertilizers and shop stock.",
    add: "Add New Product",
    name: "Product Name",
    company: "Company Name",
    category: "Category",
    medicine: "Crop Medicine",
    fertilizer: "Fertilizer",
    pesticide: "Pesticide",
    seeds: "Seeds",
    other: "Other",
    block: "Block / Rack Name",
    quantity: "Stock Quantity",
    unit: "Unit",
    price: "Price per Unit (₹)",
    save: "Save Product",
    stock: "Available Stock",
    search: "Search product or block...",
    empty: "No products added yet.",
    delete: "Delete",
    success: "Product saved successfully!",
    error: "Please fill all required fields correctly.",
    total: "Total Products",
    low: "Low Stock",
    increase: "Increase",
    decrease: "Decrease",
    available: "Available",
    noResults: "No matching products found.",
  },
  hi: {
    title: "दुकानदार इन्वेंटरी",
    subtitle: "दवाइयों, खाद और दुकान के स्टॉक का हिसाब रखें।",
    add: "नया प्रोडक्ट जोड़ें",
    name: "प्रोडक्ट का नाम",
    company: "कंपनी का नाम",
    category: "श्रेणी",
    medicine: "फसल की दवा",
    fertilizer: "खाद",
    pesticide: "कीटनाशक",
    seeds: "बीज",
    other: "अन्य",
    block: "ब्लॉक / रैक का नाम",
    quantity: "स्टॉक की मात्रा",
    unit: "इकाई",
    price: "प्रति इकाई कीमत (₹)",
    save: "प्रोडक्ट सेव करें",
    stock: "उपलब्ध स्टॉक",
    search: "प्रोडक्ट या ब्लॉक खोजें...",
    empty: "अभी कोई प्रोडक्ट नहीं जोड़ा गया।",
    delete: "हटाएं",
    success: "प्रोडक्ट सेव हो गया!",
    error: "सभी जरूरी जानकारी सही भरें।",
    total: "कुल प्रोडक्ट",
    low: "कम स्टॉक",
    increase: "बढ़ाएं",
    decrease: "घटाएं",
    available: "उपलब्ध",
    noResults: "कोई प्रोडक्ट नहीं मिला।",
  },
  pa: {
    title: "ਦੁਕਾਨਦਾਰ ਇਨਵੈਂਟਰੀ",
    subtitle: "ਦਵਾਈਆਂ, ਖਾਦ ਅਤੇ ਦੁਕਾਨ ਦਾ ਸਟਾਕ ਸੰਭਾਲੋ।",
    add: "ਨਵਾਂ ਪ੍ਰੋਡਕਟ ਜੋੜੋ",
    name: "ਪ੍ਰੋਡਕਟ ਦਾ ਨਾਮ",
    company: "ਕੰਪਨੀ ਦਾ ਨਾਮ",
    category: "ਸ਼੍ਰੇਣੀ",
    medicine: "ਫਸਲ ਦੀ ਦਵਾਈ",
    fertilizer: "ਖਾਦ",
    pesticide: "ਕੀਟਨਾਸ਼ਕ",
    seeds: "ਬੀਜ",
    other: "ਹੋਰ",
    block: "ਬਲਾਕ / ਰੈਕ ਦਾ ਨਾਮ",
    quantity: "ਸਟਾਕ ਦੀ ਮਾਤਰਾ",
    unit: "ਇਕਾਈ",
    price: "ਪ੍ਰਤੀ ਇਕਾਈ ਕੀਮਤ (₹)",
    save: "ਪ੍ਰੋਡਕਟ ਸੇਵ ਕਰੋ",
    stock: "ਉਪਲਬਧ ਸਟਾਕ",
    search: "ਪ੍ਰੋਡਕਟ ਜਾਂ ਬਲਾਕ ਲੱਭੋ...",
    empty: "ਅਜੇ ਕੋਈ ਪ੍ਰੋਡਕਟ ਨਹੀਂ ਜੋੜਿਆ।",
    delete: "ਹਟਾਓ",
    success: "ਪ੍ਰੋਡਕਟ ਸੇਵ ਹੋ ਗਿਆ!",
    error: "ਸਾਰੀ ਜ਼ਰੂਰੀ ਜਾਣਕਾਰੀ ਸਹੀ ਭਰੋ।",
    total: "ਕੁੱਲ ਪ੍ਰੋਡਕਟ",
    low: "ਘੱਟ ਸਟਾਕ",
    increase: "ਵਧਾਓ",
    decrease: "ਘਟਾਓ",
    available: "ਉਪਲਬਧ",
    noResults: "ਕੋਈ ਪ੍ਰੋਡਕਟ ਨਹੀਂ ਮਿਲਿਆ।",
  },
  bn: {
    title: "দোকানদার ইনভেন্টরি",
    subtitle: "ওষুধ, সার এবং দোকানের স্টক পরিচালনা করুন।",
    add: "নতুন পণ্য যোগ করুন",
    name: "পণ্যের নাম",
    company: "কোম্পানির নাম",
    category: "বিভাগ",
    medicine: "ফসলের ওষুধ",
    fertilizer: "সার",
    pesticide: "কীটনাশক",
    seeds: "বীজ",
    other: "অন্যান্য",
    block: "ব্লক / র্যাকের নাম",
    quantity: "স্টকের পরিমাণ",
    unit: "একক",
    price: "প্রতি এককের দাম (₹)",
    save: "পণ্য সংরক্ষণ করুন",
    stock: "উপলব্ধ স্টক",
    search: "পণ্য বা ব্লক খুঁজুন...",
    empty: "এখনও কোনো পণ্য যোগ করা হয়নি।",
    delete: "মুছুন",
    success: "পণ্য সংরক্ষিত হয়েছে!",
    error: "সব প্রয়োজনীয় তথ্য সঠিকভাবে দিন।",
    total: "মোট পণ্য",
    low: "কম স্টক",
    increase: "বাড়ান",
    decrease: "কমান",
    available: "উপলব্ধ",
    noResults: "কোনো পণ্য পাওয়া যায়নি।",
  },
};

const emptyForm = {
  name: "",
  company: "",
  category: "medicine",
  block: "",
  quantity: "",
  unit: "bottle",
  price: "",
};

export default function ShopInventory({ language = "hi" }) {
  const t = translations[language] || translations.en;

  const [form, setForm] = useState(emptyForm);
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  // Logged-in user ka inventory Firebase se load karo
  useEffect(() => {
    async function loadInventory() {
      const uid = auth.currentUser?.uid;

      if (!uid) {
        setProducts([]);
        setLoading(false);
        return;
      }

      try {
        const snapshot = await get(
          ref(db, `users/${uid}/inventory`)
        );

        if (snapshot.exists()) {
          const data = snapshot.val();

          const savedProducts = Object.entries(data).map(
            ([id, product]) => ({
              ...product,
              id,
            })
          );

          setProducts(savedProducts);
        } else {
          setProducts([]);
        }
      } catch (error) {
        console.error("Inventory loading error:", error);
        setMessage("Unable to load inventory. Please refresh.");
      } finally {
        setLoading(false);
      }
    }

    loadInventory();
  }, []);

  function update(field, value) {
    setForm((old) => ({
      ...old,
      [field]: value,
    }));

    setMessage("");
  }

  // Firebase mein naya product save karo
  async function addProduct(event) {
    event.preventDefault();

    const quantity = Number(form.quantity);
    const price = Number(form.price);

    if (
      !form.name.trim() ||
      !form.company.trim() ||
      !form.block.trim() ||
      form.quantity === "" ||
      form.price === "" ||
      !Number.isInteger(quantity) ||
      quantity < 0 ||
      !Number.isFinite(price) ||
      price < 0
    ) {
      setMessage(t.error);
      return;
    }

    const uid = auth.currentUser?.uid;

    if (!uid) {
      setMessage("Please login again.");
      return;
    }

    const newProduct = {
      ...form,
      name: form.name.trim(),
      company: form.company.trim(),
      block: form.block.trim(),
      quantity,
      price,
      id:
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : String(Date.now()),
    };

    try {
      await set(
        ref(db, `users/${uid}/inventory/${newProduct.id}`),
        newProduct
      );

      setProducts((old) => [newProduct, ...old]);
      setForm(emptyForm);
      setMessage(t.success);
    } catch (error) {
      console.error("Product saving error:", error);
      setMessage("Unable to save product. Please try again.");
    }
  }

  // Stock quantity Firebase mein update karo
  async function changeQuantity(id, amount) {
    const uid = auth.currentUser?.uid;

    if (!uid) {
      setMessage("Please login again.");
      return;
    }

    const product = products.find((item) => item.id === id);

    if (!product) return;

    const updatedProduct = {
      ...product,
      quantity: Math.max(
        0,
        Number(product.quantity) + amount
      ),
    };

    try {
      await set(
        ref(db, `users/${uid}/inventory/${id}`),
        updatedProduct
      );

      setProducts((old) =>
        old.map((item) =>
          item.id === id ? updatedProduct : item
        )
      );

      setMessage("");
    } catch (error) {
      console.error("Stock update error:", error);
      setMessage("Unable to update stock.");
    }
  }

  // Firebase se product delete karo
  async function deleteProduct(id) {
    const uid = auth.currentUser?.uid;

    if (!uid) {
      setMessage("Please login again.");
      return;
    }

    try {
      await remove(
        ref(db, `users/${uid}/inventory/${id}`)
      );

      setProducts((old) =>
        old.filter((product) => product.id !== id)
      );

      setMessage("");
    } catch (error) {
      console.error("Product deletion error:", error);
      setMessage("Unable to delete product.");
    }
  }

  const filtered = products.filter((product) => {
    const term = search.toLowerCase();

    return (
      String(product.name || "").toLowerCase().includes(term) ||
      String(product.company || "").toLowerCase().includes(term) ||
      String(product.block || "").toLowerCase().includes(term)
    );
  });

  const lowStock = products.filter(
    (product) => Number(product.quantity) <= 5
  ).length;

  if (loading) {
    return (
      <div className="shop-inventory">
        <p>Loading your inventory...</p>
      </div>
    );
  }

  return (
    <div className="shop-inventory">
      <div className="inventory-hero">
        <span>🏪 AgroMitra AI</span>
        <h1>{t.title}</h1>
        <p>{t.subtitle}</p>
      </div>

      <div className="inventory-stats">
        <div>
          <span>📦 {t.total}</span>
          <strong>{products.length}</strong>
        </div>

        <div>
          <span>⚠️ {t.low}</span>
          <strong>{lowStock}</strong>
        </div>
      </div>

      <div className="inventory-panel">
        <h2>➕ {t.add}</h2>

        <form onSubmit={addProduct}>
          <div className="inventory-grid">
            <label>
              {t.name}
              <input
                value={form.name}
                onChange={(e) =>
                  update("name", e.target.value)
                }
                placeholder="e.g. Neem Oil"
                required
              />
            </label>

            <label>
              {t.company}
              <input
                value={form.company}
                onChange={(e) =>
                  update("company", e.target.value)
                }
                placeholder="e.g. ABC Agro"
                required
              />
            </label>

            <label>
              {t.category}
              <select
                value={form.category}
                onChange={(e) =>
                  update("category", e.target.value)
                }
              >
                {[
                  "medicine",
                  "fertilizer",
                  "pesticide",
                  "seeds",
                  "other",
                ].map((category) => (
                  <option key={category} value={category}>
                    {t[category]}
                  </option>
                ))}
              </select>
            </label>

            <label>
              {t.block}
              <input
                value={form.block}
                onChange={(e) =>
                  update("block", e.target.value)
                }
                placeholder="e.g. Block A / Rack 2"
                required
              />
            </label>

            <label>
              {t.quantity}
              <input
                type="number"
                min="0"
                step="1"
                value={form.quantity}
                onChange={(e) =>
                  update("quantity", e.target.value)
                }
                required
              />
            </label>

            <label>
              {t.unit}
              <select
                value={form.unit}
                onChange={(e) =>
                  update("unit", e.target.value)
                }
              >
                <option value="bottle">Bottle</option>
                <option value="packet">Packet</option>
                <option value="bag">Bag</option>
                <option value="piece">Piece</option>
              </select>
            </label>

            <label>
              {t.price}
              <input
                type="number"
                min="0"
                step="0.01"
                value={form.price}
                onChange={(e) =>
                  update("price", e.target.value)
                }
                required
              />
            </label>
          </div>

          <button
            type="submit"
            className="inventory-save"
          >
            💾 {t.save}
          </button>

          {message && (
            <p className="inventory-message" role="status">
              {message}
            </p>
          )}
        </form>
      </div>

      <div className="inventory-panel">
        <h2>📋 {t.stock}</h2>

        <input
          className="inventory-search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t.search}
        />

        {products.length === 0 ? (
          <p>{t.empty}</p>
        ) : filtered.length === 0 ? (
          <p>{t.noResults}</p>
        ) : (
          <div className="inventory-list">
            {filtered.map((product) => (
              <div
                className="inventory-card"
                key={product.id}
              >
                <div>
                  <h3>📦 {product.name}</h3>

                  <p>🏢 {product.company}</p>
                  <p>📍 {product.block}</p>
                  <p>
                    {t.category}: {t[product.category] || t.other}
                  </p>
                  <p>
                    {t.available}: {product.quantity}{" "}
                    {product.unit}
                  </p>
                  <p>₹{product.price} / {product.unit}</p>
                </div>

                <div className="inventory-actions">
                  <button
                    type="button"
                    onClick={() =>
                      changeQuantity(product.id, 1)
                    }
                  >
                    +1
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      changeQuantity(product.id, -1)
                    }
                    disabled={product.quantity <= 0}
                  >
                    -1
                  </button>

                  <button
                    type="button"
                    className="inventory-delete"
                    onClick={() =>
                      deleteProduct(product.id)
                    }
                  >
                    🗑️ {t.delete}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
