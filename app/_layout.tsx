import { SettingsProvider } from '@/src/context/SettingsProvider';
import { Ionicons } from '@expo/vector-icons';
import { Stack } from 'expo-router';
import React from 'react';
import { StatusBar, Text, View } from 'react-native';

export default function RootLayout() {
  return (
    <SettingsProvider>
      <StatusBar barStyle="light-content" />
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: '#2563eb', // Deep blue background
          },
          headerTintColor: '#fff', // White text & icons
          headerTitleStyle: {
            fontWeight: '700',
            fontSize: 18,
          },
        }}
      >
        {/* Main screen */}
        <Stack.Screen
          name="index"
          options={{ headerShown: true, title: '🌤 Weather & News' }}
        />

        <Stack.Screen
          name="settings"
          options={{
            headerTitle: () => (
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons name="settings-sharp" size={22} color="white" style={{ marginRight: 6, marginTop: 2 }} />
                <Text style={{ color: 'white', fontSize: 20, fontWeight: '700' }}>
                  Settings
                </Text>
              </View>
            ),
          }}
        />
      </Stack>
    </SettingsProvider>
  );
}
