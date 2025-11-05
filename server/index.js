import express from "express";
import cors from "cors";
import axios from "axios";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const EXCHANGE_RATE_API = "https://api.exchangerate-api.com/v4/latest/";

const fallbackQuotes = [
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
  },
  {
    text: "Code is like humor. When you have to explain it, it's bad.",
    author: "Cory House",
  },
  {
    text: "First, solve the problem. Then, write the code.",
    author: "John Johnson",
  },
  {
    text: "Experience is the name everyone gives to their mistakes.",
    author: "Oscar Wilde",
  },
  { text: "Learning never exhausts the mind.", author: "Leonardo da Vinci" },
  {
    text: "The best way to predict the future is to invent it.",
    author: "Alan Kay",
  },
  { text: "Knowledge is power.", author: "Francis Bacon" },
  { text: "Practice makes perfect.", author: "Ancient Proverb" },
  { text: "Simplicity is the soul of efficiency.", author: "Austin Freeman" },
  { text: "Make it work, make it right, make it fast.", author: "Kent Beck" },
];

app.get("/api/weather", async (req, res) => {
  try {
    const { city } = req.query;

    if (!city) {
      return res.status(400).json({ error: "City parameter is required" });
    }

    const cityName = city.trim();

    const geoResponse = await axios.get(
      "https://geocoding-api.open-meteo.com/v1/search",
      {
        params: {
          name: cityName,
          count: 1,
          language: "en",
          format: "json",
        },
        timeout: 5000,
      }
    );

    const geoData = geoResponse.data;

    if (!geoData.results || geoData.results.length === 0) {
      return res.status(404).json({
        error:
          "City not found. Try searching for major cities like Mumbai, Delhi, Bangalore, etc.",
      });
    }

    const location = geoData.results[0];
    const { latitude, longitude, name, country } = location;

    const weatherResponse = await axios.get(
      "https://api.open-meteo.com/v1/forecast",
      {
        params: {
          latitude,
          longitude,
          current:
            "temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m",
          temperature_unit: "celsius",
        },
        timeout: 5000,
      }
    );

    const current = weatherResponse.data.current;

    const weatherConditions = {
      0: "Clear sky",
      1: "Mainly clear",
      2: "Partly cloudy",
      3: "Overcast",
      45: "Foggy",
      48: "Foggy with rime",
      51: "Light drizzle",
      53: "Moderate drizzle",
      55: "Dense drizzle",
      61: "Slight rain",
      63: "Moderate rain",
      65: "Heavy rain",
      71: "Slight snow",
      73: "Moderate snow",
      75: "Heavy snow",
      77: "Snow grains",
      80: "Slight rain showers",
      81: "Moderate rain showers",
      82: "Violent rain showers",
      85: "Slight snow showers",
      86: "Heavy snow showers",
      95: "Thunderstorm",
      96: "Thunderstorm with slight hail",
      99: "Thunderstorm with heavy hail",
    };

    const weatherCode = current.weather_code || 0;
    const condition = weatherConditions[weatherCode] || "Unknown";

    res.json({
      city: name,
      country,
      temp: Math.round(current.temperature_2m),
      condition,
      humidity: current.relative_humidity_2m,
      windSpeed: Math.round(current.wind_speed_10m),
    });
  } catch (error) {
    console.error("Weather API error:", error.message);
    res
      .status(500)
      .json({ error: "Failed to fetch weather data. Please try again." });
  }
});

app.get("/api/convert", async (req, res) => {
  try {
    const { amount, to } = req.query;

    if (!amount || !to) {
      return res
        .status(400)
        .json({ error: "Amount and target currency (to) are required" });
    }

    const numAmount = parseFloat(amount);

    if (isNaN(numAmount) || numAmount < 0) {
      return res
        .status(400)
        .json({ error: "Invalid amount. Must be a positive number" });
    }

    const currency = to.toUpperCase();

    if (!["USD", "EUR", "GBP", "JPY", "AUD", "CAD"].includes(currency)) {
      return res.status(400).json({
        error: `Unsupported currency. Supported: USD, EUR, GBP, JPY, AUD, CAD`,
      });
    }

    const response = await axios.get(`${EXCHANGE_RATE_API}INR`, {
      timeout: 5000,
    });

    const rates = response.data.rates;

    if (!rates[currency]) {
      return res
        .status(400)
        .json({ error: `Currency ${currency} not supported` });
    }

    const rate = rates[currency];
    const converted = (numAmount * rate).toFixed(2);

    res.json({
      from: "INR",
      to: currency,
      amount: numAmount,
      converted: parseFloat(converted),
      rate: parseFloat(rate.toFixed(6)),
      timestamp: response.data.time_last_updated || new Date().toISOString(),
    });
  } catch (error) {
    console.error("Currency conversion error:", error.message);
    res
      .status(500)
      .json({ error: "Failed to fetch exchange rates. Please try again." });
  }
});

app.get("/api/quote", async (req, res) => {
  try {
    const response = await axios.get("https://api.quotable.io/random", {
      timeout: 5000,
    });

    const { content, author } = response.data;

    res.json({
      text: content,
      author: author || "Unknown",
    });
  } catch (error) {
    console.error("Quote API error:", error.message);
    const randomQuote =
      fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)];
    res.json(randomQuote);
  }
});

app.use((req, res) => {
  res.status(404).json({ error: "Endpoint not found" });
});

app.listen(PORT, () => {
  console.log(`InfoHub API running on http://localhost:${PORT}`);
  console.log("Using real-time data from:");
  console.log("- Weather: Open-Meteo API");
  console.log("- Exchange Rates: exchangerate-api.com");
  console.log("- Quotes: quotable.io");
});
