
import { useState, useEffect, useRef } from "react";
import "./CropDoctor.css";

const labels = {
  hi: {
    title: "फसल डॉक्टर",
    subtitle: "अपनी फसल की समस्या दर्ज करें",
    crop: "फसल का नाम",
    problem: "समस्या का प्रकार",
    symptoms: "समस्या की जानकारी",
    photo: "फसल की फोटो",
    save: "समस्या सेव करें",
    records: "दर्ज की गई समस्याएं",
    empty: "अभी कोई समस्या दर्ज नहीं है",
    success: "समस्या सेव हो गई!",
    delete: "हटाएं",
    select: "चुनें",
    leaves: "पत्तियों की समस्या",
    insects: "कीड़े / कीट",
    growth: "फसल की बढ़त",
    water: "पानी की समस्या",
    other: "अन्य",
    note: "फसल की फोटो अपलोड करें और AI से संभावित बीमारी की जांच करवाएं।",
    photoNote: "फोटो AI जांच के लिए इस्तेमाल होगी। फोटो अभी रिकॉर्ड में सेव नहीं होगी।",
    retake: "दूसरी फोटो चुनें",
    analyze: "AI से फसल की जांच करें",
    analyzing: "AI जांच कर रहा है...",
    diagnosis: "AI जांच रिपोर्ट",
    diagnosisError: "फसल की जांच नहीं हो पाई। दोबारा कोशिश करें।",
    needPhoto: "पहले फसल की फोटो चुनें।",
    treatment: "AI द्वारा सुझाया गया समाधान",
    camera: "कैमरा खोलें",
    capture: "फोटो खींचें",
    closeCamera: "कैमरा बंद करें",
    listen: "रिपोर्ट सुनें",
    pause: "रोकें",
    resume: "दोबारा सुनें",
    stop: "बंद करें",
    voiceError: "आपके ब्राउज़र में Voice सुविधा उपलब्ध नहीं है।",
  },
  en: {
    title: "Crop Doctor",
    subtitle: "Record problems affecting your crops",
    crop: "Crop Name",
    problem: "Problem Type",
    symptoms: "Problem Description",
    photo: "Crop Photo",
    save: "Save Problem",
    records: "Recorded Problems",
    empty: "No problems recorded yet",
    success: "Problem saved successfully!",
    delete: "Delete",
    select: "Select",
    leaves: "Leaf Problem",
    insects: "Insects / Pests",
    growth: "Crop Growth",
    water: "Water Problem",
    other: "Other",
    note: "Upload a crop photo and let AI check for possible diseases.",
    photoNote: "The photo is used for AI analysis and is not saved in records.",
    retake: "Choose another photo",
    analyze: "Analyze Crop with AI",
    analyzing: "AI is analyzing...",
    diagnosis: "AI Diagnosis Report",
    diagnosisError: "Crop analysis failed. Please try again.",
    needPhoto: "Please select a crop photo first.",
    treatment: "AI Suggested Solution",
    camera: "Open Camera",
    capture: "Capture Photo",
    closeCamera: "Close Camera",
    listen: "Listen to Report",
    pause: "Pause",
    resume: "Resume",
    stop: "Stop",
    voiceError: "Voice is not supported in your browser.",
  },
  pa: {
    title: "ਫਸਲ ਡਾਕਟਰ",
    subtitle: "ਆਪਣੀ ਫਸਲ ਦੀ ਸਮੱਸਿਆ ਦਰਜ ਕਰੋ",
    crop: "ਫਸਲ ਦਾ ਨਾਮ",
    problem: "ਸਮੱਸਿਆ ਦੀ ਕਿਸਮ",
    symptoms: "ਸਮੱਸਿਆ ਦਾ ਵੇਰਵਾ",
    photo: "ਫਸਲ ਦੀ ਫੋਟੋ",
    save: "ਸਮੱਸਿਆ ਸੇਵ ਕਰੋ",
    records: "ਦਰਜ ਕੀਤੀਆਂ ਸਮੱਸਿਆਵਾਂ",
    empty: "ਅਜੇ ਕੋਈ ਸਮੱਸਿਆ ਦਰਜ ਨਹੀਂ ਹੈ",
    success: "ਸਮੱਸਿਆ ਸੇਵ ਹੋ ਗਈ!",
    delete: "ਹਟਾਓ",
    select: "ਚੁਣੋ",
    leaves: "ਪੱਤਿਆਂ ਦੀ ਸਮੱਸਿਆ",
    insects: "ਕੀੜੇ",
    growth: "ਫਸਲ ਦਾ ਵਾਧਾ",
    water: "ਪਾਣੀ ਦੀ ਸਮੱਸਿਆ",
    other: "ਹੋਰ",
    note: "ਫਸਲ ਦੀ ਫੋਟੋ ਅਪਲੋਡ ਕਰੋ ਅਤੇ AI ਤੋਂ ਜਾਂਚ ਕਰਵਾਓ।",
    photoNote: "ਫੋਟੋ ਜਾਂਚ ਲਈ ਵਰਤੀ ਜਾਵੇਗੀ, ਰਿਕਾਰਡ ਵਿੱਚ ਸੇਵ ਨਹੀਂ ਹੋਵੇਗੀ।",
    retake: "ਦੂਜੀ ਫੋਟੋ ਚੁਣੋ",
    analyze: "AI ਨਾਲ ਫਸਲ ਦੀ ਜਾਂਚ ਕਰੋ",
    analyzing: "AI ਜਾਂਚ ਕਰ ਰਿਹਾ ਹੈ...",
    diagnosis: "AI ਜਾਂਚ ਰਿਪੋਰਟ",
    diagnosisError: "ਜਾਂਚ ਨਹੀਂ ਹੋ ਸਕੀ। ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",
    needPhoto: "ਪਹਿਲਾਂ ਫੋਟੋ ਚੁਣੋ।",
    treatment: "AI ਵੱਲੋਂ ਸੁਝਾਇਆ ਹੱਲ",
    camera: "ਕੈਮਰਾ ਖੋਲ੍ਹੋ",
    capture: "ਫੋਟੋ ਖਿੱਚੋ",
    closeCamera: "ਕੈਮਰਾ ਬੰਦ ਕਰੋ",
    listen: "ਰਿਪੋਰਟ ਸੁਣੋ",
    pause: "ਰੋਕੋ",
    resume: "ਦੁਬਾਰਾ ਸੁਣੋ",
    stop: "ਬੰਦ ਕਰੋ",
    voiceError: "ਤੁਹਾਡੇ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਆਵਾਜ਼ ਦੀ ਸਹੂਲਤ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।",
  },
  bn: {
    title: "ফসল ডাক্তার",
    subtitle: "আপনার ফসলের সমস্যা নথিভুক্ত করুন",
    crop: "ফসলের নাম",
    problem: "সমস্যার ধরন",
    symptoms: "সমস্যার বিবরণ",
    photo: "ফসলের ছবি",
    save: "সমস্যা সংরক্ষণ করুন",
    records: "সংরক্ষিত সমস্যা",
    empty: "এখনও কোনো সমস্যা নথিভুক্ত নেই",
    success: "সমস্যা সংরক্ষিত হয়েছে!",
    delete: "মুছুন",
    select: "নির্বাচন করুন",
    leaves: "পাতার সমস্যা",
    insects: "পোকামাকড়",
    growth: "ফসলের বৃদ্ধি",
    water: "পানির সমস্যা",
    other: "অন্যান্য",
    note: "ফসলের ছবি আপলোড করুন এবং AI দিয়ে পরীক্ষা করুন।",
    photoNote: "ছবি AI পরীক্ষার জন্য ব্যবহৃত হবে, রেকর্ডে সংরক্ষিত হবে না।",
    retake: "অন্য ছবি নিন",
    analyze: "AI দিয়ে ফসল পরীক্ষা করুন",
    analyzing: "AI পরীক্ষা করছে...",
    diagnosis: "AI পরীক্ষার রিপোর্ট",
    diagnosisError: "পরীক্ষা করা যায়নি। আবার চেষ্টা করুন।",
    needPhoto: "প্রথমে একটি ছবি নির্বাচন করুন।",
    treatment: "AI প্রস্তাবিত সমাধান",
    camera: "ক্যামেরা খুলুন",
    capture: "ছবি তুলুন",
    closeCamera: "ক্যামেরা বন্ধ করুন",
    listen: "রিপোর্ট শুনুন",
    pause: "বিরতি দিন",
    resume: "আবার শুনুন",
    stop: "বন্ধ করুন",
    voiceError: "আপনার ব্রাউজারে ভয়েস সুবিধা নেই।",
  },
};

