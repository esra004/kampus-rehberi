import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Linking,
  Platform,
  StyleSheet,
} from "react-native";
import { KAMPUSLER } from "../../data/mockData";

export default function MapScreen() {
  const haritadaAc = (url) => {
    Linking.openURL(url);
  };

  return (
    <View style={styles.container}>
      <View style={styles.haritaAlani}>
        {Platform.OS === "web" ? (
          <iframe
            title="BUÜ Harita"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            src="https://maps.google.com/maps?q=40.2279,28.8765&z=15&t=k&output=embed"
          />
        ) : (
          <TouchableOpacity
            style={styles.mobilHaritaKutusu}
            onPress={() => haritadaAc(KAMPUSLER[0].mapsUrl)}
          >
            <Text style={{ fontSize: 40 }}>🗺️</Text>
            <Text style={styles.mobilHaritaBaslik}>Görükle Merkez Kampüsü</Text>
            <Text style={styles.mobilHaritaAlt}>
              Üstten uydu görüntüsü için dokunun (Google Maps)
            </Text>
          </TouchableOpacity>
        )}
      </View>

      <Text style={styles.listeBaslik}>Kampüsler</Text>
      <FlatList
        data={KAMPUSLER}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.liste}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.kart}
            onPress={() => haritadaAc(item.mapsUrl)}
            activeOpacity={0.8}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.kampusAd}>{item.ad}</Text>
              <Text style={styles.ilce}>{item.ilce}</Text>
              <Text style={styles.aciklama}>{item.aciklama}</Text>
            </View>
            <View style={styles.buton}>
              <Text style={styles.butonYazi}>📍 Google Maps'te Aç</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f1f5f9" },
  haritaAlani: { height: 240, width: "100%", backgroundColor: "#cbd5e1" },
  mobilHaritaKutusu: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#dbeafe",
    padding: 20,
  },
  mobilHaritaBaslik: { fontSize: 18, fontWeight: "800", color: "#0b3d91", marginTop: 8 },
  mobilHaritaAlt: { fontSize: 13, color: "#334155", marginTop: 4 },
  listeBaslik: {
    fontSize: 18,
    fontWeight: "800",
    color: "#0b3d91",
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 8,
  },
  liste: { paddingHorizontal: 16, paddingBottom: 24 },
  kart: {
    backgroundColor: "#ffffff",
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    elevation: 2,
  },
  kampusAd: { fontSize: 15, fontWeight: "700", color: "#0f172a" },
  ilce: { fontSize: 12, fontWeight: "600", color: "#0284c7", marginTop: 2 },
  aciklama: { fontSize: 12, color: "#64748b", marginTop: 2 },
  buton: {
    backgroundColor: "#15803d",
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 10,
  },
  butonYazi: { color: "#ffffff", fontSize: 11, fontWeight: "700" },
});