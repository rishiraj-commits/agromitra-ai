
import { useEffect, useState } from "react";
import "./Weather.css";

const getPlaceName = (place) =>
  [place.name, place.admin2, place.admin1, place.country]
    .filter(Boolean)
    .filter((item, index, arr) => arr.indexOf(item) === index)
    .join(", ");

const extraText = {
  hi: {
    placeholder: "शहर, जिला या गाँव खोजें, जैसे रुड़की",
    unavailable: "उपलब्ध नहीं",
    currentLocation: "मेरी वर्तमान लोकेशन",
    shortName: "कम से कम 2 अक्षर लिखें।",
    searchFailed: "स्थान खोजने में समस्या आई।",
    weatherFailed: "मौसम की जानकारी नहीं मिल सकी।",
    gpsUnsupported: "आपका ब्राउज़र लोकेशन सपोर्ट नहीं करता।",
    gpsDenied: "लोकेशन की अनुमति नहीं मिली।",
    gpsFailed: "लोकेशन नहीं मिल सकी। शहर खोजें।",
  },
  en: {
    placeholder: "Search city, district or village",
    unavailable: "Not available",
    currentLocation: "My Current Location",
    shortName: "Enter at least 2 characters.",
    searchFailed: "Location search failed.",
    weatherFailed: "Could not load weather.",
    gpsUnsupported: "Your browser does not support location.",
    gpsDenied: "Location permission denied.",
    gpsFailed: "Could not detect location. Search a city.",
  },
  pa: {
    placeholder: "ਸ਼ਹਿਰ, ਜ਼ਿਲ੍ਹਾ ਜਾਂ ਪਿੰਡ ਲੱਭੋ",
    unavailable: "ਉਪਲਬਧ ਨਹੀਂ",
    currentLocation: "ਮੇਰੀ ਮੌਜੂਦਾ ਲੋਕੇਸ਼ਨ",
    shortName: "ਘੱਟੋ-ਘੱਟ 2 ਅੱਖਰ ਲਿਖੋ।",
    searchFailed: "ਥਾਂ ਲੱਭਣ ਵਿੱਚ ਸਮੱਸਿਆ ਆਈ।",
    weatherFailed: "ਮੌਸਮ ਦੀ ਜਾਣਕਾਰੀ ਨਹੀਂ ਮਿਲੀ।",
    gpsUnsupported: "ਤੁਹਾਡਾ ਬ੍ਰਾਊਜ਼ਰ ਲੋਕੇਸ਼ਨ ਸਪੋਰਟ ਨਹੀਂ ਕਰਦਾ।",
    gpsDenied: "ਲੋਕੇਸ਼ਨ ਦੀ ਇਜਾਜ਼ਤ ਨਹੀਂ ਮਿਲੀ।",
    gpsFailed: "ਲੋਕੇਸ਼ਨ ਨਹੀਂ ਮਿਲੀ। ਸ਼ਹਿਰ ਲੱਭੋ।",
  },
  bn: {
    placeholder: "শহর, জেলা বা গ্রাম খুঁজুন",
    unavailable: "পাওয়া যাচ্ছে না",
    currentLocation: "আমার বর্তমান অবস্থান",
    shortName: "কমপক্ষে ২টি অক্ষর লিখুন।",
    searchFailed: "অবস্থান খুঁজতে সমস্যা হয়েছে।",
    weatherFailed: "আবহাওয়ার তথ্য পাওয়া যায়নি।",
    gpsUnsupported: "আপনার ব্রাউজার অবস্থান সমর্থন করে না।",
    gpsDenied: "অবস্থানের অনুমতি পাওয়া যায়নি।",
    gpsFailed: "অবস্থান পাওয়া যায়নি। শহর খুঁজুন।",
  },
};

