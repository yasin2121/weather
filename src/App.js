import React, { useState, useEffect } from 'react';
import './App.css';
import WeatherCard from './components/WeatherCard';
import SearchForm from './components/SearchForm';
import { getWeatherByCity, getWeatherByCoords } from './services/weatherApi';

function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Get user's location on app load
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          handleLocationWeather(position.coords.latitude, position.coords.longitude);
        },
        (error) => {
          console.log('Location access denied:', error);
          // Default to Istanbul if location is denied
          handleCitySearch('Istanbul');
        }
      );
    } else {
      // Default to Istanbul if geolocation is not supported
      handleCitySearch('Istanbul');
    }
  }, []);

  const handleCitySearch = async (city) => {
    setLoading(true);
    setError('');
    try {
      const weatherData = await getWeatherByCity(city);
      setWeather(weatherData);
    } catch (err) {
      setError('Şehir bulunamadı. Lütfen geçerli bir şehir adı girin.');
    } finally {
      setLoading(false);
    }
  };

  const handleLocationWeather = async (lat, lon) => {
    setLoading(true);
    setError('');
    try {
      const weatherData = await getWeatherByCoords(lat, lon);
      setWeather(weatherData);
    } catch (err) {
      setError('Konum için hava durumu bilgisi alınamadı.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <div className="container">
        <h1>Hava Durumu</h1>
        <SearchForm onSearch={handleCitySearch} loading={loading} />
        
        {error && <div className="error">{error}</div>}
        
        {loading && <div className="loading">Yükleniyor...</div>}
        
        {weather && !loading && (
          <WeatherCard weather={weather} />
        )}
      </div>
    </div>
  );
}

export default App;