import React from 'react';
import './WeatherCard.css';

const WeatherCard = ({ weather }) => {
  const getWeatherIcon = (iconCode) => {
    // Use OpenWeatherMap icons or fallback to emoji
    if (iconCode) {
      return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    }
    
    // Fallback emoji based on description
    const description = weather.description.toLowerCase();
    if (description.includes('güneş') || description.includes('açık')) return '☀️';
    if (description.includes('bulut')) return '☁️';
    if (description.includes('yağmur')) return '🌧️';
    if (description.includes('kar')) return '❄️';
    if (description.includes('fırtına')) return '⛈️';
    return '🌤️';
  };

  return (
    <div className="weather-card">
      <div className="weather-header">
        <h2>{weather.city}</h2>
        {weather.country && <span className="country">{weather.country}</span>}
      </div>
      
      <div className="weather-main">
        <div className="weather-icon">
          {weather.icon ? (
            <img 
              src={getWeatherIcon(weather.icon)} 
              alt={weather.description}
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'block';
              }}
            />
          ) : null}
          <span className="fallback-icon" style={{display: 'none'}}>
            {getWeatherIcon()}
          </span>
        </div>
        <div className="temperature">
          {weather.temperature}°C
        </div>
        <div className="description">
          {weather.description}
        </div>
      </div>
      
      <div className="weather-details">
        <div className="detail-item">
          <span className="detail-label">Hissedilen</span>
          <span className="detail-value">{weather.feelsLike}°C</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Nem</span>
          <span className="detail-value">{weather.humidity}%</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Rüzgar</span>
          <span className="detail-value">{weather.windSpeed} m/s</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Basınç</span>
          <span className="detail-value">{weather.pressure} hPa</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Görüş</span>
          <span className="detail-value">{weather.visibility} km</span>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;