import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Linking, Pressable, StyleSheet, Text, View } from "react-native";
import type { Article } from "../types";

export default function ArticleCard({ a }: { a: Article }) {
  return (
    <Pressable onPress={() => Linking.openURL(a.url)} style={{ marginBottom: 16 }}>
      <LinearGradient
        colors={["#3b82f6", "#1e40af"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        <View>
          <Text style={styles.title}>{a.title}</Text>
          {a.description ? <Text style={styles.desc}>{a.description}</Text> : null}
          <Text style={styles.meta}>
            {a.source} • {new Date(a.publishedAt).toLocaleString()}
          </Text>
        </View>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  title: { fontWeight: "700", fontSize: 16, color: "white" },
  desc: { marginTop: 6, color: "#e0f2fe", fontSize: 14 }, // light blue
  meta: { marginTop: 8, color: "#bfdbfe", fontSize: 12 }, // even lighter blue
});
