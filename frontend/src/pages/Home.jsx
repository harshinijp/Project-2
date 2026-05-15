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
      const res = await axios.get(
        `http://localhost:3001/api/weather?city=${encodeURIComponent(city)}`
      );
      navigate("/results", { state: { weatherData: res.data, city } });
    } catch (err) {
      setError(err.response?.data?.error || "Couldn't find that city. Try again!");
    } finally {
      setLoading(false);
    }
  };

  const quickCities = ["San Francisco", "New York", "London", "Tokyo"];

  return (
    <main style={{
      minHeight: "90vh", display: "flex", alignItems: "center",
      justifyContent: "center", padding: "2rem 1.5rem",
      position: "relative", overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", width: 500, height: 500, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(124,106,247,0.12), transparent 70%)",
        top: -150, left: -150, pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", width: 400, height: 400, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(167,139,250,0.08), transparent 70%)",
        bottom: -100, right: -100, pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 420, width: "100%", textAlign: "center", position: "relative", zIndex: 1 }}>
        <h1 style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: "clamp(2rem, 6vw, 2.8rem)",
          fontWeight: 800, color: "#fff",
          lineHeight: 1.15, margin: "0 0 0.75rem",
        }}>
          What's the<br />vibe outside?
        </h1>

        <p style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "0.95rem", color: "#6b7280", margin: "0 0 2rem",
        }}>
          Enter your city, get a music mood.
        </p>

        <form onSubmit={handleSubmit} style={{ display: "flex", gap: 8, marginBottom: "1rem" }}>
          <input
            type="text" value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter your city..."
            style={{
              flex: 1, padding: "10px 14px", borderRadius: 10,
              border: "1px solid #2a2a3a", background: "#12121a",
              color: "#e8e8f0", fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.9rem", outline: "none",
            }}
          />
          <button
            type="submit" disabled={loading}
            style={{
              padding: "10px 18px", borderRadius: 10, border: "none",
              background: "#7c6af7", color: "#fff",
              fontFamily: "'Syne', sans-serif", fontWeight: 600,
              fontSize: "0.9rem", cursor: loading ? "not-allowed" : "pointer",
              opacity: loading ? 0.6 : 1, whiteSpace: "nowrap",
            }}
          >
            {loading ? "..." : "Get song →"}
          </button>
        </form>

        {error && (
          <p style={{ color: "#f87171", fontSize: "0.85rem", marginBottom: "1rem", fontFamily: "'DM Sans', sans-serif" }}>
            ⚠️ {error}
          </p>
        )}

        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
          {quickCities.map((c) => (
            <button key={c} onClick={() => setCity(c)} style={{
              padding: "5px 14px", borderRadius: 999,
              border: "1px solid #2a2a3a", background: "transparent",
              color: "#9ca3af", fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.8rem", cursor: "pointer",
            }}>
              {c}
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}