export default function Weather({ t, language = "hi" }) {
  const tr = extraText[language] || extraText.en;

  const [query, setQuery] = useState("Roorkee");
  const [results, setResults] = useState([]);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [weather, setWeather] = useState(null);
  const [searching, setSearching] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorKey, setErrorKey] = useState("");

  const messages = {
    short: tr.shortName,
    search: tr.searchFailed,
    weather: tr.weatherFailed,
    notFound: t.locationError,
    gpsUnsupported: tr.gpsUnsupported,
    gpsDenied: tr.gpsDenied,
    gpsFailed: tr.gpsFailed,
  };

  async function fetchWeather(latitude, longitude, placeName) {
    setLoading(true);
    setErrorKey("");

    try {
      const url = new URL("https://api.open-meteo.com/v1/forecast");

      url.search = new URLSearchParams({
        latitude: String(latitude),
        longitude: String(longitude),
        current:
          "temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m",
        hourly: "precipitation_probability",
        forecast_days: "1",
        timezone: "auto",
      });

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("weather");
      }

      const data = await response.json();

      if (!data.current) {
        throw new Error("weather");
      }

      setWeather(data);
      setSelectedPlace(placeName);
      setResults([]);
    } catch {
      setErrorKey("weather");
    } finally {
      setLoading(false);
    }
  }

  async function searchLocation(event) {
    event.preventDefault();

    const name = query.trim();

    if (name.length < 2) {
      setErrorKey("short");
      return;
    }

    setSearching(true);
    setErrorKey("");
    setResults([]);

    try {
      const searchAPI = async (countryOnly) => {
        const url = new URL(
          "https://geocoding-api.open-meteo.com/v1/search"
        );

        const params = {
          name,
          count: "100",
          language: "en",
          format: "json",
        };

        if (countryOnly) {
          params.countryCode = "IN";
        }

        url.search = new URLSearchParams(params);

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error("search");
        }

        const data = await response.json();
        return data.results || [];
      };

      // First search in India
      let places = await searchAPI(true);

      // If no result, search globally
      if (places.length === 0) {
        places = await searchAPI(false);
      }

      if (places.length === 0) {
        setErrorKey("notFound");
        return;
      }

      const uniquePlaces = Array.from(
        new Map(
          places.map((place) => [place.id, place])
        ).values()
      );

      setResults(uniquePlaces);
    } catch (error) {
      console.error("Location search error:", error);
      setErrorKey("search");
    } finally {
      setSearching(false);
    }
  }

  function useMyLocation() {
    if (!navigator.geolocation) {
      setErrorKey("gpsUnsupported");
      return;
    }

    setLoading(true);
    setErrorKey("");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        fetchWeather(
          position.coords.latitude,
          position.coords.longitude,
          "GPS"
        );
      },
      (err) => {
        setLoading(false);
        setErrorKey(
          err.code === 1 ? "gpsDenied" : "gpsFailed"
        );
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 60000,
      }
    );
  }

  useEffect(() => {
    fetchWeather(29.8543, 77.888, "Roorkee, Uttarakhand, India");
  }, []);

  const current = weather?.current;
  const currentHour = current?.time?.slice(0, 13);

  const hourIndex =
    weather?.hourly?.time?.findIndex((time) =>
      time.startsWith(currentHour)
    ) ?? -1;

  const rainChance =
    hourIndex >= 0
      ? weather.hourly.precipitation_probability?.[hourIndex]
      : null;

  const placeLabel =
    selectedPlace === "GPS"
      ? tr.currentLocation
      : selectedPlace;

  return (
    <div className="weather-v2">
      <h1>🌦️ {t.weather}</h1>
      <p>{t.weatherInfo}</p>

      <form
        className="weather-v2-search"
        onSubmit={searchLocation}
      >
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={tr.placeholder}
          aria-label={tr.placeholder}
        />

        <button
          type="submit"
          disabled={searching || loading}
        >
          🔍 {searching ? t.searching : t.search}
        </button>
      </form>

      <button
        type="button"
        className="weather-v2-gps"
        onClick={useMyLocation}
        disabled={loading}
      >
        📍 {t.location}
      </button>

      {errorKey && (
        <div className="weather-v2-error" role="alert">
          {messages[errorKey]}
        </div>
      )}

      {results.length > 0 && (
        <div className="weather-v2-results">
          <h3>{t.selectLocation}</h3>

          {results.map((place) => (
            <button
              key={place.id}
              type="button"
              disabled={loading}
              onClick={() =>
                fetchWeather(
                  place.latitude,
                  place.longitude,
                  getPlaceName(place)
                )
              }
            >
              <span>📍 {getPlaceName(place)}</span>
              <span>→</span>
            </button>
          ))}
        </div>
      )}

      {loading && <p>⏳ {t.loading}</p>}

      {current && (
        <div className="weather-v2-card">
          <h2>📍 {placeLabel}</h2>

          <div className="weather-v2-temp">
            {Math.round(current.temperature_2m)}°C
          </div>

          <p>
            🌡️ {t.feels}: {current.apparent_temperature}°C
          </p>

          <p>
            💧 {t.humidity}: {current.relative_humidity_2m}%
          </p>

          <p>
            💨 {t.wind}: {current.wind_speed_10m} km/h
          </p>

          <p>
            🌧️ {t.precipitation}: {current.precipitation} mm
          </p>

          <p>
            ☔ {t.rainChance}:{" "}
            {rainChance == null
              ? tr.unavailable
              : `${rainChance}%`}
          </p>

          <small>
            {t.weatherTime}: {current.time}
          </small>
        </div>
      )}

      <p className="weather-v2-note">
        {t.weatherNote}
      </p>
    </div>
  );
}
