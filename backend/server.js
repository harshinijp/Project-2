import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB error:", err));

const favoriteSchema = new mongoose.Schema({
  title: { type: String, required: true },
  artist: { type: String, required: true },
  city: String,
  weather: String,
  mood: String,
  emoji: String,
  savedAt: { type: Date, default: Date.now },
});

const Favorite = mongoose.model("Favorite", favoriteSchema);

app.get("/api/weather", async (req, res) => {
  const { city } = req.query;
  if (!city) return res.status(400).json({ error: "City is required" });

  try {
    const url = `https://wttr.in/${encodeURIComponent(city)}?format=j1`;
    const response = await axios.get(url);
    const data = response.data;
    const current = data.current_condition[0];
    const desc = current.weatherDesc[0].value;

    const descLower = desc.toLowerCase();
    let weatherMain = "Clouds";
    if (descLower.includes("sunny") || descLower.includes("clear")) weatherMain = "Clear";
    else if (descLower.includes("thunder")) weatherMain = "Thunderstorm";
    else if (descLower.includes("drizzle")) weatherMain = "Drizzle";
    else if (descLower.includes("rain")) weatherMain = "Rain";
    else if (descLower.includes("snow") || descLower.includes("blizzard")) weatherMain = "Snow";
    else if (descLower.includes("mist") || descLower.includes("fog")) weatherMain = "Mist";

    res.json({
      city,
      weather: weatherMain,
      description: desc,
      temp: Math.round(parseFloat(current.temp_F)),
      feelsLike: Math.round(parseFloat(current.FeelsLikeF)),
      humidity: parseInt(current.humidity),
      windSpeed: parseFloat(current.windspeedMiles),
    });
  } catch (err) {
    res.status(500).json({ error: "City not found or API error" });
  }
});

app.get("/api/favorites", async (req, res) => {
  try {
    const favorites = await Favorite.find().sort({ savedAt: -1 });
    res.json(favorites);
  } catch {
    res.status(500).json({ error: "Failed to fetch favorites" });
  }
});

app.post("/api/favorites", async (req, res) => {
  const { title, artist, city, weather, mood, emoji } = req.body;
  if (!title || !artist) return res.status(400).json({ error: "Title and artist are required" });
  try {
    const existing = await Favorite.findOne({ title, artist });
    if (existing) return res.status(409).json({ error: "Already saved" });
    const fav = new Favorite({ title, artist, city, weather, mood, emoji });
    await fav.save();
    res.status(201).json(fav);
  } catch {
    res.status(500).json({ error: "Failed to save favorite" });
  }
});

app.delete("/api/favorites/:id", async (req, res) => {
  try {
    await Favorite.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch {
    res.status(500).json({ error: "Failed to delete" });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});