# Weather Now 🌦️

A beautiful, glassmorphic weather application built with React, TailwindCSS, and Framer Motion. Get real-time weather information for any city worldwide with smooth animations and a modern UI.

![Weather Now Screenshot](https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800&h=400&fit=crop&crop=center)

## ✨ Features

- **City Search**: Find weather information for any city worldwide
- **Real-time Data**: Current temperature, weather conditions, wind speed, and local time
- **Beautiful UI**: Glassmorphic design with animated gradient background
- **Smooth Animations**: Framer Motion powered transitions and micro-interactions
- **Mobile-First**: Fully responsive design that works on all devices
- **Weather Icons**: Dynamic weather icons and emojis based on conditions
- **Error Handling**: Friendly error messages with retry functionality
- **Loading States**: Elegant loading animations while fetching data

## 🚀 Tech Stack

- **React** - UI framework with functional components and hooks
- **TypeScript** - Type-safe JavaScript
- **TailwindCSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Open-Meteo API** - Weather and geocoding data
- **Vite** - Fast development server and build tool

## 📱 Design Features

### Glassmorphism
- Translucent cards with backdrop blur effects
- Subtle borders and shadows
- Layered visual depth

### Animations
- Fade-in and slide-up transitions
- Loading spinner animations
- Hover and tap interactions
- Animated background patterns

### Responsive Design
- Mobile-first approach
- Optimized layouts for all screen sizes
- Touch-friendly interactions

## 🛠️ Setup & Installation

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd weather-now
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## 🌐 API Information

This app uses the **Open-Meteo API**, which provides:
- Free weather data (no API key required)
- Global coverage
- Real-time weather conditions
- Geocoding for city name to coordinates conversion

**API Endpoints:**
- Geocoding: `https://geocoding-api.open-meteo.com/v1/search`
- Weather: `https://api.open-meteo.com/v1/forecast`

## 📱 Usage

1. **Enter a city name** in the search field
2. **Click the search button** or press Enter
3. **View weather information** including:
   - Current temperature in Celsius
   - Weather description with emoji
   - Wind speed in km/h
   - Local time
4. **Handle errors** gracefully with retry options

## 🎨 UI Components

### SearchForm
- Clean input field with glassmorphic styling
- Animated search button with loading states
- Form validation and submission handling

### WeatherCard
- Displays weather information in a beautiful card layout
- Dynamic weather icons based on conditions
- Grid layout for weather details

### ErrorCard
- Friendly error messages with animations
- Retry functionality
- Shake animation for attention

### LoadingSpinner
- Smooth rotating animation
- Glassmorphic styling
- User feedback during API calls

## 🎯 Weather Conditions

The app supports a wide range of weather conditions with appropriate icons:

- ☀️ Clear sky
- 🌤️ Partly cloudy
- ☁️ Overcast
- 🌧️ Rain
- ⛈️ Thunderstorm
- ❄️ Snow
- 🌫️ Fog
- 🌨️ Freezing conditions

## 📱 Mobile Experience

- **Touch-optimized**: All interactive elements are sized for touch
- **Responsive typography**: Text scales appropriately across devices
- **Optimized layouts**: Stack layout on mobile, centered on desktop
- **Fast loading**: Optimized assets and efficient rendering

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm run build
# Deploy dist/ folder to Vercel
```

### Netlify
```bash
npm run build
# Deploy dist/ folder to Netlify
```

### Other Platforms
The app can be deployed to any static hosting service that supports single-page applications.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [Open-Meteo](https://open-meteo.com/) for the free weather API
- [Framer Motion](https://www.framer.com/motion/) for beautiful animations
- [TailwindCSS](https://tailwindcss.com/) for rapid styling
- [Lucide React](https://lucide.dev/) for beautiful icons

---

Made with ❤️ for outdoor enthusiasts everywhere! 🏔️