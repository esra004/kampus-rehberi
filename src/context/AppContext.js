import React, { createContext, useContext, useEffect, useState } from "react";
import { Platform } from "react-native";
import { BASLANGIC_DERS_NOTLARI } from "../data/mockData";

const AppContext = createContext(null);

const USER_STORAGE_KEY = "@kampus_rehberi_kullanici";
const GRADES_STORAGE_KEY = "@kampus_rehberi_notlar";

const depoOku = (anahtar) => {
  try {
    if (Platform.OS === "web" && typeof window !== "undefined") {
      return window.localStorage.getItem(anahtar);
    }
  } catch (e) {}
  return null;
};

const depoYaz = (anahtar, deger) => {
  try {
    if (Platform.OS === "web" && typeof window !== "undefined") {
      window.localStorage.setItem(anahtar, deger);
    }
  } catch (e) {}
};

const depoSil = (anahtar) => {
  try {
    if (Platform.OS === "web" && typeof window !== "undefined") {
      window.localStorage.removeItem(anahtar);
    }
  } catch (e) {}
};

export function AppProvider({ children }) {
  const [kullanici, setKullanici] = useState(null);
  const [dersNotlari, setDersNotlari] = useState(BASLANGIC_DERS_NOTLARI);
  const [yukleniyor, setYukleniyor] = useState(true);

  useEffect(() => {
    try {
      const kayitliKullanici = depoOku(USER_STORAGE_KEY);
      const kayitliNotlar = depoOku(GRADES_STORAGE_KEY);
      if (kayitliKullanici) setKullanici(JSON.parse(kayitliKullanici));
      if (kayitliNotlar) setDersNotlari(JSON.parse(kayitliNotlar));
    } catch (e) {
      console.log("Veri yükleme hatası:", e);
    } finally {
      setYukleniyor(false);
    }
  }, []);

  const girisYap = async (yeniKullanici) => {
    setKullanici(yeniKullanici);
    depoYaz(USER_STORAGE_KEY, JSON.stringify(yeniKullanici));
  };

  const cikisYap = async () => {
    setKullanici(null);
    depoSil(USER_STORAGE_KEY);
  };

  const notGuncelle = async (dersKodu, ogrenciNo, adSoyad, vize, final) => {
    const guncelListe = dersNotlari.map((ders) => {
      if (ders.dersKodu !== dersKodu) return ders;

      const varMi = ders.ogrenciler.some((o) => o.no === ogrenciNo);
      const yeniOgrenciler = varMi
        ? ders.ogrenciler.map((o) =>
            o.no === ogrenciNo
              ? { ...o, adSoyad, vize: Number(vize), final: Number(final) }
              : o
          )
        : [
            ...ders.ogrenciler,
            { no: ogrenciNo, adSoyad, vize: Number(vize), final: Number(final) },
          ];

      return { ...ders, ogrenciler: yeniOgrenciler };
    });

    setDersNotlari(guncelListe);
    depoYaz(GRADES_STORAGE_KEY, JSON.stringify(guncelListe));
  };

  return (
    <AppContext.Provider
      value={{ kullanici, dersNotlari, yukleniyor, girisYap, cikisYap, notGuncelle }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}