const cropNames = {
  wheat: "Wheat",
  rice: "Rice",
  maize: "Maize",
  sugarcane: "Sugarcane",
  cotton: "Cotton",
  potato: "Potato",
  mustard: "Mustard",
};

const languageNames = {
  hi: "Hindi",
  en: "English",
  pa: "Punjabi",
  bn: "Bengali",
};

const voiceLocales = {
  hi: "hi-IN",
  en: "en-IN",
  pa: "pa-IN",
  bn: "bn-IN",
};

function loadRecords() {
  try {
    const data = JSON.parse(
      localStorage.getItem("agromitra-doctor") || "[]"
    );
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export default function CropDoctor({ language = "hi" }) {
  const t = labels[language] || labels.en;

  const [records, setRecords] = useState(loadRecords);
  const [form, setForm] = useState({
    crop: "",
    problem: "",
    symptoms: "",
  });

  const [crops] = useState(() => {
    try {
      const data = JSON.parse(
        localStorage.getItem("agromitra-crops") || "[]"
      );
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  });

  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [cameraOpen, setCameraOpen] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [paused, setPaused] = useState(false);

  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const fileInputRef = useRef(null);
  const utteranceRef = useRef(null);

  useEffect(() => {
    return () => {
      if (photoPreview) {
        URL.revokeObjectURL(photoPreview);
      }
    };
  }, [photoPreview]);

  // Stop voice when component closes
  useEffect(() => {
    return () => {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Voice stop function
  function stopVoice() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }

    utteranceRef.current = null;
    setSpeaking(false);
    setPaused(false);
  }

  // Listen to AI diagnosis
  function listenDiagnosis() {
    if (!diagnosis) return;

    if (!("speechSynthesis" in window)) {
      setMessage(t.voiceError);
      return;
    }

    stopVoice();

    const speech = new SpeechSynthesisUtterance(diagnosis);
    const locale = voiceLocales[language] || "en-IN";
    const voices = window.speechSynthesis.getVoices();

    const selectedVoice =
      voices.find((voice) =>
        voice.lang.toLowerCase() === locale.toLowerCase()
      ) ||
      voices.find((voice) =>
        voice.lang.toLowerCase().startsWith(language)
      );

    speech.lang = locale;

    if (selectedVoice) {
      speech.voice = selectedVoice;
    }

    speech.rate = 0.9;
    speech.pitch = 1;
    speech.volume = 1;

    speech.onstart = () => {
      setSpeaking(true);
      setPaused(false);
    };

    speech.onend = () => {
      setSpeaking(false);
      setPaused(false);
      utteranceRef.current = null;
    };

    speech.onerror = (event) => {
      console.error("Voice error:", event);
      setSpeaking(false);
      setPaused(false);
      utteranceRef.current = null;
    };

    utteranceRef.current = speech;
    window.speechSynthesis.speak(speech);
  }

  function pauseVoice() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.pause();
      setPaused(true);
    }
  }

  function resumeVoice() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.resume();
      setPaused(false);
    }
  }

  // Camera band karna
  function stopCamera() {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    setCameraOpen(false);
  }

  // Camera start karna
  async function startCamera() {
    setMessage("");

    if (!navigator.mediaDevices?.getUserMedia) {
      setMessage("Camera is not supported. Please use HTTPS or localhost.");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" } },
        audio: false,
      });

      streamRef.current = stream;
      setCameraOpen(true);
    } catch (error) {
      console.error("Camera error:", error);

      if (error.name === "NotAllowedError") {
        setMessage("Camera permission denied. Please allow camera access.");
      } else {
        setMessage("Unable to open camera. Please try gallery upload.");
      }
    }
  }

  // Camera video element ko stream dena
  useEffect(() => {
    if (cameraOpen && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.play().catch((error) => {
        console.error("Camera preview error:", error);
      });
    }
  }, [cameraOpen]);

  // Camera se photo capture karna
  function capturePhoto() {
    const video = videoRef.current;

    if (!video || !video.videoWidth || !video.videoHeight) {
      setMessage("Camera is not ready. Please wait a moment.");
      return;
    }

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const context = canvas.getContext("2d");
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(
      (blob) => {
        if (!blob) {
          setMessage("Unable to capture photo. Please try again.");
          return;
        }

        const capturedFile = new File(
          [blob],
          `crop-photo-${Date.now()}.jpg`,
          { type: "image/jpeg" }
        );

        setPhoto(capturedFile);
        setPhotoPreview(URL.createObjectURL(capturedFile));
        setDiagnosis("");
        stopVoice();
        setMessage("");
        stopCamera();
      },
      "image/jpeg",
      0.9
    );
  }

  function update(field, value) {
    setForm((old) => ({ ...old, [field]: value }));
    setMessage("");
  }

  function handlePhoto(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Please select a valid image.");
      event.target.value = "";
      return;
    }

    if (file.size > 8 * 1024 * 1024) {
      setMessage("Image must be smaller than 8 MB.");
      event.target.value = "";
      return;
    }

    stopCamera();
    stopVoice();
    setPhoto(file);
    setPhotoPreview(URL.createObjectURL(file));
    setDiagnosis("");
    setMessage("");
    event.target.value = "";
  }

  function removePhoto() {
    stopVoice();
    setPhoto(null);
    setPhotoPreview("");
    setDiagnosis("");
  }

  async function analyzeCrop() {
    if (!photo) {
      setMessage(t.needPhoto);
      return;
    }

    stopVoice();
    setLoading(true);
    setMessage("");
    setDiagnosis("");

    try {
      const data = new FormData();

      data.append("photo", photo);
      data.append("crop", form.crop || "Unknown");
      data.append("symptoms", form.symptoms || "Not provided");
      data.append(
        "language",
        languageNames[language] || "English"
      );

      const response = await fetch(
        "/api/crop-doctor",
        {
          method: "POST",
          body: data,
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || t.diagnosisError);
      }

      setDiagnosis(result.diagnosis);
    } catch (error) {
      console.error("Crop analysis error:", error);
      setMessage(error.message || t.diagnosisError);
    } finally {
      setLoading(false);
    }
  }

  function saveProblem(event) {
    event.preventDefault();

    if (
      !form.crop.trim() ||
      !form.problem ||
      !form.symptoms.trim()
    ) {
      return;
    }

    const newRecord = {
      ...form,
      id: crypto.randomUUID(),
      date: new Date().toLocaleDateString("en-CA"),
      diagnosis: diagnosis || "",
    };

    const updated = [newRecord, ...records];

    try {
      localStorage.setItem(
        "agromitra-doctor",
        JSON.stringify(updated)
      );

      setRecords(updated);
      setForm({
        crop: "",
        problem: "",
        symptoms: "",
      });
      removePhoto();
      setMessage(t.success);
    } catch {
      setMessage("Unable to save record.");
    }
  }

  function deleteProblem(id) {
    const updated = records.filter(
      (record) => record.id !== id
    );

    try {
      localStorage.setItem(
        "agromitra-doctor",
        JSON.stringify(updated)
      );
      setRecords(updated);
    } catch {
      setMessage("Unable to delete record.");
    }
  }

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  return (
    <div className="crop-doctor">
      <div className="doctor-hero">
        <span>🌱 AgroMitra AI</span>
        <h1>🩺 {t.title}</h1>
        <p>{t.subtitle}</p>
      </div>

      <div className="doctor-panel">
        <h2>🌾 {t.title}</h2>

        <p className="doctor-note">{t.note}</p>

        <form onSubmit={saveProblem}>
          <label>
            {t.crop}

            <input
              list="doctor-crop-options"
              value={form.crop}
              onChange={(e) => update("crop", e.target.value)}
              placeholder={t.crop}
              required
            />

            <datalist id="doctor-crop-options">
              {crops.map((crop) => (
                <option
                  key={crop.id}
                  value={
                    crop.cropName ||
                    crop.customCrop ||
                    cropNames[crop.crop] ||
                    crop.crop
                  }
                />
              ))}
            </datalist>
          </label>

          <label>
            {t.problem}

            <select
              value={form.problem}
              onChange={(e) => update("problem", e.target.value)}
              required
            >
              <option value="">{t.select}</option>

              {["leaves", "insects", "growth", "water", "other"].map(
                (key) => (
                  <option key={key} value={key}>
                    {t[key]}
                  </option>
                )
              )}
            </select>
          </label>

          <label>
            {t.symptoms}

            <textarea
              rows="4"
              value={form.symptoms}
              onChange={(e) => update("symptoms", e.target.value)}
              placeholder={t.symptoms}
              required
            />
          </label>

          <div className="crop-photo-section">
            <h3>📸 {t.photo}</h3>

            <div className="crop-camera-actions">
              <button
                type="button"
                className="crop-camera-button"
                onClick={startCamera}
                disabled={cameraOpen}
              >
                📷 {t.camera}
              </button>

              <label className="crop-gallery-button">
                🖼️ {t.photo}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhoto}
                  hidden
                />
              </label>
            </div>

            {cameraOpen && (
              <div className="crop-camera-preview">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                />

                <div className="crop-camera-actions">
                  <button
                    type="button"
                    className="crop-camera-button"
                    onClick={capturePhoto}
                  >
                    📸 {t.capture}
                  </button>

                  <button
                    type="button"
                    className="crop-retake-button"
                    onClick={stopCamera}
                  >
                    ✖ {t.closeCamera}
                  </button>
                </div>
              </div>
            )}

            {photoPreview && (
              <div className="doctor-photo">
                <img src={photoPreview} alt="Selected crop" />

                <button
                  type="button"
                  onClick={removePhoto}
                  className="crop-retake-button"
                >
                  🔄 {t.retake}
                </button>
              </div>
            )}
          </div>

          <p className="doctor-photo-note">{t.photoNote}</p>

          <button
            type="button"
            className="doctor-analyze"
            onClick={analyzeCrop}
            disabled={loading || !photo}
          >
            {loading ? `⏳ ${t.analyzing}` : `🔍 ${t.analyze}`}
          </button>

          {diagnosis && (
            <div className="doctor-diagnosis">
              <h2>🌿 {t.diagnosis}</h2>

              <pre>{diagnosis}</pre>

              <div className="diagnosis-voice-controls">
                {!speaking ? (
                  <button
                    type="button"
                    onClick={listenDiagnosis}
                    className="doctor-analyze"
                  >
                    🔊 {t.listen}
                  </button>
                ) : (
                  <>
                    {paused ? (
                      <button
                        type="button"
                        onClick={resumeVoice}
                        className="doctor-analyze"
                      >
                        ▶️ {t.resume}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={pauseVoice}
                        className="doctor-analyze"
                      >
                        ⏸️ {t.pause}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={stopVoice}
                      className="crop-retake-button"
                    >
                      ⏹️ {t.stop}
                    </button>
                  </>
                )}
              </div>

              <p className="diagnosis-warning">
                AI results are estimates, not confirmed diagnoses.
                Verify treatment with a qualified agricultural expert.
              </p>
            </div>
          )}

          <button type="submit" className="doctor-save">
            💾 {t.save}
          </button>

          {message && <p role="status">{message}</p>}
        </form>
      </div>

      <div className="doctor-panel">
        <h2>📋 {t.records}</h2>

        {records.length === 0 ? (
          <p>{t.empty}</p>
        ) : (
          <div className="doctor-records">
            {records.map((record) => (
              <div className="doctor-record" key={record.id}>
                <div>
                  <h3>🌱 {record.crop}</h3>
                  <p>{t[record.problem] || record.problem}</p>
                  <p>📅 {record.date}</p>
                  <p>📝 {record.symptoms}</p>

                  {record.diagnosis && (
                    <div className="saved-diagnosis">
                      <strong>🌿 AI Diagnosis:</strong>
                      <pre>{record.diagnosis}</pre>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => deleteProblem(record.id)}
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
