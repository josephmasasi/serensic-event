import { useState } from "react";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<any>(null);
  const [error, setError] = useState("");

  const API_KEY = "cf7ffb72bda2dc1d5d077d6748f608bd"; // 👈 replace with your real key

  const fetchWeather = async () => {
    if (!city) return;

    try {
      setError("");
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      if (!response.ok) {
        throw new Error("City not found");
      }
      const data = await response.json();
      setWeather(data);
    } catch (err: any) {
      setError(err.message);
      setWeather(null);
    }
  };

  return (
    <div className="container">
      <h1>Weather App 🌤️</h1>
      <input
        type="text"
        placeholder="Enter city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={fetchWeather}>Search</button>

      {/* Show error if exists */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Show weather data */}
      {weather && (
  <div className="weather">
    <h2>
      {weather.name}, {weather.sys.country}
    </h2>
    <p>🌡️ Temperature: {weather.main.temp}°C</p>
    <p>☁️ Condition: {weather.weather[0].description}</p>
    <p>💨 Wind Speed: {weather.wind.speed} m/s</p>
  </div>
)}
    </div>
  );
}
