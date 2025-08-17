export const WEATHER_API_KEY =
  process.env.EXPO_PUBLIC_OPENWEATHER_API_KEY ?? "c5b1350c51003a21989f3d6779c87f6d";

export const NEWS_API_KEY =
  process.env.EXPO_PUBLIC_NEWSAPI_KEY ?? "11f46d500576408eb21a2e867109397b";

if (!WEATHER_API_KEY || !NEWS_API_KEY) {
  console.warn("⚠️ Missing API keys. Check your .env file in project root.");
}
