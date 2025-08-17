import { allCategories, useSettings } from '@/src/context/SettingsProvider';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Stack } from 'expo-router';
import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

export default function SettingsScreen() {
  const { units, setUnits, categories, toggleCategory } = useSettings();

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Settings' }} />

      {/* Gradient Header */}
      <LinearGradient colors={["#2563eb", "#1e3a8a"]} style={styles.headerCard}>
        <Text style={styles.headerText}>Settings & Preferences</Text>
        <Text style={styles.subHeader}>Customize your app experience</Text>
      </LinearGradient>

      {/* Units Section */}
      <Text style={styles.section}>🌡 Temperature Units</Text>
      <View style={styles.row}>
        <Pressable
          style={[styles.chip, units === 'metric' && styles.chipActive]}
          onPress={() => setUnits('metric')}
        >
          <Text style={[styles.chipText, units === 'metric' && styles.chipTextActive]}>
            Celsius (°C)
          </Text>
        </Pressable>
        <Pressable
          style={[styles.chip, units === 'imperial' && styles.chipActive]}
          onPress={() => setUnits('imperial')}
        >
          <Text style={[styles.chipText, units === 'imperial' && styles.chipTextActive]}>
            Fahrenheit (°F)
          </Text>
        </Pressable>
      </View>

      {/* Categories Section */}
      <Text style={styles.section}>📰 News Categories</Text>
      <FlatList
        data={allCategories}
        keyExtractor={(c) => c}
        numColumns={2}
        renderItem={({ item }) => {
          const active = categories.includes(item);
          return (
            <Pressable
              style={[styles.cat, active && styles.catActive]}
              onPress={() => toggleCategory(item)}
            >
              <MaterialIcons
                name="category"
                size={20}
                color={active ? "white" : "#111827"}
                style={{ marginBottom: 6 }}
              />
              <Text style={[styles.catText, active && styles.catTextActive]}>{item}</Text>
            </Pressable>
          );
        }}
        columnWrapperStyle={{ gap: 12 }}
        contentContainerStyle={{ gap: 12 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#e0f2fe' },

  headerCard: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  headerText: { color: 'white', fontSize: 22, fontWeight: '800' },
  subHeader: { color: 'white', fontSize: 14, marginTop: 4, opacity: 0.9 },

  section: { fontSize: 16, fontWeight: '700', marginTop: 12, marginBottom: 8 },

  row: { flexDirection: 'row', gap: 12 },
  chip: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: '#e5e7eb',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  chipActive: { backgroundColor: '#2563eb' },
  chipText: { color: '#111827', fontWeight: '600' },
  chipTextActive: { color: 'white' },

  cat: {
    flex: 1,
    padding: 16,
    borderRadius: 16,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  catActive: { backgroundColor: '#2563eb' },
  catText: { color: '#111827', fontWeight: '600', textTransform: 'capitalize' },
  catTextActive: { color: 'white' },
});
