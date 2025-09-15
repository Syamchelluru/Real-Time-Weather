import React from 'react';
import { motion } from 'framer-motion';
import { WeatherData, DailyForecast } from '../types/weather';
import { getWeatherIcon, getWeatherDescription } from '../utils/weatherUtils';

interface WeeklyForecastProps {
  data: WeatherData;
}

const WeeklyForecast: React.FC<WeeklyForecastProps> = ({ data }) => {
  const dailyForecasts: DailyForecast[] = data.daily.time.map((date, index) => ({
    date,
    maxTemp: data.daily.temperature_2m_max[index],
    minTemp: data.daily.temperature_2m_min[index],
    weatherCode: data.daily.weathercode[index],
    windSpeed: data.daily.windspeed_10m_max[index],
    precipitation: data.daily.precipitation_sum[index]
  }));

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

  const cardVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4 }
    }
  };

  const getDayName = (dateString: string, index: number) => {
    if (index === 0) return 'Today';
    if (index === 1) return 'Tomorrow';
    
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { weekday: 'short' });
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="glass-card p-6 text-white"
    >
      <motion.h3
        variants={cardVariants}
        className="text-xl font-bold mb-4 text-center"
      >
        7-Day Forecast
      </motion.h3>

      <div className="space-y-3">
        {dailyForecasts.map((forecast, index) => (
          <motion.div
            key={forecast.date}
            variants={cardVariants}
            whileHover={{ 
              scale: 1.02, 
              backgroundColor: "rgba(255, 255, 255, 0.15)",
              transition: { duration: 0.2 }
            }}
            className="bg-white/10 backdrop-blur-sm rounded-lg p-4 flex items-center justify-between cursor-pointer"
          >
            {/* Day and Date */}
            <div className="flex-1">
              <motion.div 
                className="font-semibold text-lg"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                {getDayName(forecast.date, index)}
              </motion.div>
              <motion.div 
                className="text-sm text-white/70"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.1 + 0.1 }}
              >
                {new Date(forecast.date).toLocaleDateString('en-US', { 
                  month: 'short', 
                  day: 'numeric' 
                })}
              </motion.div>
            </div>

            {/* Weather Icon */}
            <motion.div 
              className="flex-1 text-center"
              animate={{ 
                rotate: [0, 5, -5, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 3 + index * 0.5,
                repeat: Infinity,
                repeatType: "reverse",
                delay: index * 0.2
              }}
            >
              <div className="text-2xl mb-1">
                {getWeatherIcon(forecast.weatherCode)}
              </div>
              <div className="text-xs text-white/60 capitalize">
                {getWeatherDescription(forecast.weatherCode)}
              </div>
            </motion.div>

            {/* Temperature Range */}
            <div className="flex-1 text-right">
              <motion.div 
                className="flex items-center justify-end gap-2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 + 0.2 }}
              >
                <motion.span 
                  className="font-bold text-lg"
                  whileHover={{ scale: 1.1 }}
                >
                  {Math.round(forecast.maxTemp)}°
                </motion.span>
                <motion.span 
                  className="text-white/60"
                  whileHover={{ scale: 1.1 }}
                >
                  {Math.round(forecast.minTemp)}°
                </motion.span>
              </motion.div>
              
              {/* Additional Info */}
              <motion.div 
                className="text-xs text-white/50 mt-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.1 + 0.3 }}
              >
                {forecast.precipitation > 0 && (
                  <div>💧 {Math.round(forecast.precipitation)}mm</div>
                )}
                <div>💨 {Math.round(forecast.windSpeed)}km/h</div>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default WeeklyForecast;