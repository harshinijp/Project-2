import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

const MOOD_MAP = {
  Clear: {
    mood: "Sunny & Euphoric", emoji: "☀️",
    genres: ["Pop", "Indie", "Funk"],
    bg: "#1e1a0e", border: "#f59e0b", accentText: "#f59e0b", headerBg: "#2a2210",
    tracks: [
      { title: "Good as Hell", artist: "Lizzo", search: "Lizzo Good as Hell" },
      { title: "Happy", artist: "Pharrell Williams", search: "Pharrell Happy" },
      { title: "Can't Stop the Feeling", artist: "Justin Timberlake", search: "Justin Timberlake Feeling" },
      { title: "Walking on Sunshine", artist: "Katrina & The Waves", search: "Walking on Sunshine" },
      { title: "Here Comes the Sun", artist: "The Beatles", search: "Beatles Here Comes the Sun" },
    ],
  },
  Rain: {
    mood: "Moody & Reflective", emoji: "🌧️",
    genres: ["Indie Folk", "Lo-Fi", "Ambient"],
    bg: "#0e1220", border: "#3b82f6", accentText: "#60a5fa", headerBg: "#111828",
    tracks: [
      { title: "The Night We Met", artist: "Lord Huron", search: "Lord Huron Night We Met" },
      { title: "Skinny Love", artist: "Bon Iver", search: "Bon Iver Skinny Love" },
      { title: "Lua", artist: "Bright Eyes", search: "Bright Eyes Lua" },
      { title: "Holocene", artist: "Bon Iver", search: "Bon Iver Holocene" },
      { title: "Motion Picture Soundtrack", artist: "Radiohead", search: "Radiohead Motion Picture" },
    ],
  },
  Clouds: {
    mood: "Chill & Laid-back", emoji: "☁️",
    genres: ["Chillwave", "Dream Pop", "Jazz"],
    bg: "#141416", border: "#6b7280", accentText: "#9ca3af", headerBg: "#1a1a1e",
    tracks: [
      { title: "Sunday Morning", artist: "Maroon 5", search: "Maroon 5 Sunday Morning" },
      { title: "Coffee", artist: "beabadoobee", search: "beabadoobee Coffee" },
      { title: "Electric Feel", artist: "MGMT", search: "MGMT Electric Feel" },
      { title: "Float On", artist: "Modest Mouse", search: "Modest Mouse Float On" },
      { title: "Lazy Eye", artist: "Silversun Pickups", search: "Silversun Pickups Lazy Eye" },
    ],
  },
  Snow: {
    mood: "Cozy & Introspective", emoji: "❄️",
    genres: ["Acoustic", "Classical", "Ambient"],
    bg: "#0e1520", border: "#7dd3fc", accentText: "#7dd3fc", headerBg: "#111c28",
    tracks: [
      { title: "White Winter Hymnal", artist: "Fleet Foxes", search: "Fleet Foxes White Winter" },
      { title: "Holocene", artist: "Bon Iver", search: "Bon Iver Holocene" },
      { title: "Re: Stacks", artist: "Bon Iver", search: "Bon Iver Re Stacks" },
      { title: "First Snow", artist: "Emile Pandolfi", search: "First Snow piano" },
      { title: "Lua", artist: "Bright Eyes", search: "Bright Eyes Lua acoustic" },
    ],
  },
  Thunderstorm: {
    mood: "Intense & Dramatic", emoji: "⛈️",
    genres: ["Post-Rock", "Metal", "Dark Electronic"],
    bg: "#120e20", border: "#7c3aed", accentText: "#a78bfa", headerBg: "#180e28",
    tracks: [
      { title: "Welcome to the Black Parade", artist: "My Chemical Romance", search: "MCR Black Parade" },
      { title: "How Soon Is Now?", artist: "The Smiths", search: "The Smiths How Soon Is Now" },
      { title: "Feeling Good", artist: "Muse", search: "Muse Feeling Good" },
      { title: "Hysteria", artist: "Muse", search: "Muse Hysteria" },
      { title: "Knights of Cydonia", artist: "Muse", search: "Muse Knights of Cydonia" },
    ],
  },
  Drizzle: {
    mood: "Dreamy & Soft", emoji: "🌦️",
    genres: ["Dream Pop", "Shoegaze", "Lo-Fi"],
    bg: "#0e1a18", border: "#2dd4bf", accentText: "#2dd4bf", headerBg: "#111e1c",
    tracks: [
      { title: "Bloom", artist: "Beach House", search: "Beach House Bloom" },
      { title: "Myth", artist: "Beach House", search: "Beach House Myth" },
      { title: "Only Shallow", artist: "My Bloody Valentine", search: "My Bloody Valentine Only Shallow" },
      { title: "Blue Ridge Mountains", artist: "Fleet Foxes", search: "Fleet Foxes Blue Ridge" },
      { title: "Breathe", artist: "Pink Floyd", search: "Pink Floyd Breathe" },
    ],
  },
  Mist: {
    mood: "Ethereal & Mysterious", emoji: "🌫️",
    genres: ["Ambient", "Post-Rock", "Neo-Soul"],
    bg: "#141414", border: "#a1a1aa", accentText: "#d4d4d8", headerBg: "#1a1a1a",
    tracks: [
      { title: "Intro", artist: "The xx", search: "The xx Intro" },
      { title: "Islands", artist: "The xx", search: "The xx Islands" },
      { title: "Crystalised", artist: "The xx", search: "The xx Crystalised" },
      { title: "Oblivion", artist: "Grimes", search: "Grimes Oblivion" },
      { title: "Night", artist: "Zola Jesus", search: "Zola Jesus Night" },
    ],
  },
};

