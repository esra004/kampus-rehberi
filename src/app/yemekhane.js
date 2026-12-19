import React, { useState } from "react";
import { View, Text, TouchableOpacity, FlatList, ScrollView, StyleSheet } from "react-native";
import { GUNLUK_MENU, HAFTALIK_MENU } from "../data/mockData";

export default function YemekhaneScreen() {
  const [sekme, setSekme] = useState("gunluk");

  return (
    <View style={styles.container}>
      {/* Günlük / Haftalık geçiş butonları */}
      <View style={styles.tabRow}>
        <TouchableOpacity
          style={[styles.tabBtn, sekme === "gunluk" && styles.tabBtnAktif]}
          onPress={() => setSekme("gunluk")}
        >
          <Text style={[styles.tabYazi, sekme === "gunluk" && styles.tabYaziAktif]}>
            Günlük Menü
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabBtn, sekme === "haftalik" && styles.tabBtnAktif]}
          onPress={() => setSekme("haftalik")}
        >
          <Text style={[styles.tabYazi, sekme === "haftalik" && styles.tabYaziAktif]}>
            Haftalık Menü
          </Text>
        </TouchableOpacity>
      </View>

      {sekme === "gunluk" ? (
        <ScrollView contentContainerStyle={styles.listeAlani}>
          <Text style={styles.tarih}>{GUNLUK_MENU.tarih}</Text>

          <View style={styles.kart}>
            <Text style={styles.ogunBaslik}>Öğle Yemeği</Text>
            {GUNLUK_MENU.ogle.map((yemek, i) => (
              <View key={i} style={styles.satir}>
                <Text style={styles.yemekAd}>{yemek.ad}</Text>
                <Text style={styles.kalori}>{yemek.kalori}</Text>
              </View>
            ))}
          </View>

          <View style={styles.kart}>
            <Text style={styles.ogunBaslik}>Akşam Yemeği</Text>
            {GUNLUK_MENU.aksam.map((yemek, i) => (
              <View key={i} style={styles.satir}>
                <Text style={styles.yemekAd}>{yemek.ad}</Text>
                <Text style={styles.kalori}>{yemek.kalori}</Text>
              </View>
            ))}
          </View>
        </ScrollView>
      ) : (
        <FlatList
          data={HAFTALIK_MENU}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listeAlani}
          renderItem={({ item }) => (
            <View style={styles.kart}>
              <Text style={styles.gunBaslik}>{item.gun}</Text>
              <Text style={styles.etiket}>Öğle:</Text>
              <Text style={styles.menuMetni}>{item.ogle}</Text>
              <Text style={[styles.etiket, { marginTop: 8 }]}>Akşam:</Text>
              <Text style={styles.menuMetni}>{item.aksam}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f1f5f9" },
  tabRow: {
    flexDirection: "row",
    margin: 16,
    backgroundColor: "#e2e8f0",
    borderRadius: 12,
    padding: 4,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  tabBtnAktif: { backgroundColor: "#0b3d91" },
  tabYazi: { fontWeight: "700", color: "#334155" },
  tabYaziAktif: { color: "#ffffff" },
  listeAlani: { paddingHorizontal: 16, paddingBottom: 30 },
  tarih: { fontSize: 14, fontWeight: "600", color: "#64748b", marginBottom: 12 },
  kart: {
    backgroundColor: "#ffffff",
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    elevation: 2,
  },
  ogunBaslik: { fontSize: 17, fontWeight: "700", color: "#ea580c", marginBottom: 10 },
  gunBaslik: { fontSize: 17, fontWeight: "700", color: "#0b3d91", marginBottom: 8 },
  satir: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
  },
  yemekAd: { fontSize: 15, color: "#0f172a" },
  kalori: { fontSize: 13, color: "#64748b", fontWeight: "600" },
  etiket: { fontSize: 13, fontWeight: "700", color: "#334155" },
  menuMetni: { fontSize: 14, color: "#475569", marginTop: 2 },
});