import {
  Category,
  Listing,
  SearchResult,
  MatchResult,
  Message,
  Chat,
  NotificationItem,
  Kpi,
  MaterialTop,
  MyListing,
} from "./types";

export const categories: Category[] = [
  { id: "c1", name: "Plastik", icon: "refresh-circle" },
  { id: "c2", name: "Logam", icon: "hammer" },
  { id: "c3", name: "Kertas", icon: "document-text" },
  { id: "c4", name: "B3", icon: "warning" },
  { id: "c5", name: "Elektronik", icon: "hardware-chip" },
];

const IMG = {
  pet: "https://images.unsplash.com/photo-1616118271035-c616fbfcfbf1?auto=format&fit=crop&w=400&q=70",
  cardboard: "https://images.unsplash.com/photo-1654372066379-d8a1c70f7363?auto=format&fit=crop&w=400&q=70",
  wood: "https://images.unsplash.com/photo-1759373348054-5d78b2668740?auto=format&fit=crop&w=400&q=70",
  scrap: "https://images.unsplash.com/photo-1715065589920-6f3ba3f071c6?auto=format&fit=crop&w=400&q=70",
  bottle: "https://images.unsplash.com/photo-1777732786112-6712e8cd5fbf?auto=format&fit=crop&w=400&q=70",
};

export const listings: Listing[] = [
  {
    id: "l1",
    title: "Balingan PET Cacah Bersih",
    company: "PT. Mitra Recyclindo",
    category: "Plastik",
    pricePerKg: 4800,
    image: IMG.pet,
    rating: 4.8,
    reviewCount: 124,
    distanceKm: 3.2,
    co2Kg: 12.4,
  },
  {
    id: "l2",
    title: "Kertas Kardus Bekas",
    company: "CV. Pulpindo Paper",
    category: "Kertas",
    pricePerKg: 1900,
    image: IMG.cardboard,
    rating: 4.9,
    reviewCount: 87,
    distanceKm: 5.8,
    co2Kg: 8.1,
  },
  {
    id: "l3",
    title: "Scrap Besi Borongan",
    company: "UD. Logam Jaya",
    category: "Logam",
    pricePerKg: 6200,
    image: IMG.scrap,
    rating: 4.7,
    reviewCount: 210,
    distanceKm: 1.5,
    co2Kg: 18.9,
  },
  {
    id: "l4",
    title: "Kaca & Botol Campur",
    company: "PT. Kaca Nusantara",
    category: "B3",
    pricePerKg: 850,
    image: IMG.bottle,
    rating: 4.6,
    reviewCount: 56,
    distanceKm: 8.4,
    co2Kg: 5.2,
  },
  {
    id: "l5",
    title: "Serbuk Kayu Halus",
    company: "PT. Kayu Bahari",
    category: "Kertas",
    pricePerKg: 3500,
    image: IMG.wood,
    rating: 4.8,
    reviewCount: 44,
    distanceKm: 6.1,
    co2Kg: 9.7,
  },
];

export const discoverListings: Listing[] = [listings[1], listings[4]];

export const searchResults: SearchResult[] = listings.map((l, i) => ({
  ...l,
  badge: i === 0 ? "−12,4 kg CO₂" : i === 1 ? "−8,1 kg CO₂" : i === 2 ? "−18,9 kg CO₂" : "−5,2 kg CO₂",
}));

export const matches: MatchResult[] = [
  { id: "m1", name: "PT. Lambang Nusantara", percent: 95, type: "Pemulung Logam", city: "Semarang", distanceKm: "3,2 km" },
  { id: "m2", name: "PT. Bunga Nusantara", percent: 88, type: "Pabrik Kertas", city: "Kudus", distanceKm: "5,8 km" },
  { id: "m3", name: "PT. Plastik Raya", percent: 82, type: "Daur Ulang PET", city: "Tangerang", distanceKm: "8,1 km" },
];

