function WeatherCard() {
  return (
    <div className="weather-card">
      <div className="weather-top">
        <div>
          <p className="location">📍 Bengaluru, Karnataka</p>
          <p className="date">Tue, 10 December 2025 · 09:30 AM</p>
        </div>
        <h1 className="temp">21°C</h1>
      </div>

      <div className="weather-bottom">
        <span className="condition">☀️ Sunny</span>
        <span className="range">H: 21°C · L: 15°C</span>
      </div>
    </div>
  );
}

export default WeatherCard;
