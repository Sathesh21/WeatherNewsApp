import type { Article } from '../types';

/**
 * Weather mapping:
 *  cold (< 15°C): depressing news
 *  hot (>= 30°C): fear-related news
 *  cool (otherwise): winning & happiness
 */
const depressing = ['recession','crisis','loss','decline','accident','disaster','death','grief','bankrupt','layoff','drought','famine','war','collapse','tragedy'];
const fear = ['threat','fear','risk','warning','outbreak','attack','surge','scarcity','shortage','ban','terror','panic','cyberattack','violence','danger'];
const happy = ['win','victory','record','growth','boom','celebrate','happiness','joy','award','success','boost','champion','profit','milestone'];

function containsAny(text: string, words: string[]) {
  const t = (text || '').toLowerCase();
  return words.some(w => t.includes(w));
}

export type WeatherMood = 'cold' | 'hot' | 'cool';

export function moodFromTempC(tempC: number): WeatherMood {
  if (tempC < 15) return 'cold';
  if (tempC >= 30) return 'hot';
  return 'cool';
}

export function filterArticlesByWeather(articles: Article[], mood: WeatherMood): Article[] {
  const pick = (w: string[]) => articles.filter(a => containsAny(`${a.title} ${a.description || ''}`, w));
  if (mood === 'cold') return pick(depressing);
  if (mood === 'hot') return pick(fear);
  return pick(happy);
}
