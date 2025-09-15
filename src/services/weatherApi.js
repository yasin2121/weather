const API_KEY = process.env.REACT_APP_WEATHER_API_KEY || process.env.REACT_APP_OPENWEATHER_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Check if API key is available
if (!API_KEY) {
  console.warn('Weather API key not found. Please set REACT_APP_WEATHER_API_KEY or REACT_APP_OPENWEATHER_KEY in your .env file');
}

export const getWeatherByCity = async (city) => {
  if (!API_KEY) {
    // Return mock data if no API key is available
    return getMockWeatherData(city);
  }

  try {
    const response = await fetch(
      `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric&lang=tr`
    );
    
    if (!response.ok) {
      throw new Error('City not found');
    }
    
    const data = await response.json();
    return formatWeatherData(data);
  } catch (error) {
    console.error('Error fetching weather data:', error);
    throw error;
  }
};

export const getWeatherByCoords = async (lat, lon) => {
  if (!API_KEY) {
    // Return mock data if no API key is available
    return getMockWeatherData('Current Location');
  }

  try {
    const response = await fetch(
      `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=tr`
    );
    
    if (!response.ok) {
      throw new Error('Weather data not available');
    }
    
    const data = await response.json();
    return formatWeatherData(data);
  } catch (error) {
    console.error('Error fetching weather data:', error);
    throw error;
  }
};

const formatWeatherData = (data) => {
  return {
    city: data.name,
    country: data.sys.country,
    temperature: Math.round(data.main.temp),
    description: data.weather[0].description,
    icon: data.weather[0].icon,
    humidity: data.main.humidity,
    windSpeed: data.wind.speed,
    pressure: data.main.pressure,
    feelsLike: Math.round(data.main.feels_like),
    visibility: data.visibility / 1000, // Convert to km
  };
};

// Mock data for when API key is not available
const getMockWeatherData = (city) => {
  return Promise.resolve({
    city: city,
    country: 'TR',
    temperature: 22,
    description: 'parçalı bulutlu',
    icon: '02d',
    humidity: 65,
    windSpeed: 3.5,
    pressure: 1013,
    feelsLike: 24,
    visibility: 10,
  });
};