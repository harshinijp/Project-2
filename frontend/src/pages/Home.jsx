import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Home() {
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!city.trim()) return;
    setLoading(true);
    setError("");
    try {
      const res = await axios.get(`http://localhost:3001/api/weather?city=${encodeURIComponent(city)}`);
      navigate("/results", { state: { weatherData: res.data, city } });
    } catch (err) {
      setError(err.response?.data?.error || "Couldn't find that city.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{
      minHeight: "88vh", display: "flex",
      alignItems: "center", justifyContent: "center", padding: "2rem",
    }}>
      <div style={{ maxWidth: 400, width: "100%", textAlign: "center" }}>
        <h1 style={{ fontSize: "2.4rem", fontWeight: 700, color: "#fff", lineHeight: 1.2, marginBottom: "0.6rem" }}>
          What's the vibe outside?
        </h1>
        <p style={{ fontSize: "0.9rem", color: "#666", marginBottom: "1.8rem" }}>
        Enter your city, we'll reccommend a few songs based on the weather.
        </p>
        <form onSubmit={handleSubmit} style={{ display: "flex", gap: 8, marginBottom: 12 }}>
          <input
            type="text" value={city}
            onChange={e => setCity(e.target.value)}
            placeholder="Enter your city..."
            style={{
              flex: 1, padding: "10px 14px", borderRadius: 8,
              border: "1px solid #2a2a2a", background: "#141414",
              color: "#fff", fontSize: "0.9rem", outline: "none",
            }}
          />
          <button type="submit" disabled={loading} style={{
            padding: "10px 18px", borderRadius: 8, border: "none",
            background: "#5b4fd4", color: "#fff", fontSize: "0.9rem",
            fontWeight: 500, cursor: "pointer", whiteSpace: "nowrap",
          }}>
            {loading ? "..." : "Get song →"}
          </button>
        </form>
        {error && <p style={{ color: "#f87171", fontSize: "0.82rem", marginBottom: 12 }}>{error}</p>}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
          {["San Francisco", "New York", "London", "Tokyo"].map(c => (
            <button key={c} onClick={() => setCity(c)} style={{
              padding: "5px 12px", borderRadius: 999,
              border: "1px solid #2a2a2a", background: "transparent",
              color: "#666", fontSize: "0.8rem", cursor: "pointer",
            }}>{c}</button>
          ))}
        </div>
      </div>
    </main>
  );
}