export const messagesForChat: Message[] = [
  { id: "msg1", text: "Selamat siang, saya tertarik dengan balingan PET Anda.", time: "10:02", mine: false },
  { id: "msg2", text: "Berapa stok yang tersedia bulan ini?", time: "10:05", mine: true },
  { id: "msg3", text: "Kami punya sekitar 25 ton per bulan, bisa fleksibel.", time: "10:08", mine: false },
  { id: "msg4", text: "Saya tawarkan Rp 4.300 per kg untuk kontrak 3 bulan.", time: "10:12", mine: true, kind: "offer" },
  { id: "msg5", text: "Pengambilan minggu depan di gudang Semarang.", time: "10:15", mine: false, kind: "location" },
];

export const chats: Chat[] = [
  { id: "ch1", name: "PT. Mitra Recyclindo", snippet: "Berapa stok yang tersedia?", time: "10:12", unread: 2, avatar: "MR" },
  { id: "ch2", name: "CV. Pulpindo Paper", snippet: "Oke, deal untuk minggu ini", time: "09:40", unread: 0, avatar: "PP" },
  { id: "ch3", name: "PT. Plastik Raya", snippet: "Kirim penawaran terbaru dong", time: "Kemarin", unread: 1, avatar: "PR" },
  { id: "ch4", name: "AgriOil Indonesia", snippet: "Terima kasih informasinya", time: "Kemarin", unread: 0, avatar: "AI" },
  { id: "ch5", name: "PT. Kayu Bahari", snippet: "Siap, jadwal sudah kami atur", time: "Senin", unread: 0, avatar: "KB" },
];

export const notifications: NotificationItem[] = [
  { id: "n1", group: "Hari Ini", title: "Permintaan baru diterima", body: "PT. Mitra Recyclindo mengajukan transaksi Rp 4.300/kg.", time: "10:02" },
  { id: "n2", group: "Hari Ini", title: "Kecocokan AI baru", body: "2 material Anda cocok dengan pembeli baru.", time: "09:15" },
  { id: "n3", group: "Kemarin", title: "Transaksi selesai", body: "Pembayaran Rp 21.500.000 masuk ke saldo Symbio.", time: "16:40" },
  { id: "n4", group: "Kemarin", title: "Peringkat meningkat", body: "Rating bisnis Anda naik menjadi 4,9.", time: "11:20" },
  { id: "n5", group: "Minggu Ini", title: "Pembayaran terjadwal", body: "Penarikan saldo Rp 2.000.000 berhasil diproses.", time: "Senin" },
];

export const kpis: Kpi[] = [
  { id: "k1", label: "Pendapatan", value: "Rp 128,4 jt", sub: "vs bulan lalu" },
  { id: "k2", label: "Transaksi", value: "42", sub: "+12% bulan ini" },
  { id: "k3", label: "CO₂ dihemat", value: "12,4 t", sub: "≈ 1.240 pohon" },
  { id: "k4", label: "Pembeli baru", value: "8", sub: "minggu ini" },
];

export const materialTop: MaterialTop[] = [
  { id: "mt1", name: "PET Balingan", value: "Rp 18,2 jt", percent: 38 },
  { id: "mt2", name: "Kardus Grade A", value: "Rp 9,4 jt", percent: 26 },
  { id: "mt3", name: "Scrap Besi", value: "Rp 7,8 jt", percent: 21 },
  { id: "mt4", name: "Kaca & Botol", value: "Rp 3,1 jt", percent: 15 },
];

export const myListings: MyListing[] = [
  { id: "ml1", title: "Balingan PET Cacah", price: "Rp 4.800/kg", views: "2.4k dilihat", image: IMG.pet },
  { id: "ml2", title: "Scrap Besi Borongan", price: "Rp 6.200/kg", views: "1.8k dilihat", image: IMG.scrap },
  { id: "ml3", title: "Kardus Bekas Grade A", price: "Rp 1.900/kg", views: "890 dilihat", image: IMG.cardboard },
];
