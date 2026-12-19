import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { DUYURULAR } from "../data/mockData";

const BASLIKLAR = {
  ogrenci: "Öğrenci Duyuruları",
  etkinlik: "Kampüs Etkinlikleri",
  genel: "Genel Duyurular",
};

export default function DuyurularScreen() {
  const { tip } = useLocalSearchParams();
  const filtrelenmis = DUYURULAR.filter((item) => item.tip === tip);

  return (
    <View style={styles.container}>
      <Text style={styles.ustBaslik}>{BASLIKLAR[tip] || "Duyurular"}</Text>
      <FlatList
        data={filtrelenmis}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 24 }}
        renderItem={({ item }) => (
          <View style={styles.kart}>
            <Text style={styles.tarih}>{item.tarih}</Text>
            <Text style={styles.baslik}>{item.baslik}</Text>
            <Text style={styles.icerik}>{item.icerik}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f1f5f9", padding: 16 },
  ustBaslik: { fontSize: 20, fontWeight: "800", color: "#0b3d91", marginBottom: 14 },
  kart: {
    backgroundColor: "#ffffff",
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
  },
  tarih: { fontSize: 12, fontWeight: "700", color: "#0284c7", marginBottom: 4 },
  baslik: { fontSize: 16, fontWeight: "700", color: "#0f172a", marginBottom: 6 },
  icerik: { fontSize: 14, color: "#475569", lineHeight: 20 },
});