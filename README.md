# WeatherNewsApp 🌦️📰

WeatherNewsApp is a React Native application built with **React Native** and **TypeScript** that fetches weather information and news headlines. It includes a unique feature to filter news based on current weather conditions.

---

## Features

### 1. Weather Information
- Fetches current weather based on the user’s location.
- Displays:
  - Temperature
  - Weather conditions
  - 5-day forecast
- Uses the **OpenWeatherMap API**.

### 2. News Headlines
- Fetches the latest news headlines.
- Displays:
  - Headline
  - Brief description
  - Link to full article
- Uses the **NewsAPI**.

### 3. Weather-Based News Filtering
- Filters news according to weather conditions:
  - **Cold:** Shows depressing news.
  - **Hot:** Shows news related to fear.
  - **Cool:** Shows news about winning and happiness.

### 4. Settings
- Choose preferred temperature units (**Celsius/Fahrenheit**).
- Select news categories of interest.

---

## Tech Stack
- **React Native** (via Expo)
- **TypeScript**
- **State management:** Context API / Provider
- **Weather API:** OpenWeatherMap
- **News API:** NewsAPI
- **UI:** Responsive design for multiple screen sizes

---

## Getting Started

### Prerequisites
- Node.js >= 18
- npm >= 10
- Expo CLI: `npm install -g expo-cli`
- Git

### Installation
1. Clone the repository:
```bash
git clone https://github.com/<YOUR_GITHUB_USERNAME>/WeatherNewsApp.git
cd WeatherNewsApp
