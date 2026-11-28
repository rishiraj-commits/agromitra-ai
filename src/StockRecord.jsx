
import { useEffect, useState } from "react";
import { auth, db } from "./firebase";
import { ref, get, set, push } from "firebase/database";
import "./StockRecord.css";

export default function StockRecord({ language = "hi" }) {
  const labels = {
    hi: {
      title: "स्टॉक रिकॉर्ड",
      subtitle: "दुकान में आने और बिकने वाले माल का हिसाब",
      in: "स्टॉक आया",
      out: "स्टॉक बिका",
      product: "दवाई / प्रोडक्ट",
      quantity: "मात्रा",
      date: "तारीख",
      note: "नोट (वैकल्पिक)",
      save: "रिकॉर्ड सेव करें",
      history: "स्टॉक हिस्ट्री",
      noRecords: "अभी कोई रिकॉर्ड नहीं है।",
      success: "रिकॉर्ड सेव हो गया!",
      error: "रिकॉर्ड सेव नहीं हो सका।",
      select: "प्रोडक्ट चुनें",
      available: "उपलब्ध स्टॉक",
      unit: "इकाई",
      loading: "लोड हो रहा है...",
      insufficient: "इतना स्टॉक उपलब्ध नहीं है।",
      empty: "पहले Inventory में प्रोडक्ट जोड़ें।",
      invalid: "सही मात्रा दर्ज करें।",
    },
    en: {
      title: "Stock Record",
      subtitle: "Track incoming and outgoing shop stock",
      in: "Stock In",
      out: "Stock Out",
      product: "Medicine / Product",
      quantity: "Quantity",
      date: "Date",
      note: "Note (optional)",
      save: "Save Record",
      history: "Stock History",
      noRecords: "No records yet.",
      success: "Record saved successfully!",
      error: "Could not save record.",
      select: "Select Product",
      available: "Available Stock",
      unit: "Unit",
      loading: "Loading...",
      insufficient: "Insufficient stock available.",
      empty: "Add products in Inventory first.",
      invalid: "Enter a valid quantity.",
    },
    pa: {
      title: "ਸਟਾਕ ਰਿਕਾਰਡ",
      subtitle: "ਦੁਕਾਨ ਦੇ ਸਟਾਕ ਦਾ ਹਿਸਾਬ",
      in: "ਸਟਾਕ ਆਇਆ",
      out: "ਸਟਾਕ ਵਿਕਿਆ",
      product: "ਦਵਾਈ / ਉਤਪਾਦ",
      quantity: "ਮਾਤਰਾ",
      date: "ਤਾਰੀਖ",
      note: "ਨੋਟ (ਵਿਕਲਪਿਕ)",
      save: "ਰਿਕਾਰਡ ਸੇਵ ਕਰੋ",
      history: "ਸਟਾਕ ਹਿਸਟਰੀ",
      noRecords: "ਹਾਲੇ ਕੋਈ ਰਿਕਾਰਡ ਨਹੀਂ ਹੈ।",
      success: "ਰਿਕਾਰਡ ਸੇਵ ਹੋ ਗਿਆ!",
      error: "ਰਿਕਾਰਡ ਸੇਵ ਨਹੀਂ ਹੋ ਸਕਿਆ।",
      select: "ਉਤਪਾਦ ਚੁਣੋ",
      available: "ਉਪਲਬਧ ਸਟਾਕ",
      unit: "ਇਕਾਈ",
      loading: "ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...",
      insufficient: "ਇੰਨਾ ਸਟਾਕ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।",
      empty: "ਪਹਿਲਾਂ Inventory ਵਿੱਚ ਉਤਪਾਦ ਜੋੜੋ।",
      invalid: "ਸਹੀ ਮਾਤਰਾ ਦਰਜ ਕਰੋ।",
    },
    bn: {
      title: "স্টক রেকর্ড",
      subtitle: "দোকানের স্টকের হিসাব রাখুন",
      in: "স্টক এসেছে",
      out: "স্টক বিক্রি",
      product: "ওষুধ / পণ্য",
      quantity: "পরিমাণ",
      date: "তারিখ",
      note: "নোট (ঐচ্ছিক)",
      save: "রেকর্ড সেভ করুন",
      history: "স্টক হিস্ট্রি",
      noRecords: "এখনও কোনো রেকর্ড নেই।",
      success: "রেকর্ড সেভ হয়েছে!",
      error: "রেকর্ড সেভ করা যায়নি।",
      select: "পণ্য নির্বাচন করুন",
      available: "উপলব্ধ স্টক",
      unit: "একক",
      loading: "লোড হচ্ছে...",
      insufficient: "পর্যাপ্ত স্টক নেই।",
      empty: "আগে Inventory-তে পণ্য যোগ করুন।",
      invalid: "সঠিক পরিমাণ লিখুন।",
    },
  };

  const t = labels[language] || labels.en;

  const [products, setProducts] = useState([]);
  const [records, setRecords] = useState([]);
  const [type, setType] = useState("in");
  const [productId, setProductId] = useState("");
  const [quantity, setQuantity] = useState("");
  const [date, setDate] = useState(
    new Date().toLocaleDateString("en-CA")
  );
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const uid = auth.currentUser?.uid;

  async function loadData() {
    if (!uid) {
      setLoading(false);
      return;
    }

    try {
      const [inventorySnap, recordsSnap] = await Promise.all([
        get(ref(db, `users/${uid}/inventory`)),
        get(ref(db, `users/${uid}/stockRecords`)),
      ]);

      const inventory = inventorySnap.exists()
        ? Object.entries(inventorySnap.val()).map(([id, item]) => ({
            ...item,
            id,
          }))
        : [];

      const history = recordsSnap.exists()
        ? Object.entries(recordsSnap.val()).map(([id, item]) => ({
            ...item,
            id,
          }))
        : [];

      setProducts(inventory);
      setRecords(history.sort((a, b) =>
        String(b.createdAt || "").localeCompare(
          String(a.createdAt || "")
        )
      ));

      if (inventory.length && !productId) {
        setProductId(inventory[0].id);
      }
    } catch (error) {
      console.error(error);
      setMessage(t.error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, [uid]);

  async function saveRecord(event) {
    event.preventDefault();
    setMessage("");

    const amount = Number(quantity);

    if (!Number.isFinite(amount) || amount <= 0) {
      setMessage(t.invalid);
      return;
    }

    const product = products.find((p) => p.id === productId);

    if (!product || !uid) {
      setMessage(t.error);
      return;
    }

    const currentQty = Number(product.quantity) || 0;

    if (type === "out" && amount > currentQty) {
      setMessage(t.insufficient);
      return;
    }

    const newQty =
      type === "in"
        ? currentQty + amount
        : currentQty - amount;

    setSaving(true);

    try {
      const recordRef = push(
        ref(db, `users/${uid}/stockRecords`)
      );

      const record = {
        productId,
        productName: product.name || "",
        type,
        quantity: amount,
        unit: product.unit || "bottle",
        date,
        note: note.trim(),
        createdAt: new Date().toISOString(),
      };

      // Update inventory quantity
      await set(
        ref(db, `users/${uid}/inventory/${productId}/quantity`),
        newQty
      );

      // Save stock history
      await set(recordRef, record);

      setQuantity("");
      setNote("");
      setMessage(t.success);

      await loadData();
    } catch (error) {
      console.error(error);
      setMessage(t.error);
    } finally {
      setSaving(false);
    }
  }

  const selectedProduct = products.find(
    (p) => p.id === productId
  );

  if (loading) {
    return <div className="stock-page">{t.loading}</div>;
  }

  return (
    <div className="stock-page">
      <div className="stock-heading">
        <div>
          <span className="stock-eyebrow">SHOP MANAGEMENT</span>
          <h1>📦 {t.title}</h1>
          <p>{t.subtitle}</p>
        </div>
      </div>

      <div className="stock-form-card">
        <div className="stock-tabs">
          <button
            type="button"
            className={type === "in" ? "active in" : ""}
            onClick={() => setType("in")}
          >
            ➕ {t.in}
          </button>

          <button
            type="button"
            className={type === "out" ? "active out" : ""}
            onClick={() => setType("out")}
          >
            ➖ {t.out}
          </button>
        </div>

        {products.length === 0 ? (
          <p className="stock-empty">{t.empty}</p>
        ) : (
          <form onSubmit={saveRecord}>
            <label>{t.product}</label>
            <select
              value={productId}
              onChange={(e) => setProductId(e.target.value)}
              required
            >
              <option value="">{t.select}</option>
              {products.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.name}
                </option>
              ))}
            </select>

            {selectedProduct && (
              <div className="stock-available">
                📦 {t.available}:{" "}
                <strong>
                  {selectedProduct.quantity}{" "}
                  {selectedProduct.unit || "bottle"}
                </strong>
              </div>
            )}

            <div className="stock-fields">
              <div>
                <label>{t.quantity}</label>
                <input
                  type="number"
                  min="0.01"
                  step="any"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="Enter quantity"
                  required
                />
              </div>

              <div>
                <label>{t.date}</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>
            </div>

            <label>{t.note}</label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="..."
            />

            <button
              className="stock-submit"
              type="submit"
              disabled={saving || !productId}
            >
              {saving ? t.loading : `💾 ${t.save}`}
            </button>
          </form>
        )}

        {message && (
          <div className="stock-message" role="status">
            {message}
          </div>
        )}
      </div>

      <h2 className="stock-history-title">📋 {t.history}</h2>

      <div className="stock-history">
        {records.length === 0 ? (
          <p className="stock-empty">{t.noRecords}</p>
        ) : (
          records.map((record) => (
            <div className="stock-record" key={record.id}>
              <div
                className={`stock-record-icon ${record.type}`}
              >
                {record.type === "in" ? "↗" : "↙"}
              </div>

              <div className="stock-record-info">
                <strong>{record.productName}</strong>
                <span>{record.date}</span>
                {record.note && <small>{record.note}</small>}
              </div>

              <div className={`stock-record-qty ${record.type}`}>
                {record.type === "in" ? "+" : "-"}
                {record.quantity} {record.unit}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
