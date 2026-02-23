import React from 'react';

function WeatherDisplay({ weather, loading, error }) {
  if (loading) {
    return (
      <div className="weather-loading">
        <div className="loading-spinner"></div>
        <p>Loading weather data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="weather-error">
        <span className="error-icon">⚠️</span>
        <p>{error}</p>
      </div>
    );
  }

  if (!weather) {
    return (
      <div className="weather-empty">
        <span className="empty-icon">🔍</span>
        <p>Enter a city name to get weather information</p>
      </div>
    );
  }

  const currentDate = new Date();
  const timeString = currentDate.toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit' 
  });
  const dateString = currentDate.toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <div className="weather-display">
      <div className="weather-header">
        <h2 className="weather-city">{weather.name}</h2>
        <p className="weather-date">{dateString}</p>
        <p className="weather-time">{timeString}</p>
      </div>
      
      <div className="weather-main">
        <div className="weather-icon-container">
          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt={weather.weather[0].description}
            className="weather-icon"
          />
        </div>
        <div className="temperature-container">
          <p className="temperature">{Math.round(weather.main.temp)}°C</p>
          <p className="feels-like">Feels like {Math.round(weather.main.feels_like)}°C</p>
        </div>
      </div>
      
      <p className="description">{weather.weather[0].description}</p>
      
      <div className="weather-details">
        <div className="detail-card">
          <span className="detail-icon">💧</span>
          <div className="detail-info">
            <p className="detail-label">Humidity</p>
            <p className="detail-value">{weather.main.humidity}%</p>
          </div>
        </div>
        <div className="detail-card">
          <span className="detail-icon">💨</span>
          <div className="detail-info">
            <p className="detail-label">Wind Speed</p>
            <p className="detail-value">{weather.wind?.speed ? Math.round(weather.wind.speed) : 0} m/s</p>
          </div>
        </div>
        <div className="detail-card">
          <span className="detail-icon">🌡️</span>
          <div className="detail-info">
            <p className="detail-label">Pressure</p>
            <p className="detail-value">{weather.main.pressure} hPa</p>
          </div>
        </div>
        <div className="detail-card">
          <span className="detail-icon">👁️</span>
          <div className="detail-info">
            <p className="detail-label">Visibility</p>
            <p className="detail-value">{weather.visibility ? (weather.visibility / 1000).toFixed(1) : 'N/A'} km</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WeatherDisplay; 