import React, { useState } from 'react';
import { motion } from 'framer-motion';
import WeatherCard from './components/WeatherCard';
import WeeklyForecast from './components/WeeklyForecast';
import SearchForm from './components/SearchForm';
import ErrorCard from './components/ErrorCard';
import LoadingSpinner from './components/LoadingSpinner';
import { WeatherData } from './types/weather';
import { fetchWeatherData } from './services/weatherApi';

function App() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (cityName: string) => {
    if (!cityName.trim()) return;

    setLoading(true);
    setError(null);
    setWeatherData(null);

    try {
      const data = await fetchWeatherData(cityName);
      setWeatherData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'City not found. Please try again!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen animated-background flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md space-y-6"
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center"
        >
          <h1 className="text-4xl font-bold text-white mb-2 drop-shadow-lg">
            Weather Now
          </h1>
          <p className="text-white/80 text-lg">
            Check current weather conditions
          </p>
        </motion.div>

        {/* Search Form */}
        <SearchForm onSearch={handleSearch} loading={loading} />

        {/* Loading State */}
        {loading && <LoadingSpinner />}

        {/* Error State */}
        {error && <ErrorCard message={error} onRetry={() => setError(null)} />}

        {/* Weather Data */}
        {weatherData && <WeatherCard data={weatherData} />}

        {/* Weekly Forecast */}
        {weatherData && <WeeklyForecast data={weatherData} />}

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center text-white/60 text-sm"
        >
          Powered by Open-Meteo API
        </motion.div>
      </motion.div>
    </div>
  );
}

export default App;