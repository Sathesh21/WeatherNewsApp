import { NEWS_API_KEY } from "@/src/config";
import type { Article } from '../types';

const BASE = 'https://newsapi.org/v2';

// Fetch multiple categories and merge unique by URL
export async function fetchTopHeadlines(categories: string[], pageSize = 50, country = 'us'): Promise<Article[]> {
    const results: Article[] = [];
    const seen = new Set<string>();

    for (const cat of categories.length ? categories : ['general']) {
        const url = `${BASE}/top-headlines?country=${country}&category=${encodeURIComponent(cat)}&pageSize=${pageSize}`;
        const res = await fetch(url, { headers: { 'X-Api-Key': NEWS_API_KEY } });
        if (!res.ok) continue;
        const json = await res.json();
        for (const a of json.articles || []) {
            const key = a.url as string;
            if (!key || seen.has(key)) continue;
            seen.add(key);
            results.push({
                title: a.title,
                description: a.description,
                url: a.url,
                source: a.source?.name || 'Unknown',
                publishedAt: a.publishedAt,
            });
        }
    }
    return results;
}
