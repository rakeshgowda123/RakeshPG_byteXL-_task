export interface WeatherData {
  city: string;
  temp: number;
  condition: string;
  humidity: number;
  windSpeed: number;
}

export interface ConversionResult {
  from: string;
  to: string;
  amount: number;
  converted: number;
  rate: number;
}

export interface Quote {
  text: string;
  author: string;
}

export interface ApiError {
  error: string;
}
