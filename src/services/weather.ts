import { WEATHER_API_KEY } from "@/src/config";
import type { ForecastDay, WeatherNow } from "../types";

type Coords = { latitude: number; longitude: number };
type Units = "metric" | "imperial";

const OW_BASE = "https://api.openweathermap.org/data/2.5";

export async function fetchCurrentWeatherByCoords(
  { latitude, longitude }: Coords,
  units: Units
): Promise<WeatherNow> {
  try {
    const url = `${OW_BASE}/weather?lat=${latitude}&lon=${longitude}&units=${units}&appid=${WEATHER_API_KEY}`;
    const res = await fetch(url);
    if (!res.ok) {
      const errorText = await res.text();
      console.error("Weather API failed:", res.status, errorText);
      throw new Error(`Weather API failed with status ${res.status}`);
    }
    const json = await res.json();
    return {
      temp: json.main.temp,
      condition: json.weather?.[0]?.main ?? "N/A",
      icon: json.weather?.[0]?.icon ?? "01d",
      city: json.name,
      country: json.sys?.country ?? "",
    };
  } catch (err) {
    throw err;
  }
}

export async function fetch5DayForecastByCoords(
  { latitude, longitude }: Coords,
  units: Units
): Promise<ForecastDay[]> {
  try {
    const url = `${OW_BASE}/forecast?lat=${latitude}&lon=${longitude}&units=${units}&appid=${WEATHER_API_KEY}`;
    const res = await fetch(url);
    if (!res.ok) {
      const errorText = await res.text();
      console.error("❌ Forecast API failed:", res.status, errorText);
      throw new Error(`Forecast API failed with status ${res.status}`);
    }

    const json = await res.json();
    const byDate: Record<
      string,
      { min: number; max: number; icon: string; condition: string }
    > = {};

    for (const item of json.list as any[]) {
      const date = (item.dt_txt as string).split(" ")[0]; // YYYY-MM-DD
      const t = item.main.temp as number;
      const icon = item.weather?.[0]?.icon ?? "01d";
      const condition = item.weather?.[0]?.main ?? "N/A";

      if (!byDate[date]) byDate[date] = { min: t, max: t, icon, condition };

      byDate[date].min = Math.min(byDate[date].min, t);
      byDate[date].max = Math.max(byDate[date].max, t);
      byDate[date].icon = icon; 
      byDate[date].condition = condition;
    }

    return Object.entries(byDate)
      .slice(0, 5)
      .map(([date, v]) => ({
        date,
        min: Math.round(v.min),
        max: Math.round(v.max),
        icon: v.icon,
        condition: v.condition,
      }));
  } catch (err) {
    throw err;
  }
}
