import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

const MOOD_MAP = {
  Clear: { mood: "Sunny & Euphoric", emoji: "☀️", genres: ["Pop", "Hyperpop", "Indie"], tracks: [
    { title: "Girl, so confusing", artist: "Charli XCX", search: "Charli XCX Girl so confusing" },
    { title: "360", artist: "Charli XCX", search: "Charli XCX 360" },
    { title: "Softly", artist: "Clairo", search: "Clairo Softly" },
    { title: "Pretty Girl", artist: "Clairo", search: "Clairo Pretty Girl" },
    { title: "SUGAR", artist: "BROCKHAMPTON", search: "BROCKHAMPTON SUGAR" },
  ]},
  Rain: { mood: "Moody & Reflective", emoji: "🌧️", genres: ["Indie Folk", "Lo-Fi", "Ambient"], tracks: [
    { title: "The Night We Met", artist: "Lord Huron", search: "Lord Huron Night We Met" },
    { title: "Skinny Love", artist: "Bon Iver", search: "Bon Iver Skinny Love" },
    { title: "Lua", artist: "Bright Eyes", search: "Bright Eyes Lua" },
    { title: "Holocene", artist: "Bon Iver", search: "Bon Iver Holocene" },
    { title: "Motion Picture Soundtrack", artist: "Radiohead", search: "Radiohead Motion Picture" },
  ]},
  Clouds: { mood: "Chill & Laid-back", emoji: "☁️", genres: ["Chillwave", "Dream Pop", "Jazz"], tracks: [
    { title: "Sunday Morning", artist: "Maroon 5", search: "Maroon 5 Sunday Morning" },
    { title: "Coffee", artist: "beabadoobee", search: "beabadoobee Coffee" },
    { title: "Electric Feel", artist: "MGMT", search: "MGMT Electric Feel" },
    { title: "Float On", artist: "Modest Mouse", search: "Modest Mouse Float On" },
    { title: "Lazy Eye", artist: "Silversun Pickups", search: "Silversun Pickups Lazy Eye" },
  ]},
  Snow: { mood: "Cozy & Introspective", emoji: "❄️", genres: ["Acoustic", "Classical", "Ambient"], tracks: [
    { title: "White Winter Hymnal", artist: "Fleet Foxes", search: "Fleet Foxes White Winter" },
    { title: "Holocene", artist: "Bon Iver", search: "Bon Iver Holocene" },
    { title: "Re: Stacks", artist: "Bon Iver", search: "Bon Iver Re Stacks" },
    { title: "First Snow", artist: "Emile Pandolfi", search: "First Snow piano" },
    { title: "Lua", artist: "Bright Eyes", search: "Bright Eyes Lua acoustic" },
  ]},
  Thunderstorm: { mood: "Intense & Dramatic", emoji: "⛈️", genres: ["Post-Rock", "Metal", "Dark Electronic"], tracks: [
    { title: "Welcome to the Black Parade", artist: "My Chemical Romance", search: "MCR Black Parade" },
    { title: "How Soon Is Now?", artist: "The Smiths", search: "The Smiths How Soon Is Now" },
    { title: "Feeling Good", artist: "Muse", search: "Muse Feeling Good" },
    { title: "Hysteria", artist: "Muse", search: "Muse Hysteria" },
    { title: "Knights of Cydonia", artist: "Muse", search: "Muse Knights of Cydonia" },
  ]},
  Drizzle: { mood: "Dreamy & Soft", emoji: "🌦️", genres: ["Dream Pop", "Shoegaze", "Lo-Fi"], tracks: [
    { title: "Bloom", artist: "Beach House", search: "Beach House Bloom" },
    { title: "Myth", artist: "Beach House", search: "Beach House Myth" },
    { title: "Only Shallow", artist: "My Bloody Valentine", search: "My Bloody Valentine Only Shallow" },
    { title: "Blue Ridge Mountains", artist: "Fleet Foxes", search: "Fleet Foxes Blue Ridge" },
    { title: "Breathe", artist: "Pink Floyd", search: "Pink Floyd Breathe" },
  ]},
  Mist: { mood: "Ethereal & Mysterious", emoji: "🌫️", genres: ["Ambient", "Post-Rock", "Neo-Soul"], tracks: [
    { title: "Intro", artist: "The xx", search: "The xx Intro" },
    { title: "Islands", artist: "The xx", search: "The xx Islands" },
    { title: "Crystalised", artist: "The xx", search: "The xx Crystalised" },
    { title: "Oblivion", artist: "Grimes", search: "Grimes Oblivion" },
    { title: "Night", artist: "Zola Jesus", search: "Zola Jesus Night" },
  ]},
};

