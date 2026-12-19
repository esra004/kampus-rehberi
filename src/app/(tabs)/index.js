import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import MenuCard from "../../components/MenuCard";
import { DUYURULAR } from "../../data/mockData";

export default function HomeScreen() {
  const router = useRouter();

  const ogrenciSayi = DUYURULAR.filter((d) => d.tip === "ogrenci").length;
  const etkinlikSayi = DUYURULAR.filter((d) => d.tip === "etkinlik").length;
  const genelSayi = DUYURULAR.filter((d) => d.tip === "genel").length;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Üst karşılama alanı */}
      <View style={styles.banner}>
        <Text style={styles.uniAdi}>BURSA ULUDAĞ ÜNİVERSİTESİ</Text>
        <Text style={styles.baslik}>Kampüs Rehberi</Text>
        <Text style={styles.aciklama}>
          Günlük yemek menüsü, duyurular, etkinlikler ve kampüs bilgilerine hızlıca ulaş.
        </Text>
      </View>

      <Text style={styles.bolumBaslik}>Hızlı Erişim</Text>

      <MenuCard
        baslik="Yemekhane Menüsü"
        altBaslik="Günlük ve haftalık öğle / akşam yemekleri"
        ikon="restaurant"
        renk="#ea580c"
        onPress={() => router.push("/yemekhane")}
      />

      <MenuCard
        baslik="Öğrenci Duyuruları"
        altBaslik={`${ogrenciSayi} güncel öğrenci duyurusu`}
        ikon="school"
        renk="#0284c7"
        onPress={() => router.push({ pathname: "/duyurular", params: { tip: "ogrenci" } })}
      />

      <MenuCard
        baslik="Etkinlikler"
        altBaslik={`${etkinlikSayi} yaklaşan kampüs etkinliği`}
        ikon="calendar"
        renk="#7c3aed"
        onPress={() => router.push({ pathname: "/duyurular", params: { tip: "etkinlik" } })}
      />

      <MenuCard
        baslik="Genel Duyurular"
        altBaslik={`${genelSayi} kampüs ve ulaşım duyurusu`}
        ikon="megaphone"
        renk="#0f766e"
        onPress={() => router.push({ pathname: "/duyurular", params: { tip: "genel" } })}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f1f5f9" },
  content: { padding: 16, paddingBottom: 32 },
  banner: {
    backgroundColor: "#0b3d91",
    borderRadius: 20,
    padding: 22,
    marginBottom: 20,
  },
  uniAdi: {
    color: "#bfdbfe",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1,
    marginBottom: 4,
  },
  baslik: {
    color: "#ffffff",
    fontSize: 26,
    fontWeight: "800",
    marginBottom: 8,
  },
  aciklama: {
    color: "#e2e8f0",
    fontSize: 14,
    lineHeight: 20,
  },
  bolumBaslik: {
    fontSize: 17,
    fontWeight: "700",
    color: "#1e293b",
    marginBottom: 12,
  },
});