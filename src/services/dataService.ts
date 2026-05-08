import { localApi, OperationType, handleFirestoreError } from '../firebase';
import { WeatherData, MarketPrice } from "../types";

// Fetch real weather data from Open-Meteo
export async function getLocalWeather(lat: number, lon: number): Promise<WeatherData> {
  try {
    const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,snowfall,weather_code,cloud_cover,pressure_msl,surface_pressure,wind_speed_10m,wind_direction_10m,wind_gusts_10m&timezone=auto`);
    
    if (!response.ok) {
      throw new Error('Weather data fetch failed');
    }

    const data = await response.json();
    const current = data.current;

    // Map WMO codes to conditions (simplified)
    const wmoCodes: Record<number, string> = {
      0: "Sunny",
      1: "Mainly Clear",
      2: "Partly Cloudy",
      3: "Overcast",
      45: "Fog",
      48: "Depositing Rime Fog",
      51: "Light Drizzle",
      53: "Moderate Drizzle",
      55: "Dense Drizzle",
      61: "Slight Rain",
      63: "Moderate Rain",
      65: "Heavy Rain",
      71: "Slight Snow",
      73: "Moderate Snow",
      75: "Heavy Snow",
      80: "Slight Rain Showers",
      81: "Moderate Rain Showers",
      82: "Violent Rain Showers",
      95: "Thunderstorm",
    };

    const condition = wmoCodes[current.weather_code] || "Clear";
    
    let advice = "আজ আবহাওয়া ভালো, কৃষি কাজ করা যেতে পারে।";
    if (current.wind_speed_10m > 15) {
      advice = "আজ বাতাস বেশি—স্প্রে করবেন না। (High wind—Do not spray today)";
    } else if (current.rain > 0) {
      advice = "বৃষ্টির সম্ভাবনা আছে, সেচ দেওয়া থেকে বিরত থাকুন।";
    }

    return {
      temp: Math.round(current.temperature_2m),
      condition: condition,
      humidity: current.relative_humidity_2m,
      windSpeed: Math.round(current.wind_speed_10m),
      location: "Satkhira, Bangladesh", // This could be dynamic based on reverse geocoding
      advice: advice
    };
  } catch (error) {
    console.error("Weather fetch error:", error);
    // Fallback
    return {
      temp: 28,
      condition: "Sunny",
      humidity: 65,
      windSpeed: 12,
      location: "Satkhira, Bangladesh",
      advice: "আজ আবহাওয়া ভালো, বিষ প্রয়োগ করা যেতে পারে"
    };
  }
}

export async function getMarketPrices(): Promise<MarketPrice[]> {
  const path = 'market_prices';
  try {
    const prices = await localApi.getMarketPrices();
    
    if (!prices || prices.length === 0) {
      // Fallback for demo
      return [
        { crop: "ধান (Rice)", price: "১২০০", unit: "মণ", trend: "up" },
        { crop: "আলু (Potato)", price: "৮০০", unit: "মণ", trend: "stable" },
        { crop: "আম (Mango)", price: "৩০০০", unit: "মণ", trend: "down" },
      ] as MarketPrice[];
    }
    return prices;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
    return [
      { crop: "ধান (Rice)", price: "১২০০", unit: "মণ", trend: "up" },
      { crop: "আলু (Potato)", price: "৮০০", unit: "মণ", trend: "stable" },
      { crop: "আম (Mango)", price: "৩০০০", unit: "মণ", trend: "down" },
    ];
  }
}

