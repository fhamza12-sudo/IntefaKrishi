export interface WeatherData {
  temp: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  advice: string;
  location: string;
}

export interface MarketPrice {
  crop: string;
  price: string;
  unit: string;
  trend: 'up' | 'down' | 'stable';
}

export interface Product {
  id: string;
  name: string;
  category: string;
  image: string;
  description: string;
  application: string;
  videoUrl?: string;
}

export interface PestInfo {
  name: string;
  banglaName: string;
  description: string;
  solution: string;
  products: string[];
}

export interface Dealer {
  id: string;
  name: string;
  location: { lat: number; lng: number };
  phone: string;
  address: string;
}

export interface CalendarTask {
  crop: string;
  month: string;
  task: string;
  priority: 'high' | 'medium' | 'low';
}