export default function Results() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [savedTracks, setSavedTracks] = useState([]);
  const [savingTrack, setSavingTrack] = useState(null);
  const [saveMsg, setSaveMsg] = useState("");

  if (!state?.weatherData) { navigate("/"); return null; }

  const { weatherData, city } = state;
  const mood = MOOD_MAP[weatherData.weather] || MOOD_MAP["Clouds"];

  const saveTrack = async (track) => {
    setSavingTrack(track.title);
    try {
      await axios.post("http://localhost:3001/api/favorites", {
        title: track.title, artist: track.artist,
        city, weather: weatherData.weather,
        mood: mood.mood, emoji: mood.emoji,
      });
      setSavedTracks(prev => [...prev, track.title]);
      setSaveMsg(`Saved "${track.title}"`);
      setTimeout(() => setSaveMsg(""), 2000);
    } catch {
      setSaveMsg("Already saved.");
      setTimeout(() => setSaveMsg(""), 2000);
    } finally {
      setSavingTrack(null);
    }
  };

  const btnBase = { padding: "4px 10px", borderRadius: 6, fontSize: "0.75rem", cursor: "pointer", border: "1px solid #2a2a2a", background: "transparent", color: "#666" };

  return (
    <main style={{ maxWidth: 560, margin: "0 auto", padding: "2rem 1.5rem" }}>
      <button onClick={() => navigate("/")} style={{ ...btnBase, marginBottom: 20 }}>← Back</button>

      <div style={{ background: "#141414", border: "1px solid #222", borderRadius: 12, padding: "18px 20px", marginBottom: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <p style={{ fontSize: "0.7rem", color: "#555", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 4 }}>{city}</p>
            <p style={{ fontSize: "1.2rem", fontWeight: 600, color: "#fff", marginBottom: 2 }}>{mood.emoji} {mood.mood}</p>
            <p style={{ fontSize: "0.8rem", color: "#555", textTransform: "capitalize" }}>{weatherData.description}</p>
          </div>
          <div style={{ textAlign: "right" }}>
            <p style={{ fontSize: "2rem", fontWeight: 600, color: "#fff", lineHeight: 1 }}>{Math.round(weatherData.temp)}°F</p>
            <p style={{ fontSize: "0.75rem", color: "#555", marginTop: 4 }}>Feels like {Math.round(weatherData.feelsLike)}°F</p>
            <p style={{ fontSize: "0.75rem", color: "#555" }}>Humidity {weatherData.humidity}%</p>
          </div>
        </div>
        <div style={{ marginTop: 12, display: "flex", gap: 6, flexWrap: "wrap" }}>
          {mood.genres.map(g => (
            <span key={g} style={{ padding: "2px 10px", borderRadius: 999, border: "1px solid #333", color: "#888", fontSize: "0.72rem" }}>{g}</span>
          ))}
        </div>
      </div>

      <p style={{ fontSize: "0.75rem", fontWeight: 500, color: "#555", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.06em" }}>Recommended Tracks</p>

      {saveMsg && (
        <div style={{ padding: "8px 12px", borderRadius: 8, background: "#141414", border: "1px solid #222", color: "#aaa", fontSize: "0.82rem", marginBottom: 10 }}>
          {saveMsg}
        </div>
      )}

      {mood.tracks.map((track, i) => {
        const isSaved = savedTracks.includes(track.title);
        return (
          <div key={track.title} style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 14px", background: "#111", border: "1px solid #1f1f1f", borderRadius: 10, marginBottom: 5 }}>
            <span style={{ fontSize: "0.75rem", color: "#444", width: 14, flexShrink: 0 }}>{i + 1}</span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontSize: "0.9rem", fontWeight: 500, color: "#fff", margin: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{track.title}</p>
              <p style={{ fontSize: "0.78rem", color: "#555", margin: "2px 0 0" }}>{track.artist}</p>
            </div>
            <div style={{ display: "flex", gap: 5, flexShrink: 0 }}>
              <a href={`https://www.youtube.com/results?search_query=${encodeURIComponent(track.search)}`} target="_blank" rel="noopener noreferrer"
                style={{ ...btnBase, textDecoration: "none" }}>▶ Listen</a>
              <button onClick={() => saveTrack(track)} disabled={isSaved || savingTrack === track.title}
                style={{ ...btnBase, ...(isSaved ? { borderColor: "#2a2a3a", color: "#7c6af7" } : {}) }}>
                {isSaved ? "✓ Saved" : savingTrack === track.title ? "..." : "+ Save"}
              </button>
            </div>
          </div>
        );
      })}
    </main>
  );
}