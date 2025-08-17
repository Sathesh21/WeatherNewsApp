import React from 'react';
import { FlatList, Image, StyleSheet, Text, View } from 'react-native';
import type { ForecastDay } from '../types';

export default function ForecastStrip({ days }: { days: ForecastDay[] }) {
  return (
    <FlatList
      horizontal
      data={days}
      keyExtractor={(d) => d.date}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 12 }}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Image
            source={{ uri: `https://openweathermap.org/img/wn/${item.icon}@2x.png` }}
            style={{ width: 50, height: 50 }}
          />
          <Text style={styles.date}>{item.date}</Text>
          <Text style={styles.temp}>{item.min}° / {item.max}°</Text>
          <Text style={styles.cond}>{item.condition}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
 card: {
    width: 140,
    padding: 12,
    marginRight: 12,
    backgroundColor: '#bae6fd',   // soft blue card
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  date: { fontWeight: '600', color: '#0f172a' },
  temp: { marginTop: 4, fontSize: 16, fontWeight: '600', color: '#1e3a8a' },
  cond: { color: '#334155', marginTop: 2 },
});
