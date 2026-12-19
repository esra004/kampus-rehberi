import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

const IKONLAR = {
  restaurant: "🍽️",
  school: "🎓",
  calendar: "📅",
  megaphone: "📢",
};

export default function MenuCard({ baslik, altBaslik, ikon, renk, onPress }) {
  return (
    <TouchableOpacity style={styles.kart} onPress={onPress} activeOpacity={0.8}>
      <View style={[styles.ikonKutusu, { backgroundColor: renk + "18" }]}>
        <Text style={{ fontSize: 24 }}>{IKONLAR[ikon] || "📌"}</Text>
      </View>
      <View style={styles.metinAlani}>
        <Text style={styles.baslik}>{baslik}</Text>
        <Text style={styles.altBaslik}>{altBaslik}</Text>
      </View>
      <Text style={styles.ok}>›</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  kart: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 16,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  ikonKutusu: {
    width: 54,
    height: 54,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  metinAlani: { flex: 1 },
  baslik: { fontSize: 16, fontWeight: "700", color: "#0f172a", marginBottom: 3 },
  altBaslik: { fontSize: 13, color: "#64748b" },
  ok: { fontSize: 26, color: "#94a3b8", paddingHorizontal: 4 },
});