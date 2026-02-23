import React, { useState } from 'react'
import './App.css'
import SearchBar from './components/SearchBar'
import WeatherDisplay from './components/WeatherDisplay'
import WeeklyForecast from './components/WeeklyForecast'
import ImageCarousel from './components/ImageCarousel'
import { getWeatherByCity, getForecastByCity } from './services/weatherService'

function App() {
  const [weather, setWeather] = useState(null)
  const [forecast, setForecast] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSearch = async (city) => {
    setLoading(true)
    setError(null)
    try {
      const [weatherData, forecastData] = await Promise.all([
        getWeatherByCity(city),
        getForecastByCity(city)
      ])
      setWeather(weatherData)
      setForecast(forecastData)
    } catch (err) {
      setError('Failed to fetch weather data. Please try again.')
      setWeather(null)
      setForecast(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <div className="app-header">
        <h1 className="app-title">
          <span className="title-icon">🌤️</span>
          Weather Forecast
        </h1>
        <p className="app-subtitle">Get accurate weather information for any city</p>
      </div>
      
      <ImageCarousel />
      
      <div className="app-content">
        <SearchBar onSearch={handleSearch} />
        <WeatherDisplay weather={weather} loading={loading} error={error} />
        {forecast && <WeeklyForecast forecast={forecast} />}
      </div>
    </div>
  )
}

export default App
