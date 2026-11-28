
import { useEffect, useRef, useState } from "react";
import "./AIAssistant.css";

const content = {
  hi: {
    title: "AI खेती सहायक",
    subtitle: "खेती से जुड़े सामान्य सवाल पूछें",
    welcome:
      "नमस्ते! मैं AgroMitra का बेसिक खेती सहायक हूँ। आप मौसम, सिंचाई, खाद या फसल के बारे में पूछ सकते हैं।",
    placeholder: "अपना सवाल लिखें...",
    send: "भेजें",
    clear: "चैट साफ करें",
    note: "यह बेसिक डेमो है, वास्तविक AI नहीं।",
    suggestions: [
      "सिंचाई कब करें?",
      "खाद कैसे डालें?",
      "पत्ते पीले क्यों होते हैं?",
      "मौसम की जानकारी",
    ],
    unknown:
      "अभी मेरे पास इस सवाल का पक्का जवाब नहीं है। आगे AI जोड़ने पर मैं बेहतर मदद कर पाऊँगा।",
  },
  en: {
    title: "AI Farming Assistant",
    subtitle: "Ask general farming questions",
    welcome:
      "Hello! I am AgroMitra's basic farming assistant. Ask about weather, irrigation, fertilizers or crops.",
    placeholder: "Type your question...",
    send: "Send",
    clear: "Clear Chat",
    note: "This is a basic demo, not real AI.",
    suggestions: [
      "When should I irrigate?",
      "How to apply fertilizer?",
      "Why are leaves yellow?",
      "Weather information",
    ],
    unknown:
      "I don't have a reliable answer to that question yet. A future AI version may help.",
  },
  pa: {
    title: "ਖੇਤੀ ਸਹਾਇਕ",
    subtitle: "ਖੇਤੀ ਬਾਰੇ ਆਮ ਸਵਾਲ ਪੁੱਛੋ",
    welcome:
      "ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ AgroMitra ਦਾ ਬੇਸਿਕ ਖੇਤੀ ਸਹਾਇਕ ਹਾਂ।",
    placeholder: "ਆਪਣਾ ਸਵਾਲ ਲਿਖੋ...",
    send: "ਭੇਜੋ",
    clear: "ਚੈਟ ਸਾਫ਼ ਕਰੋ",
    note: "ਇਹ ਬੇਸਿਕ ਡੈਮੋ ਹੈ, ਅਸਲੀ AI ਨਹੀਂ।",
    suggestions: [
      "ਸਿੰਚਾਈ ਕਦੋਂ ਕਰੀਏ?",
      "ਖਾਦ ਕਿਵੇਂ ਪਾਈਏ?",
      "ਪੱਤੇ ਪੀਲੇ ਕਿਉਂ ਹੁੰਦੇ ਹਨ?",
      "ਮੌਸਮ ਦੀ ਜਾਣਕਾਰੀ",
    ],
    unknown:
      "ਇਸ ਸਵਾਲ ਦਾ ਪੱਕਾ ਜਵਾਬ ਹਾਲੇ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।",
  },
  bn: {
    title: "কৃষি সহায়ক",
    subtitle: "কৃষি সম্পর্কে সাধারণ প্রশ্ন করুন",
    welcome:
      "নমস্কার! আমি AgroMitra-এর বেসিক কৃষি সহায়ক।",
    placeholder: "আপনার প্রশ্ন লিখুন...",
    send: "পাঠান",
    clear: "চ্যাট মুছুন",
    note: "এটি একটি বেসিক ডেমো, আসল AI নয়।",
    suggestions: [
      "কখন সেচ দেব?",
      "কীভাবে সার দেব?",
      "পাতা হলুদ কেন হয়?",
      "আবহাওয়ার তথ্য",
    ],
    unknown:
      "এই প্রশ্নের নির্ভরযোগ্য উত্তর এখনো আমার কাছে নেই।",
  },
};

const answers = {
  irrigation: {
    hi: "सिंचाई का समय फसल, मिट्टी और मौसम पर निर्भर करता है। पहले मिट्टी की नमी जांचें। केवल कैलेंडर देखकर सिंचाई न करें।",
    en: "Irrigation depends on crop, soil and weather. Check soil moisture before watering.",
    pa: "ਸਿੰਚਾਈ ਫਸਲ, ਮਿੱਟੀ ਅਤੇ ਮੌਸਮ ਉੱਤੇ ਨਿਰਭਰ ਕਰਦੀ ਹੈ। ਪਹਿਲਾਂ ਮਿੱਟੀ ਦੀ ਨਮੀ ਜਾਂਚੋ।",
    bn: "সেচ ফসল, মাটি ও আবহাওয়ার ওপর নির্ভর করে। আগে মাটির আর্দ্রতা পরীক্ষা করুন।",
  },
  fertilizer: {
    hi: "खाद की मात्रा फसल, मिट्टी की जांच और फसल की अवस्था पर निर्भर करती है। बिना जानकारी के कोई निश्चित मात्रा इस्तेमाल न करें।",
    en: "Fertilizer requirements depend on the crop, soil test and growth stage. Avoid guessing quantities.",
    pa: "ਖਾਦ ਦੀ ਮਾਤਰਾ ਫਸਲ, ਮਿੱਟੀ ਦੀ ਜਾਂਚ ਅਤੇ ਵਾਧੇ ਦੀ ਅਵਸਥਾ ਉੱਤੇ ਨਿਰਭਰ ਕਰਦੀ ਹੈ।",
    bn: "সারের পরিমাণ ফসল, মাটি পরীক্ষা ও বৃদ্ধির পর্যায়ের ওপর নির্ভর করে।",
  },
  leaves: {
    hi: "पत्ते पीले होने के कई कारण हो सकते हैं, जैसे पानी की कमी, अधिक पानी, पोषक तत्वों की कमी या रोग। केवल इस लक्षण से बीमारी तय नहीं की जा सकती।",
    en: "Yellow leaves may result from water stress, nutrient deficiencies or disease. This symptom alone cannot confirm a diagnosis.",
    pa: "ਪੱਤੇ ਪੀਲੇ ਹੋਣ ਦੇ ਕਈ ਕਾਰਨ ਹੋ ਸਕਦੇ ਹਨ। ਸਿਰਫ਼ ਇਸ ਲੱਛਣ ਨਾਲ ਬਿਮਾਰੀ ਦੀ ਪੁਸ਼ਟੀ ਨਹੀਂ ਹੋ ਸਕਦੀ।",
    bn: "পাতা হলুদ হওয়ার অনেক কারণ থাকতে পারে। শুধু এই লক্ষণ দিয়ে রোগ নিশ্চিত করা যায় না।",
  },
  weather: {
    hi: "मौसम की ताजा जानकारी के लिए AgroMitra के Live Weather पेज पर जाएं।",
    en: "Open AgroMitra's Live Weather page for current weather information.",
    pa: "ਤਾਜ਼ਾ ਮੌਸਮ ਲਈ AgroMitra ਦਾ Live Weather ਪੇਜ ਖੋਲ੍ਹੋ।",
    bn: "বর্তমান আবহাওয়ার জন্য AgroMitra-এর Live Weather পেজ খুলুন।",
  },
};

