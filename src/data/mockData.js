// Günlük yemek menüsü (Örnek)
export const GUNLUK_MENU = {
  tarih: "Bugün - Öğle / Akşam",
  ogle: [
    { ad: "Mercimek Çorbası", kalori: "140 kcal" },
    { ad: "Orman Kebabı", kalori: "380 kcal" },
    { ad: "Pirinç Pilavı", kalori: "260 kcal" },
    { ad: "Cacık", kalori: "95 kcal" },
  ],
  aksam: [
    { ad: "Ezogelin Çorbası", kalori: "155 kcal" },
    { ad: "Tavuk Şinitzel", kalori: "410 kcal" },
    { ad: "Fırın Makarna", kalori: "310 kcal" },
    { ad: "Mevsim Salata", kalori: "60 kcal" },
  ],
};

// Haftalık yemek menüsü
export const HAFTALIK_MENU = [
  {
    id: "1",
    gun: "Pazartesi",
    ogle: "Domates Çorbası • Etli Nohut • Bulgur Pilavı • Ayran",
    aksam: "Yayla Çorbası • İzmir Köfte • Makarna • Meyve",
  },
  {
    id: "2",
    gun: "Salı",
    ogle: "Mercimek Çorbası • Tavuk Sote • Pirinç Pilavı • Cacık",
    aksam: "Tarhana Çorbası • Kıymalı Ispanak • Börek • Yoğurt",
  },
  {
    id: "3",
    gun: "Çarşamba",
    ogle: "Sebze Çorbası • Kuru Fasulye • Şehriyeli Pilav • Turşu",
    aksam: "Tavuk Suyu Çorba • Fırın Tavuk • Patates Püresi • Salata",
  },
  {
    id: "4",
    gun: "Perşembe",
    ogle: "Ezogelin Çorbası • Tas Kebabı • Pirinç Pilavı • Komposto",
    aksam: "Mercimek Çorbası • Karnıyarık • Bulgur Pilavı • Ayran",
  },
  {
    id: "5",
    gun: "Cuma",
    ogle: "Yayla Çorbası • Izgara Köfte • Soslu Makarna • Sütlaç",
    aksam: "Domates Çorbası • Balık Pane • Roka Salata • Helva",
  },
];

// Duyurular ve Etkinlikler
export const DUYURULAR = [
  {
    id: "o1",
    tip: "ogrenci",
    baslik: "Bahar Yarıyılı Ders Kayıt Yenileme Tarihleri",
    tarih: "14 Mayıs 2026",
    icerik: "Öğrenci bilgi sistemi (OBS) üzerinden ders ekle-sil işlemleri 18-22 Mayıs tarihleri arasında yapılacaktır.",
  },
  {
    id: "o2",
    tip: "ogrenci",
    baslik: "Kütüphane Final Dönemi 7/24 Çalışma Düzeni",
    tarih: "12 Mayıs 2026",
    icerik: "Prof. Dr. Fuat Sezgin Merkez Kütüphanesi sınav haftası boyunca kesintisiz hizmet verecektir.",
  },
  {
    id: "o3",
    tip: "ogrenci",
    baslik: "Staj Defteri Teslim Takvimi Güncellendi",
    tarih: "09 Mayıs 2026",
    icerik: "Yaz dönemi zorunlu staj yapacak öğrencilerin başvurularını bölüm sekreterliğine teslim etmesi gerekmektedir.",
  },
  {
    id: "e1",
    tip: "etkinlik",
    baslik: "Uludağ Teknoloji ve Yapay Zeka Zirvesi",
    tarih: "20 Mayıs 2026 • 13:30",
    icerik: "Prof. Dr. Mete Cengiz Kültür Merkezi'nde sektör profesyonelleriyle söyleşi ve atölyeler düzenlenecektir.",
  },
  {
    id: "e2",
    tip: "etkinlik",
    baslik: "Bahar Şenliği ve Açık Hava Konseri",
    tarih: "24 Mayıs 2026 • 18:00",
    icerik: "Görükle Kampüsü şenlik alanında öğrenci toplulukları stantları ve konserler yer alacaktır.",
  },
  {
    id: "e3",
    tip: "etkinlik",
    baslik: "Kariyer Günleri & Özgeçmiş İnceleme Atölyesi",
    tarih: "28 Mayıs 2026 • 10:00",
    icerik: "İnsan kaynakları uzmanlarıyla birebir mülakat simülasyonu ve CV değerlendirmesi yapılacaktır.",
  },
  {
    id: "g1",
    tip: "genel",
    baslik: "Kampüs İçi Ring Sefer Saatleri Güncellemesi",
    tarih: "15 Mayıs 2026",
    icerik: "Sınav dönemi nedeniyle Görükle Kampüsü ring otobüsleri 07:30 - 22:00 arasında 10 dakikada bir kalkacaktır.",
  },
  {
    id: "g2",
    tip: "genel",
    baslik: "Yemekhane Kart Dolum Noktaları Hakkında",
    tarih: "11 Mayıs 2026",
    icerik: "Bakiye yükleme işlemleri online portal ve yemekhane girişindeki kiosklardan yapılabilmektedir.",
  },
];

