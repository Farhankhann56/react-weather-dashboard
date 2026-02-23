import React from 'react';

function WeeklyForecast({ forecast }) {
  if (!forecast || !forecast.list) {
    return null;
  }

  // Group forecast by day and get one forecast per day
  const dailyForecasts = [];
  const seenDays = new Set();
  
  forecast.list.forEach((item) => {
    const date = new Date(item.dt * 1000);
    const dayKey = date.toDateString();
    
    if (!seenDays.has(dayKey) && dailyForecasts.length < 7) {
      seenDays.add(dayKey);
      dailyForecasts.push({
        date: date,
        dayName: date.toLocaleDateString('en-US', { weekday: 'short' }),
        temp: Math.round(item.main.temp),
        feelsLike: Math.round(item.main.feels_like),
        description: item.weather[0].description,
        icon: item.weather[0].icon,
        humidity: item.main.humidity,
        windSpeed: item.wind?.speed || 0
      });
    }
  });

  return (
    <div className="weekly-forecast">
      <h3 className="forecast-title">7-Day Forecast</h3>
      <div className="forecast-container">
        {dailyForecasts.map((day, index) => (
          <div key={index} className="forecast-card" style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="forecast-day">{day.dayName}</div>
            <div className="forecast-date">{day.date.getDate()}/{day.date.getMonth() + 1}</div>
            <img
              src={`https://openweathermap.org/img/wn/${day.icon}@2x.png`}
              alt={day.description}
              className="forecast-icon"
            />
            <div className="forecast-temp">{day.temp}°C</div>
            <div className="forecast-description">{day.description}</div>
            <div className="forecast-details">
              <span className="forecast-humidity">💧 {day.humidity}%</span>
              <span className="forecast-wind">💨 {Math.round(day.windSpeed)} m/s</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WeeklyForecast;

