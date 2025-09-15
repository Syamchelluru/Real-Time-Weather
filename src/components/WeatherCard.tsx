import React from 'react';
import { motion } from 'framer-motion';
import { Wind, Clock, Droplets, Eye, Sun, Thermometer } from 'lucide-react';
import { WeatherData } from '../types/weather';
import { getWeatherIcon, getWeatherDescription } from '../utils/weatherUtils';

interface WeatherCardProps {
  data: WeatherData;
}

const WeatherCard: React.FC<WeatherCardProps> = ({ data }) => {
  const weatherIcon = getWeatherIcon(data.current_weather.weathercode);
  const weatherDescription = getWeatherDescription(data.current_weather.weathercode);
  
  // Get current hour data
  const currentHour = new Date().getHours();
  const humidity = data.hourly.relative_humidity_2m[currentHour] || 0;
  const feelsLike = data.hourly.apparent_temperature[currentHour] || data.current_weather.temperature;
  const visibility = data.hourly.visibility[currentHour] || 0;
  const uvIndex = data.hourly.uv_index[currentHour] || 0;

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 }
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="glass-card p-6 text-white"
    >
      {/* City Name */}
      <motion.h2
        variants={itemVariants}
        className="text-2xl font-bold text-center mb-6 drop-shadow-sm"
      >
        {data.name}
      </motion.h2>

      {/* Weather Icon and Temperature */}
      <motion.div
        variants={itemVariants}
        className="text-center mb-6"
      >
        <motion.div 
          className="text-6xl mb-2"
          animate={{ 
            scale: [1, 1.1, 1],
            rotate: [0, 5, -5, 0]
          }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            repeatType: "reverse"
          }}
        >
          {weatherIcon}
        </motion.div>
        <motion.div 
          className="text-5xl font-bold mb-2"
          variants={itemVariants}
        >
          {Math.round(data.current_weather.temperature)}°C
        </motion.div>
        <motion.div 
          className="text-xl text-white/80 capitalize"
          variants={itemVariants}
        >
          {weatherDescription}
        </motion.div>
      </motion.div>

      {/* Weather Details Grid */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-2 gap-3 mb-6"
      >
        {/* Wind Speed */}
        <motion.div 
          className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center"
          whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.15)" }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          >
            <Wind className="mx-auto mb-2 text-blue-200" size={24} />
          </motion.div>
          <motion.div 
            className="text-lg font-semibold"
            variants={itemVariants}
          >
            {data.current_weather.windspeed} km/h
          </motion.div>
          <div className="text-sm text-white/70">Wind Speed</div>
        </motion.div>

        {/* Time */}
        <motion.div 
          className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center"
          whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.15)" }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          >
            <Clock className="mx-auto mb-2 text-blue-200" size={24} />
          </motion.div>
          <motion.div 
            className="text-lg font-semibold"
            variants={itemVariants}
          >
            {new Date(data.current_weather.time).toLocaleTimeString('en-US', {
              hour: '2-digit',
              minute: '2-digit'
            })}
          </motion.div>
          <div className="text-sm text-white/70">Local Time</div>
        </motion.div>

        {/* Humidity */}
        <motion.div 
          className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center"
          whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.15)" }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Droplets className="mx-auto mb-2 text-blue-200" size={24} />
          </motion.div>
          <motion.div 
            className="text-lg font-semibold"
            variants={itemVariants}
          >
            {Math.round(humidity)}%
          </motion.div>
          <div className="text-sm text-white/70">Humidity</div>
        </motion.div>

        {/* Feels Like */}
        <motion.div 
          className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center"
          whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.15)" }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Thermometer className="mx-auto mb-2 text-blue-200" size={24} />
          </motion.div>
          <motion.div 
            className="text-lg font-semibold"
            variants={itemVariants}
          >
            {Math.round(feelsLike)}°C
          </motion.div>
          <div className="text-sm text-white/70">Feels Like</div>
        </motion.div>

        {/* Visibility */}
        <motion.div 
          className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center"
          whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.15)" }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <Eye className="mx-auto mb-2 text-blue-200" size={24} />
          </motion.div>
          <motion.div 
            className="text-lg font-semibold"
            variants={itemVariants}
          >
            {Math.round(visibility / 1000)} km
          </motion.div>
          <div className="text-sm text-white/70">Visibility</div>
        </motion.div>

        {/* UV Index */}
        <motion.div 
          className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center"
          whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.15)" }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            animate={{ 
              rotate: [0, 180, 360],
              scale: [1, 1.2, 1]
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <Sun className="mx-auto mb-2 text-yellow-200" size={24} />
          </motion.div>
          <motion.div 
            className="text-lg font-semibold"
            variants={itemVariants}
          >
            {Math.round(uvIndex)}
          </motion.div>
          <div className="text-sm text-white/70">UV Index</div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default WeatherCard;