// Bursa Uludağ Üniversitesi Yerleşkeleri
export const KAMPUSLER = [
  {
    id: "gorukle",
    ad: "Görükle Merkez Kampüsü",
    ilce: "Nilüfer / Bursa",
    aciklama: "Rektörlük, Mühendislik, Fen-Edebiyat, Tıp ve İİBF",
    latitude: 40.2279,
    longitude: 28.8765,
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Bursa+Uludag+Universitesi+Gorukle+Kampusu",
  },
  {
    id: "inegol",
    ad: "İnegöl Kampüsü",
    ilce: "İnegöl / Bursa",
    aciklama: "İşletme Fakültesi ve İnegöl Meslek Yüksekokulu",
    latitude: 40.0781,
    longitude: 29.5133,
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Bursa+Uludag+Universitesi+Inegol+Yerleskesi",
  },
  {
    id: "gemlik",
    ad: "Gemlik Asım Kocabıyık Kampüsü",
    ilce: "Gemlik / Bursa",
    aciklama: "Hukuk Fakültesi ve Gemlik Asım Kocabıyık MYO",
    latitude: 40.4275,
    longitude: 29.1566,
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Bursa+Uludag+Universitesi+Gemlik+Asim+Kocabiyik+Yerleskesi",
  },
  {
    id: "orhangazi",
    ad: "Orhangazi Yeniköy Asil Çelik MYO",
    ilce: "Orhangazi / Bursa",
    aciklama: "Yeniköy Altı Çalılık Mevki Yerleşkesi",
    latitude: 40.4912,
    longitude: 29.3102,
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Orhangazi+Yenikoy+Asil+Celik+Meslek+Yuksekokulu",
  },
  {
    id: "mkp",
    ad: "Mustafakemalpaşa Kampüsü",
    ilce: "Mustafakemalpaşa / Bursa",
    aciklama: "Mustafakemalpaşa Meslek Yüksekokulu",
    latitude: 40.0365,
    longitude: 28.4119,
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Uludag+Universitesi+Mustafakemalpasa+MYO",
  },
  {
    id: "karacabey",
    ad: "Karacabey Kampüsü",
    ilce: "Karacabey / Bursa",
    aciklama: "Karacabey Meslek Yüksekokulu",
    latitude: 40.2145,
    longitude: 28.3562,
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Uludag+Universitesi+Karacabey+MYO",
  },
];

// Öğrenci Ders Programı
export const DERS_PROGRAMI = [
  { id: "p1", gun: "Pazartesi", saat: "09:30 - 12:15", ders: "Web Tabanlı Programlama", salon: "Lab-2" },
  { id: "p2", gun: "Salı", saat: "10:30 - 12:15", ders: "Veritabanı Yönetim Sistemleri", salon: "A-204" },
  { id: "p3", gun: "Çarşamba", saat: "13:30 - 16:15", ders: "Mobil Uygulama Geliştirme", salon: "Lab-1" },
  { id: "p4", gun: "Perşembe", saat: "09:30 - 11:15", ders: "Bilgisayar Ağları", salon: "B-108" },
  { id: "p5", gun: "Cuma", saat: "14:00 - 15:45", ders: "Yazılım Mühendisliği", salon: "Amfi-1" },
];

// Öğretmenin verdiği dersler ve öğrenci listesi (Başlangıç verisi)
export const BASLANGIC_DERS_NOTLARI = [
  {
    dersKodu: "BİL301",
    dersAdi: "Web Tabanlı Programlama",
    ogrenciler: [
      { no: "2023001", adSoyad: "Ahmet Yılmaz", vize: 82, final: 90 },
      { no: "2023002", adSoyad: "Zeynep Demir", vize: 75, final: 84 },
      { no: "2023003", adSoyad: "Mehmet Kaya", vize: 60, final: 72 },
    ],
  },
  {
    dersKodu: "BİL304",
    dersAdi: "Veritabanı Yönetim Sistemleri",
    ogrenciler: [
      { no: "2023001", adSoyad: "Ahmet Yılmaz", vize: 78, final: 85 },
      { no: "2023002", adSoyad: "Zeynep Demir", vize: 88, final: 92 },
    ],
  },
  {
    dersKodu: "BİL308",
    dersAdi: "Mobil Uygulama Geliştirme",
    ogrenciler: [
      { no: "2023001", adSoyad: "Ahmet Yılmaz", vize: 90, final: 94 },
      { no: "2023003", adSoyad: "Mehmet Kaya", vize: 70, final: 80 },
    ],
  },
  {
    dersKodu: "BİL312",
    dersAdi: "Bilgisayar Ağları",
    ogrenciler: [
      { no: "2023001", adSoyad: "Ahmet Yılmaz", vize: 68, final: 76 },
      { no: "2023002", adSoyad: "Zeynep Demir", vize: 80, final: 82 },
    ],
  },
];

// Ortalama ve Harf Notu hesaplama yardımcı fonksiyonları
export function ortalamaHesapla(vize, final) {
  return Math.round(Number(vize) * 0.4 + Number(final) * 0.6);
}

export function harfNotuBul(ort) {
  if (ort >= 90) return { harf: "AA", katsayi: 4.0, renk: "#15803d" };
  if (ort >= 85) return { harf: "BA", katsayi: 3.5, renk: "#16a34a" };
  if (ort >= 80) return { harf: "BB", katsayi: 3.0, renk: "#0284c7" };
  if (ort >= 70) return { harf: "CB", katsayi: 2.5, renk: "#2563eb" };
  if (ort >= 60) return { harf: "CC", katsayi: 2.0, renk: "#ca8a04" };
  if (ort >= 50) return { harf: "DC", katsayi: 1.5, renk: "#ea580c" };
  return { harf: "FF", katsayi: 0.0, renk: "#dc2626" };
}