function getMoodData(weatherMain) {
  return MOOD_MAP[weatherMain] || MOOD_MAP["Clouds"];
}

export default function Results() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [savedTracks, setSavedTracks] = useState([]);
  const [savingTrack, setSavingTrack] = useState(null);
  const [saveMsg, setSaveMsg] = useState("");

  if (!state?.weatherData) {
    navigate("/");
    return null;
  }

  const { weatherData, city } = state;
  const mood = getMoodData(weatherData.weather);
  const temp = Math.round(weatherData.temp);
  const feelsLike = Math.round(weatherData.feelsLike);

  const saveTrack = async (track) => {
    setSavingTrack(track.title);
    try {
      await axios.post("http://localhost:3001/api/favorites", {
        title: track.title, artist: track.artist,
        city, weather: weatherData.weather,
        mood: mood.mood, emoji: mood.emoji,
      });
      setSavedTracks(prev => [...prev, track.title]);
      setSaveMsg(`"${track.title}" saved!`);
      setTimeout(() => setSaveMsg(""), 2500);
    } catch {
      setSaveMsg("Already saved.");
      setTimeout(() => setSaveMsg(""), 2500);
    } finally {
      setSavingTrack(null);
    }
  };

  return (
    <main style={{ maxWidth: 600, margin: "0 auto", padding: "2rem 1.5rem" }}>
      <button onClick={() => navigate("/")} style={{
        background: "transparent", border: "none", color: "#6b7280",
        fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem",
        cursor: "pointer", padding: 0, marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: 4,
      }}>
        ← Back to Search
      </button>

      {/* Weather card */}
      <div style={{
        background: mood.headerBg,
        border: `1px solid ${mood.border}33`,
        borderRadius: 16, padding: "20px 20px 16px",
        marginBottom: 20,
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
          <div>
            <p style={{
              fontFamily: "'Syne', sans-serif", fontWeight: 700,
              fontSize: "0.65rem", letterSpacing: "0.1em",
              color: mood.accentText, textTransform: "uppercase", margin: "0 0 6px",
            }}>
              {city}
            </p>
            <h2 style={{
              fontFamily: "'Syne', sans-serif", fontWeight: 800,
              fontSize: "1.4rem", color: "#fff", margin: "0 0 4px", lineHeight: 1.2,
            }}>
              {mood.emoji} {mood.mood}
            </h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "#6b7280", margin: 0, textTransform: "capitalize" }}>
              {weatherData.description}
            </p>
          </div>
          <div style={{ textAlign: "right", flexShrink: 0 }}>
            <p style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "2.5rem", color: "#fff", margin: 0, lineHeight: 1 }}>
              {temp}°F
            </p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", color: "#6b7280", margin: "4px 0 0" }}>
              Feels like {feelsLike}°F
            </p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", color: "#6b7280", margin: "2px 0 0" }}>
              Humidity {weatherData.humidity}%
            </p>
          </div>
        </div>

        <div style={{ marginTop: 14, display: "flex", gap: 6, flexWrap: "wrap" }}>
          {mood.genres.map(g => (
            <span key={g} style={{
              padding: "3px 10px", borderRadius: 999,
              border: `1px solid ${mood.accentText}55`,
              color: mood.accentText,
              fontFamily: "'Syne', sans-serif", fontWeight: 600, fontSize: "0.7rem",
            }}>
              {g}
            </span>
          ))}
        </div>
      </div>

      {/* Tracks header */}
      <h3 style={{
        fontFamily: "'Syne', sans-serif", fontWeight: 700,
        color: "#fff", fontSize: "1rem", margin: "0 0 10px",
      }}>
        🎵 Recommended Tracks
      </h3>

      {saveMsg && (
        <div style={{
          padding: "8px 14px", borderRadius: 10, marginBottom: 10,
          background: "#1a1a2e", border: "1px solid #7c6af755",
          color: "#a78bfa", fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem",
        }}>
          {saveMsg}
        </div>
      )}

      {/* Track list */}
      {mood.tracks.map((track, i) => {
        const isSaved = savedTracks.includes(track.title);
        return (
          <div key={track.title} style={{
            background: "#1a1a26", border: "1px solid #2a2a3a",
            borderRadius: 12, padding: "12px 14px",
            display: "flex", alignItems: "center", gap: 12,
            marginBottom: 6,
          }}>
            <span style={{ fontFamily: "'DM Sans', sans-serif", color: "#4b5563", fontSize: "0.8rem", width: 16, textAlign: "right", flexShrink: 0 }}>
              {i + 1}
            </span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{
                fontFamily: "'Syne', sans-serif", fontWeight: 700,
                color: "#fff", fontSize: "0.9rem", margin: 0,
                whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
              }}>
                {track.title}
              </p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", color: "#6b7280", margin: "2px 0 0" }}>
                {track.artist}
              </p>
            </div>
            <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
              <a
                href={`https://www.youtube.com/results?search_query=${encodeURIComponent(track.search)}`}
                target="_blank" rel="noopener noreferrer"
                style={{
                  padding: "5px 10px", borderRadius: 8,
                  border: "1px solid #2a2a3a", color: "#9ca3af",
                  fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem",
                  textDecoration: "none",
                }}
              >
                ▶ Listen
              </a>
              <button
                onClick={() => saveTrack(track)}
                disabled={isSaved || savingTrack === track.title}
                style={{
                  padding: "5px 10px", borderRadius: 8, cursor: isSaved ? "default" : "pointer",
                  border: isSaved ? "1px solid #7c6af755" : "1px solid #2a2a3a",
                  background: isSaved ? "#1a1a2e" : "transparent",
                  color: isSaved ? "#a78bfa" : "#9ca3af",
                  fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem",
                }}
              >
                {isSaved ? "✓ Saved" : savingTrack === track.title ? "..." : "+ Save"}
              </button>
            </div>
          </div>
        );
      })}
    </main>
  );
}
