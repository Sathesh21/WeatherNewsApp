import ArticleCard from '@/src/components/ArticleCard';
import ForecastStrip from '@/src/components/ForecastStrip';
import { useSettings } from '@/src/context/SettingsProvider';
import { fetchTopHeadlines } from '@/src/services/news';
import { fetch5DayForecastByCoords, fetchCurrentWeatherByCoords } from '@/src/services/weather';
import { Article, ForecastDay, WeatherNow } from '@/src/types';
import { filterArticlesByWeather, moodFromTempC } from '@/src/utils/filterNews';
import { LinearGradient } from "expo-linear-gradient";
import * as Location from 'expo-location';
import { Link, useNavigation } from 'expo-router';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    Pressable,
    RefreshControl,
    StyleSheet,
    Text,
    View
} from 'react-native';

export default function Home() {
    const navigation = useNavigation();
    const { units, categories } = useSettings();
    const [weather, setWeather] = useState<WeatherNow | null>(null);
    const [forecast, setForecast] = useState<ForecastDay[]>([]);
    const [articles, setArticles] = useState<Article[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        navigation.setOptions({
            headerTitle: () => (
                <Text style={{ fontSize: 18, fontWeight: '700', color: 'white' }}>
                    🌤 Weather & News
                </Text>
            ),
            headerRight: () => (
                <Link href="/settings" asChild>
                    <Pressable>
                        <Text style={{ fontSize: 18, color: 'white', fontWeight: 'bold' }}>⚙️ Settings</Text>
                    </Pressable>
                </Link>
            ),
        });
    }, [navigation]);

    const load = useCallback(async () => {
        setError(null);
        setLoading(true);
        try {
            const { status } = await Location.requestForegroundPermissionsAsync();
            let coords = { latitude: 28.6139, longitude: 77.2090 }; // fallback: New Delhi

            if (status === 'granted') {
                const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
                coords = { latitude: pos.coords.latitude, longitude: pos.coords.longitude };
            }

            const [w, f, news] = await Promise.all([
                fetchCurrentWeatherByCoords(coords, units),
                fetch5DayForecastByCoords(coords, units),
                fetchTopHeadlines(categories),
            ]);

            setWeather(w);
            setForecast(f);
            setArticles(news);
        } catch (e: any) {
            setError(e?.message ?? 'Failed to load data');
        } finally {
            setLoading(false);
        }
    }, [units, categories]);

    useEffect(() => {
        load();
    }, [load]);

    const filteredArticles = useMemo(() => {
        if (!weather) return [];
        const tempC = units === 'metric' ? weather.temp : (weather.temp - 32) * 5 / 9;
        const mood = moodFromTempC(tempC);
        return filterArticlesByWeather(articles, mood);
    }, [weather, articles, units]);

    const onRefresh = async () => {
        setRefreshing(true);
        await load();
        setRefreshing(false);
    };

    return (
        <FlatList
            style={{ flex: 1, backgroundColor: '#e0f2fe' }}
            ListHeaderComponent={
                <View style={styles.header}>
                    {loading ? (
                        <View style={styles.center}><ActivityIndicator size="large" /></View>
                    ) : error ? (
                        <View style={styles.center}><Text>{error}</Text></View>
                    ) : weather ? (
                        <View>
                            {/* Weather Card */}
                            <LinearGradient
                                colors={["#60a5fa", "#2563eb"]}
                                style={styles.weatherCard}
                            >
                                <Text style={styles.city}>{weather.city}, {weather.country}</Text>
                                <Text style={styles.temp}>
                                    🌡 {Math.round(weather.temp)}° {units === 'metric' ? 'C' : 'F'}
                                </Text>
                                <Text style={styles.condition}>☁ {weather.condition}</Text>
                            </LinearGradient>

                            <View style={{ marginTop: 12 }}>
                                <LinearGradient
                                    colors={["#60a5fa", "#2563eb"]}
                                    style={styles.weatherCard}
                                >
                                    <ForecastStrip days={forecast} />
                                </LinearGradient>
                            </View>

                            {/* News Section */}
                            <Text style={[styles.sectionTitle, { marginTop: 16 }]}>
                                📰 Headlines (Weather-Matched)
                            </Text>
                        </View>
                    ) : null}
                </View>
            }
            data={filteredArticles}
            keyExtractor={(a) => a.url}
            renderItem={({ item }) => <ArticleCard a={item} />}
            ListEmptyComponent={
                !loading ? (
                    <View style={{ padding: 16 }}>
                        <Text>No matching articles. Try different categories in Settings.</Text>
                    </View>
                ) : null
            }
            refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            contentContainerStyle={{ padding: 16 }}
        />
    );
}

const styles = StyleSheet.create({
    header: { paddingTop: 8 },
    center: { paddingVertical: 40, alignItems: 'center' },
    link: { color: 'white', fontWeight: '600', fontSize: 16 },
    weatherCard: {
        borderRadius: 20,
        padding: 20,
        marginTop: 12,
        shadowColor: '#000',
        shadowOpacity: 0.15,
        shadowRadius: 10,
        elevation: 5,
    },
    city: { fontWeight: '700', fontSize: 18, color: '#fff', marginBottom: 6 },
    temp: { fontSize: 26, fontWeight: '700', color: '#fff' },
    condition: { fontSize: 18, fontWeight: '500', color: '#f1f5f9', marginTop: 4 },
    sectionTitle: { fontWeight: '700', fontSize: 20, marginBottom: 8, color: '#111827' },
});
