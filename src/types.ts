export type Units = 'metric' | 'imperial';

export interface SettingsState {
  units: Units;
  categories: string[];
}

export interface WeatherNow {
  temp: number;
  condition: string;
  icon: string;
  city: string;
  country: string;
}

export interface ForecastDay {
  date: string;      // YYYY-MM-DD
  min: number;
  max: number;
  icon: string;
  condition: string;
}

export interface Article {
  title: string;
  description: string | null;
  url: string;
  source: string;
  publishedAt: string;
}
