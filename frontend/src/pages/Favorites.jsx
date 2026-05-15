import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const cardStyle = {
  background: "#1a1a26",
  border: "1px solid #2a2a3a",
  borderRadius: 14,
  padding: "14px 16px",
  display: "flex",
  alignItems: "center",
  gap: 12,
  marginBottom: 8,
  transition: "border-color 0.2s",
};

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios.get("http://localhost:3001/api/favorites")
      .then(res => setFavorites(res.data))
      .catch(() => setError("Couldn't load favorites. Is the server running?"))
      .finally(() => setLoading(false));
  }, []);

  const deleteFavorite = async (id) => {
    await axios.delete(`http://localhost:3001/api/favorites/${id}`);
    setFavorites(prev => prev.filter(f => f._id !== id));
  };

  return (
    <main style={{ maxWidth: 600, margin: "0 auto", padding: "2.5rem 1.5rem" }}>
      <p style={{
        fontFamily: "'Syne', sans-serif", fontSize: "0.7rem",
        fontWeight: 700, letterSpacing: "0.12em", color: "#7c6af7",
        textTransform: "uppercase", margin: "0 0 6px",
      }}>
        YOUR COLLECTION
      </p>
      <h1 style={{
        fontFamily: "'Syne', sans-serif", fontSize: "2rem",
        fontWeight: 800, color: "#fff", margin: "0 0 1.5rem",
      }}>
        Saved Tracks
      </h1>

      {loading && (
        <div style={{ textAlign: "center", padding: "3rem", color: "#6b7280" }}>Loading...</div>
      )}

      {error && (
        <div style={{ ...cardStyle, color: "#f87171", fontFamily: "'DM Sans', sans-serif" }}>{error}</div>
      )}

      {!loading && !error && favorites.length === 0 && (
        <div style={{ ...cardStyle, flexDirection: "column", padding: "3rem", textAlign: "center" }}>
          <p style={{ fontSize: "2.5rem", margin: "0 0 0.5rem" }}>🎵</p>
          <p style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, color: "#fff", fontSize: "1.1rem", margin: "0 0 0.5rem" }}>
            No saved tracks yet
          </p>
          <p style={{ color: "#6b7280", fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", margin: "0 0 1.5rem" }}>
            Search for your city and save tracks you love.
          </p>
          <Link to="/" style={{
            padding: "10px 20px", borderRadius: 10, background: "#7c6af7",
            color: "#fff", fontFamily: "'Syne', sans-serif", fontWeight: 600,
            textDecoration: "none", fontSize: "0.9rem",
          }}>
            Get Started →
          </Link>
        </div>
      )}

      {!loading && favorites.length > 0 && (
        <>
          {favorites.map((fav) => (
            <div key={fav._id} style={cardStyle}>
              {/* Emoji badge */}
              <div style={{
                width: 42, height: 42, borderRadius: 10,
                background: "#12121a", display: "flex",
                alignItems: "center", justifyContent: "center",
                fontSize: "1.3rem", flexShrink: 0,
                border: "1px solid #2a2a3a",
              }}>
                {fav.emoji}
              </div>

              {/* Info */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{
                  fontFamily: "'Syne', sans-serif", fontWeight: 700,
                  color: "#fff", fontSize: "0.95rem", margin: 0,
                  whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                }}>
                  {fav.title}
                </p>
                <p style={{
                  fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem",
                  color: "#6b7280", margin: "2px 0 0",
                }}>
                  {fav.artist} · {fav.city} · {fav.mood}
                </p>
              </div>

              {/* Actions */}
              <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
                <a
                  href={`https://www.youtube.com/results?search_query=${encodeURIComponent(fav.title + " " + fav.artist)}`}
                  target="_blank" rel="noopener noreferrer"
                  style={{
                    padding: "5px 10px", borderRadius: 8,
                    border: "1px solid #2a2a3a", color: "#9ca3af",
                    fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem",
                    textDecoration: "none", display: "flex", alignItems: "center", gap: 4,
                  }}
                >
                  ▶ Listen
                </a>
                <button onClick={() => deleteFavorite(fav._id)} style={{
                  padding: "5px 10px", borderRadius: 8,
                  border: "1px solid #3a1a1a", color: "#f87171",
                  background: "transparent", fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.78rem", cursor: "pointer",
                }}>
                  Remove
                </button>
              </div>
            </div>
          ))}

          {/* Footer count */}
          <div style={{
            marginTop: 12, padding: "10px 16px",
            background: "#12121a", borderRadius: 10,
            border: "1px solid #2a2a3a", textAlign: "center",
          }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", color: "#6b7280", margin: 0 }}>
              {favorites.length} track{favorites.length !== 1 ? "s" : ""} saved · data from MongoDB
            </p>
          </div>
        </>
      )}
    </main>
  );
}
