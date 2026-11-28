
import { useEffect, useRef, useState } from "react";
import "./VoiceAssistant.css";

const commands = [
  {
    page: "dashboard",
    words: ["dashboard", "home", "डैशबोर्ड", "होम", "ਮੁੱਖ"],
  },
  {
    page: "weather",
    words: ["weather", "mausam", "मौसम", "ਮੌਸਮ", "আবহাওয়া"],
  },
  {
    page: "crops",
    words: ["crop planner", "crop planning", "फसल योजना", "फसल प्लानर", "खेती की योजना"],
  },
  {
    page: "history",
    words: ["crop history", "history", "इतिहास", "रिकॉर्ड", "पुराना रिकॉर्ड"],
  },
  {
    page: "doctor",
    words: ["crop doctor", "doctor", "disease", "बीमारी", "फसल डॉक्टर", "दवा", "दवाई", "रोग"],
  },
  {
    page: "market",
    words: ["mandi", "market", "price", "rate", "मंडी", "भाव", "रेट", "कीमत"],
  },
  {
    page: "assistant",
    words: ["ai assistant", "assistant", "chat", "सहायक", "चैट"],
  },
  {
    page: "inventory",
    words: ["inventory", "stock", "shop", "store", "दुकान", "स्टॉक", "भंडार"],
  },
  {
    page: "profile",
    words: ["profile", "account", "प्रोफाइल", "खाता"],
  },
];

const pageNames = {
  dashboard: "Dashboard",
  weather: "Weather",
  crops: "Crop Planner",
  history: "Crop History",
  doctor: "Crop Doctor",
  market: "Mandi Prices",
  assistant: "AI Assistant",
  inventory: "Shop Inventory",
  profile: "My Profile",
};

export default function VoiceAssistant({ onNavigate, language }) {
  const [listening, setListening] = useState(false);
  const [message, setMessage] = useState("");
  const recognitionRef = useRef(null);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.onend = null;
        recognitionRef.current.onresult = null;
        recognitionRef.current.onerror = null;
        recognitionRef.current.abort();
      }
    };
  }, []);

  function startListening() {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setMessage(
        "Voice recognition is browser mein supported nahi hai. Chrome mein try karo."
      );
      return;
    }

    if (listening) {
      recognitionRef.current?.stop();
      return;
    }

    const recognition = new SpeechRecognition();

    const languages = {
      hi: "hi-IN",
      en: "en-IN",
      pa: "pa-IN",
      bn: "bn-IN",
    };

    recognition.lang = languages[language] || "hi-IN";
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setListening(true);
      setMessage("🎤 Sun raha hoon... command bolo.");
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript
        .toLowerCase()
        .trim();

      const match = commands.find((command) =>
        command.words.some((word) => transcript.includes(word))
      );

      if (match) {
        setMessage(
          `✅ "${transcript}" → ${pageNames[match.page]}`
        );
        onNavigate(match.page);
      } else {
        setMessage(
          `Aapne kaha: "${transcript}". Section samajh nahi aaya. Dobara try karo.`
        );
      }
    };

    recognition.onerror = (event) => {
      setListening(false);

      const errorMessages = {
        "not-allowed": "Microphone permission allow karo.",
        "no-speech": "Aawaz nahi mili. Dobara bolo.",
        network: "Voice recognition network error. Internet check karo.",
        "language-not-supported":
          "Is language mein recognition available nahi hai.",
      };

      setMessage(
        errorMessages[event.error] ||
          "Voice recognition mein problem aayi."
      );
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognitionRef.current = recognition;

    try {
      recognition.start();
    } catch {
      setListening(false);
      setMessage("Microphone start nahi ho paya.");
    }
  }

  return (
    <div className="agro-voice">
      <button
        type="button"
        className={`agro-voice-button ${listening ? "listening" : ""}`}
        onClick={startListening}
        aria-label={listening ? "Stop listening" : "Start voice command"}
        title="Voice se section kholo"
      >
        {listening ? "🔴" : "🎤"}
      </button>

      {message && (
        <div className="agro-voice-message" role="status">
          {message}
        </div>
      )}
    </div>
  );
}
