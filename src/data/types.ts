export type CategoryName =
  | "Plastik"
  | "Logam"
  | "Kertas"
  | "B3"
  | "Elektronik";

export interface Category {
  id: string;
  name: CategoryName;
  icon: string;
}

export interface Listing {
  id: string;
  title: string;
  company: string;
  category: CategoryName;
  pricePerKg: number;
  image: string;
  rating: number;
  reviewCount: number;
  distanceKm: number;
  co2Kg: number;
}

export interface SearchResult extends Listing {
  badge: string;
}

export interface MatchResult {
  id: string;
  name: string;
  percent: number;
  type: string;
  city: string;
  distanceKm: string;
}

export interface Message {
  id: string;
  text: string;
  time: string;
  mine: boolean;
  kind?: "text" | "offer" | "location" | "transaction";
}

export interface Chat {
  id: string;
  name: string;
  snippet: string;
  time: string;
  unread: number;
  avatar: string;
}

export interface NotificationItem {
  id: string;
  group: "Hari Ini" | "Kemarin" | "Minggu Ini";
  title: string;
  body: string;
  time: string;
}

export interface Kpi {
  id: string;
  label: string;
  value: string;
  sub: string;
}

export interface MaterialTop {
  id: string;
  name: string;
  value: string;
  percent: number;
}

export interface MyListing {
  id: string;
  title: string;
  price: string;
  views: string;
  image: string;
}
