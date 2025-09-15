// Weather code mappings based on WMO Weather interpretation codes
// https://open-meteo.com/en/docs

export const getWeatherIcon = (weatherCode: number): string => {
  const iconMap: { [key: number]: string } = {
    0: '☀️',   // Clear sky
    1: '🌤️',   // Mainly clear
    2: '⛅',   // Partly cloudy
    3: '☁️',   // Overcast
    45: '🌫️',  // Fog
    48: '🌫️',  // Depositing rime fog
    51: '🌦️',  // Drizzle: Light
    53: '🌦️',  // Drizzle: Moderate
    55: '🌦️',  // Drizzle: Dense
    56: '🌨️',  // Freezing Drizzle: Light
    57: '🌨️',  // Freezing Drizzle: Dense
    61: '🌧️',  // Rain: Slight
    63: '🌧️',  // Rain: Moderate
    65: '🌧️',  // Rain: Heavy
    66: '🌨️',  // Freezing Rain: Light
    67: '🌨️',  // Freezing Rain: Heavy
    71: '🌨️',  // Snow fall: Slight
    73: '🌨️',  // Snow fall: Moderate
    75: '❄️',  // Snow fall: Heavy
    77: '❄️',  // Snow grains
    80: '🌦️',  // Rain showers: Slight
    81: '🌧️',  // Rain showers: Moderate
    82: '🌧️',  // Rain showers: Violent
    85: '🌨️',  // Snow showers: Slight
    86: '🌨️',  // Snow showers: Heavy
    95: '⛈️',  // Thunderstorm: Slight or moderate
    96: '⛈️',  // Thunderstorm with slight hail
    99: '🌩️',  // Thunderstorm with heavy hail
  };

  return iconMap[weatherCode] || '🌤️';
};

export const getWeatherDescription = (weatherCode: number): string => {
  const descriptionMap: { [key: number]: string } = {
    0: 'clear sky',
    1: 'mainly clear',
    2: 'partly cloudy',
    3: 'overcast',
    45: 'foggy',
    48: 'foggy with rime',
    51: 'light drizzle',
    53: 'moderate drizzle',
    55: 'dense drizzle',
    56: 'light freezing drizzle',
    57: 'dense freezing drizzle',
    61: 'slight rain',
    63: 'moderate rain',
    65: 'heavy rain',
    66: 'light freezing rain',
    67: 'heavy freezing rain',
    71: 'slight snow fall',
    73: 'moderate snow fall',
    75: 'heavy snow fall',
    77: 'snow grains',
    80: 'slight rain showers',
    81: 'moderate rain showers',
    82: 'violent rain showers',
    85: 'slight snow showers',
    86: 'heavy snow showers',
    95: 'thunderstorm',
    96: 'thunderstorm with hail',
    99: 'thunderstorm with heavy hail',
  };

  return descriptionMap[weatherCode] || 'unknown';
};