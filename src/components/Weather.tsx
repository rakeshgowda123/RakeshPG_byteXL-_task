import { useState } from 'react';
import { Cloud, Droplets, Wind, Search, Loader2 } from 'lucide-react';
import type { WeatherData, ApiError } from '../types';

const API_BASE = 'http://localhost:3001/api';

export default function Weather() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchWeather = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!city.trim()) {
      setError('Please enter a city name');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_BASE}/weather?city=${encodeURIComponent(city)}`);
      const data: WeatherData | ApiError = await response.json();

      if (!response.ok) {
        setError((data as ApiError).error);
        setWeather(null);
      } else {
        setWeather(data as WeatherData);
        setError('');
      }
    } catch (err) {
      setError('Failed to fetch weather data. Make sure the server is running.');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <form onSubmit={fetchWeather} className="mb-6">
        <div className="flex gap-2">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city name (e.g., Mumbai)"
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
          </button>
        </div>
      </form>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 mb-6">
          {error}
        </div>
      )}

      {weather && (
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl p-8 shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold">{weather.city}</h2>
              <p className="text-blue-100">{weather.condition}</p>
            </div>
            <Cloud className="w-16 h-16 text-blue-100" />
          </div>

          <div className="text-6xl font-bold mb-8">{weather.temp}°C</div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-400/30 rounded-lg p-4 backdrop-blur-sm">
              <div className="flex items-center gap-2 mb-2">
                <Droplets className="w-5 h-5" />
                <span className="text-sm text-blue-100">Humidity</span>
              </div>
              <div className="text-2xl font-semibold">{weather.humidity}%</div>
            </div>

            <div className="bg-blue-400/30 rounded-lg p-4 backdrop-blur-sm">
              <div className="flex items-center gap-2 mb-2">
                <Wind className="w-5 h-5" />
                <span className="text-sm text-blue-100">Wind Speed</span>
              </div>
              <div className="text-2xl font-semibold">{weather.windSpeed} km/h</div>
            </div>
          </div>
        </div>
      )}

      {!weather && !error && !loading && (
        <div className="text-center text-gray-500 py-12">
          <Cloud className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <p>Enter a city name to check the weather</p>
          <p className="text-sm mt-2">Try: Mumbai, Delhi, Bangalore, Pune, Chennai</p>
        </div>
      )}
    </div>
  );
}
