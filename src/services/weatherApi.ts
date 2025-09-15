import { WeatherData, GeocodingResponse, WeatherResponse } from '../types/weather';

const GEOCODING_API = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_API = 'https://api.open-meteo.com/v1/forecast';

export const fetchWeatherData = async (cityName: string): Promise<WeatherData> => {
  try {
    // Step 1: Get coordinates from city name
    const geocodingUrl = `${GEOCODING_API}?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`;
    const geocodingResponse = await fetch(geocodingUrl);
    
    if (!geocodingResponse.ok) {
      throw new Error('Failed to fetch location data');
    }
    
    const geocodingData: GeocodingResponse = await geocodingResponse.json();
    
    if (!geocodingData.results || geocodingData.results.length === 0) {
      throw new Error('City not found. Please check the spelling and try again!');
    }
    
    const location = geocodingData.results[0];
    
    // Step 2: Get weather data using coordinates with 7-day forecast
    const weatherUrl = `${WEATHER_API}?latitude=${location.latitude}&longitude=${location.longitude}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode,windspeed_10m_max,precipitation_sum&hourly=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation_probability,visibility,uv_index&timezone=auto&forecast_days=7`;
    const weatherResponse = await fetch(weatherUrl);
    
    if (!weatherResponse.ok) {
      throw new Error('Failed to fetch weather data');
    }
    
    const weatherData: WeatherResponse = await weatherResponse.json();
    
    // Step 3: Combine the data
    return {
      name: location.name,
      latitude: location.latitude,
      longitude: location.longitude,
      current_weather: weatherData.current_weather,
      daily: weatherData.daily,
      hourly: weatherData.hourly
    };
    
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Something went wrong. Please try again!');
  }
};