function getAnswer(question, language) {
  const q = question.toLowerCase().trim();

  const topics = [
    {
      key: "weather",
      words: [
        "weather", "मौसम", "बारिश",
        "ਮੌਸਮ", "আবহাওয়া", "বৃষ্টি",
      ],
    },
    {
      key: "irrigation",
      words: [
        "irrigation", "water", "watering",
        "सिंचाई", "पानी", "सichai",
        "sinchai", "pani", "ਸਿੰਚਾਈ", "সেচ",
      ],
    },
    {
      key: "fertilizer",
      words: [
        "fertilizer", "manure", "खाद",
        "urea", "khad", "ਖਾਦ", "সার",
      ],
    },
    {
      key: "leaves",
      words: [
        "yellow", "leaf", "leaves",
        "पीले", "पत्ते", "pila", "patte",
        "ਪੀਲੇ", "ਪੱਤੇ", "হলুদ", "পাতা",
      ],
    },
  ];

  const match = topics.find((topic) =>
    topic.words.some((word) => q.includes(word))
  );

  if (!match) {
    return content[language]?.unknown || content.en.unknown;
  }

  return answers[match.key][language] || answers[match.key].en;
}

function loadMessages() {
  try {
    const saved = JSON.parse(
      localStorage.getItem("agromitra-assistant-chat") || "[]"
    );

    return Array.isArray(saved)
      ? saved.filter(
          (item) =>
            item &&
            ["user", "assistant"].includes(item.role) &&
            typeof item.text === "string"
        )
      : [];
  } catch {
    return [];
  }
}

export default function AIAssistant({ language = "hi" }) {
  const t = content[language] || content.en;

  const [messages, setMessages] = useState(loadMessages);
  const [input, setInput] = useState("");
  const bottomRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(
        "agromitra-assistant-chat",
        JSON.stringify(messages)
      );
    } catch {
      // Chat continues even if browser storage is full.
    }
  }, [messages]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages]);

  function sendMessage(event, suggestedText) {
    event?.preventDefault();

    const question = (suggestedText ?? input).trim();

    if (!question) return;

    const reply = getAnswer(question, language);

    setMessages((old) => [
      ...old,
      { id: crypto.randomUUID(), role: "user", text: question },
      { id: crypto.randomUUID(), role: "assistant", text: reply },
    ]);

    setInput("");
  }

  function clearChat() {
    setMessages([]);
  }

  return (
    <div className="ai-page">
      <div className="ai-header">
        <div>
          <h1>🤖 {t.title}</h1>
          <p>{t.subtitle}</p>
        </div>

        <button
          className="ai-clear"
          onClick={clearChat}
          type="button"
        >
          🗑️ {t.clear}
        </button>
      </div>

      <div className="ai-chat-container">
        <div className="ai-messages">
          <div className="ai-message assistant">
            <div className="ai-avatar">🌱</div>
            <div className="ai-bubble">{t.welcome}</div>
          </div>

          {messages.map((message) => (
            <div
              key={message.id}
              className={`ai-message ${message.role}`}
            >
              <div className="ai-avatar">
                {message.role === "user" ? "👨‍🌾" : "🌱"}
              </div>

              <div className="ai-bubble">
                {message.text}
              </div>
            </div>
          ))}

          <div ref={bottomRef} />
        </div>

        {messages.length === 0 && (
          <div className="ai-suggestions">
            {t.suggestions.map((question) => (
              <button
                key={question}
                type="button"
                onClick={() => sendMessage(null, question)}
              >
                {question}
              </button>
            ))}
          </div>
        )}

        <form className="ai-input-area" onSubmit={sendMessage}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.placeholder}
            maxLength={500}
          />

          <button type="submit" disabled={!input.trim()}>
            ➤ {t.send}
          </button>
        </form>
      </div>

      <p className="ai-disclaimer">ℹ️ {t.note}</p>
    </div>
  );
}
