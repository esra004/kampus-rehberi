import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  StyleSheet,
} from "react-native";
import { useApp } from "../../context/AppContext";
import {
  DERS_PROGRAMI,
  ortalamaHesapla,
  harfNotuBul,
} from "../../data/mockData";
import GradeBadge from "../../components/GradeBadge";

export default function LoginScreen() {
  const { kullanici, dersNotlari, girisYap, cikisYap, notGuncelle } = useApp();

  const [seciliTip, setSeciliTip] = useState(null);
  const [no, setNo] = useState("");
  const [ad, setAd] = useState("");
  const [soyad, setSoyad] = useState("");
  const [bolum, setBolum] = useState("");

  const [seciliDersKodu, setSeciliDersKodu] = useState(dersNotlari[0].dersKodu);
  const [ogrNo, setOgrNo] = useState("");
  const [ogrAdSoyad, setOgrAdSoyad] = useState("");
  const [vize, setVize] = useState("");
  const [final, setFinal] = useState("");

  const handleGiris = () => {
    if (!no.trim() || !ad.trim() || !soyad.trim()) {
      Alert.alert("Eksik Bilgi", "Lütfen numara, ad ve soyad alanlarını doldurun.");
      return;
    }
    if (seciliTip === "ogrenci" && !bolum.trim()) {
      Alert.alert("Eksik Bilgi", "Lütfen bölüm bilginizi girin.");
      return;
    }
    girisYap({
      tip: seciliTip,
      no: no.trim(),
      ad: ad.trim(),
      soyad: soyad.trim(),
      bolum: seciliTip === "ogrenci" ? bolum.trim() : "",
    });
  };

  const handleCikis = () => {
    cikisYap();
    setSeciliTip(null);
    setNo("");
    setAd("");
    setSoyad("");
    setBolum("");
  };

  const handleNotKaydet = async () => {
    const v = Number(vize);
    const f = Number(final);
    if (!ogrNo.trim() || !ogrAdSoyad.trim() || isNaN(v) || isNaN(f) || v < 0 || v > 100 || f < 0 || f > 100) {
      Alert.alert("Geçersiz Bilgi", "Öğrenci bilgilerini ve 0-100 arası notları girin.");
      return;
    }
    await notGuncelle(seciliDersKodu, ogrNo.trim(), ogrAdSoyad.trim(), v, f);
    Alert.alert("Kaydedildi", "Öğrenci notu güncellendi ve hafızaya kaydedildi.");
    setOgrNo("");
    setOgrAdSoyad("");
    setVize("");
    setFinal("");
  };

  if (kullanici && kullanici.tip === "ogrenci") {
    const ogrenciDersleri = dersNotlari.map((ders) => {
      const kayit =
        ders.ogrenciler.find((o) => o.no === kullanici.no) ||
        ders.ogrenciler[0];
      const ort = ortalamaHesapla(kayit.vize, kayit.final);
      const harf = harfNotuBul(ort);
      return {
        dersKodu: ders.dersKodu,
        dersAdi: ders.dersAdi,
        vize: kayit.vize,
        final: kayit.final,
        ort,
        ...harf,
      };
    });

    const gno = (
      ogrenciDersleri.reduce((toplam, d) => toplam + d.katsayi, 0) /
      ogrenciDersleri.length
    ).toFixed(2);

    return (
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <View style={styles.profilKart}>
          <Text style={styles.profilAd}>
            {kullanici.ad} {kullanici.soyad}
          </Text>
          <Text style={styles.profilDetay}>
            No: {kullanici.no} • {kullanici.bolum}
          </Text>
          <View style={styles.ortalamaKutusu}>
            <Text style={styles.ortalamaEtiket}>Genel Not Ortalaması</Text>
            <Text style={styles.ortalamaDeger}>{gno} / 4.00</Text>
          </View>
          <TouchableOpacity style={styles.cikisBtn} onPress={handleCikis}>
            <Text style={styles.cikisYazi}>Çıkış Yap</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.bolumBaslik}>Sınav Sonuçları</Text>
        {ogrenciDersleri.map((d) => (
          <View key={d.dersKodu} style={styles.veriKart}>
            <View style={{ flex: 1 }}>
              <Text style={styles.dersAdi}>{d.dersAdi}</Text>
              <Text style={styles.altBilgi}>
                Vize: {d.vize} • Final: {d.final} • Ort: {d.ort}
              </Text>
            </View>
            <GradeBadge harf={d.harf} renk={d.renk} />
          </View>
        ))}

        <Text style={styles.bolumBaslik}>Ders Programı</Text>
        {DERS_PROGRAMI.map((p) => (
          <View key={p.id} style={styles.veriKart}>
            <View>
              <Text style={styles.dersAdi}>{p.ders}</Text>
              <Text style={styles.altBilgi}>
                {p.gun} • {p.saat} • {p.salon}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>
    );
  }

  if (kullanici && kullanici.tip === "ogretmen") {
    const aktifDers = dersNotlari.find((d) => d.dersKodu === seciliDersKodu);

    return (
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <View style={[styles.profilKart, { backgroundColor: "#0f766e" }]}>
          <Text style={styles.profilAd}>
            Öğr. {kullanici.ad} {kullanici.soyad}
          </Text>
          <Text style={styles.profilDetay}>Sicil No: {kullanici.no}</Text>
          <TouchableOpacity style={styles.cikisBtn} onPress={handleCikis}>
            <Text style={styles.cikisYazi}>Çıkış Yap</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.bolumBaslik}>Verdiğiniz Dersler</Text>
        <View style={styles.dersSecimRow}>
          {dersNotlari.map((ders) => {
            const aktif = ders.dersKodu === seciliDersKodu;
            return (
              <TouchableOpacity
                key={ders.dersKodu}
                style={[styles.dersChip, aktif && styles.dersChipAktif]}
                onPress={() => setSeciliDersKodu(ders.dersKodu)}
              >
                <Text style={[styles.dersChipYazi, aktif && { color: "#fff" }]}>
                  {ders.dersKodu} - {ders.dersAdi}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.bolumBaslik}>{aktifDers?.dersAdi} - Öğrenciler</Text>
        {aktifDers?.ogrenciler.map((o) => {
          const ort = ortalamaHesapla(o.vize, o.final);
          const harf = harfNotuBul(ort);
          return (
            <TouchableOpacity
              key={o.no}
              style={styles.veriKart}
              onPress={() => {
                setOgrNo(o.no);
                setOgrAdSoyad(o.adSoyad);
                setVize(String(o.vize));
                setFinal(String(o.final));
              }}
            >
              <View style={{ flex: 1 }}>
                <Text style={styles.dersAdi}>
                  {o.adSoyad} ({o.no})
                </Text>
                <Text style={styles.altBilgi}>
                  Vize: {o.vize} • Final: {o.final} • Ort: {ort}
                </Text>
              </View>
              <GradeBadge harf={harf.harf} renk={harf.renk} />
            </TouchableOpacity>
          );
        })}

        <View style={styles.formKart}>
          <Text style={styles.formBaslik}>Not Gir / Güncelle</Text>
          <Text style={styles.ipucu}>
            Düzenlemek için yukarıdaki bir öğrenciye dokunabilir veya yeni öğrenci girebilirsin.
          </Text>
          <TextInput
            style={styles.input}
            placeholder="Öğrenci No (ör: 2023001)"
            value={ogrNo}
            onChangeText={setOgrNo}
          />
          <TextInput
            style={styles.input}
            placeholder="Öğrenci Ad Soyad"
            value={ogrAdSoyad}
            onChangeText={setOgrAdSoyad}
          />
          <View style={{ flexDirection: "row", gap: 10 }}>
            <TextInput
              style={[styles.input, { flex: 1 }]}
              placeholder="Vize (0-100)"
              keyboardType="numeric"
              value={vize}
              onChangeText={setVize}
            />
            <TextInput
              style={[styles.input, { flex: 1 }]}
              placeholder="Final (0-100)"
              keyboardType="numeric"
              value={final}
              onChangeText={setFinal}
            />
          </View>
          <TouchableOpacity style={styles.girisBtn} onPress={handleNotKaydet}>
            <Text style={styles.girisBtnYazi}>Notu Kaydet</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  if (!seciliTip) {
    return (
      <View style={styles.secimContainer}>
        <Text style={styles.secimBaslik}>Giriş Türünü Seçin</Text>

        <TouchableOpacity
          style={styles.secimKart}
          onPress={() => setSeciliTip("ogrenci")}
        >
          <Text style={{ fontSize: 38 }}>🎓</Text>
          <Text style={styles.secimKartBaslik}>Öğrenci Girişi</Text>
          <Text style={styles.secimKartAlt}>
            Not ortalaması, sınav sonuçları ve ders programı
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secimKart}
          onPress={() => setSeciliTip("ogretmen")}
        >
          <Text style={{ fontSize: 38 }}>👨‍🏫</Text>
          <Text style={styles.secimKartBaslik}>Öğretmen Girişi</Text>
          <Text style={styles.secimKartAlt}>
            Ders listesi ve öğrenci not giriş ekranı
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <TouchableOpacity onPress={() => setSeciliTip(null)} style={styles.geriBtn}>
        <Text style={styles.geriYazi}>← Geri Dön</Text>
      </TouchableOpacity>

      <View style={styles.formKart}>
        <Text style={styles.formBaslik}>
          {seciliTip === "ogrenci" ? "Öğrenci Girişi" : "Öğretmen Girişi"}
        </Text>

        <TextInput
          style={styles.input}
          placeholder={seciliTip === "ogrenci" ? "Öğrenci Numarası (ör: 2023001)" : "Öğretmen Numarası"}
          value={no}
          onChangeText={setNo}
        />
        <TextInput
          style={styles.input}
          placeholder="Ad"
          value={ad}
          onChangeText={setAd}
        />
        <TextInput
          style={styles.input}
          placeholder="Soyad"
          value={soyad}
          onChangeText={setSoyad}
        />
        {seciliTip === "ogrenci" && (
          <TextInput
            style={styles.input}
            placeholder="Bölüm (ör: Bilgisayar Programcılığı)"
            value={bolum}
            onChangeText={setBolum}
          />
        )}

        <TouchableOpacity style={styles.girisBtn} onPress={handleGiris}>
          <Text style={styles.girisBtnYazi}>Giriş Yap</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f1f5f9" },
  content: { padding: 16, paddingBottom: 40 },
  secimContainer: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f1f5f9",
  },
  secimBaslik: {
    fontSize: 22,
    fontWeight: "800",
    color: "#0f172a",
    textAlign: "center",
    marginBottom: 24,
  },
  secimKart: {
    backgroundColor: "#ffffff",
    borderRadius: 18,
    padding: 24,
    alignItems: "center",
    marginBottom: 16,
    elevation: 3,
  },
  secimKartBaslik: { fontSize: 18, fontWeight: "700", color: "#0f172a", marginTop: 10 },
  secimKartAlt: { fontSize: 13, color: "#64748b", marginTop: 4, textAlign: "center" },
  geriBtn: { marginBottom: 14 },
  geriYazi: { color: "#0b3d91", fontWeight: "700", fontSize: 15 },
  formKart: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 18,
    marginTop: 10,
    elevation: 2,
  },
  formBaslik: { fontSize: 18, fontWeight: "800", color: "#0f172a", marginBottom: 12 },
  ipucu: { fontSize: 12, color: "#64748b", marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
    marginBottom: 12,
    backgroundColor: "#f8fafc",
  },
  girisBtn: {
    backgroundColor: "#0b3d91",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 4,
  },
  girisBtnYazi: { color: "#ffffff", fontWeight: "700", fontSize: 16 },
  profilKart: {
    backgroundColor: "#0b3d91",
    borderRadius: 18,
    padding: 20,
    marginBottom: 18,
  },
  profilAd: { fontSize: 22, fontWeight: "800", color: "#ffffff" },
  profilDetay: { fontSize: 14, color: "#dbeafe", marginTop: 4 },
  ortalamaKutusu: {
    backgroundColor: "rgba(255,255,255,0.16)",
    borderRadius: 12,
    padding: 12,
    marginTop: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  ortalamaEtiket: { color: "#e2e8f0", fontSize: 14, fontWeight: "600" },
  ortalamaDeger: { color: "#ffffff", fontSize: 20, fontWeight: "800" },
  cikisBtn: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(255,255,255,0.22)",
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 8,
    marginTop: 14,
  },
  cikisYazi: { color: "#ffffff", fontWeight: "700", fontSize: 13 },
  bolumBaslik: {
    fontSize: 17,
    fontWeight: "800",
    color: "#1e293b",
    marginBottom: 10,
    marginTop: 8,
  },
  veriKart: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    elevation: 2,
  },
  dersAdi: { fontSize: 15, fontWeight: "700", color: "#0f172a" },
  altBilgi: { fontSize: 13, color: "#64748b", marginTop: 3 },
  dersSecimRow: { gap: 8, marginBottom: 12 },
  dersChip: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#cbd5e1",
    padding: 12,
    borderRadius: 10,
  },
  dersChipAktif: { backgroundColor: "#0f766e", borderColor: "#0f766e" },
  dersChipYazi: { fontWeight: "700", color: "#0f172a", fontSize: 13 },
});