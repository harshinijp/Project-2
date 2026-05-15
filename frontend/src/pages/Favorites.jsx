import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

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

  const btnBase = { padding: "4px 10px", borderRadius: 6, fontSize: "0.75rem", cursor: "pointer", border: "1px solid #2a2a2a", background: "transparent", color: "#666" };

  return (
    <main style={{ maxWidth: 560, margin: "0 auto", padding: "2rem 1.5rem" }}>
      <p style={{ fontSize: "0.7rem", color: "#5b4fd4", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 6 }}>Your Collection</p>
      <h1 style={{ fontSize: "1.8rem", fontWeight: 700, color: "#fff", marginBottom: "1.5rem" }}>Saved Tracks</h1>

      {loading && <p style={{ color: "#555", fontSize: "0.9rem" }}>Loading...</p>}
      {error && <p style={{ color: "#f87171", fontSize: "0.9rem" }}>{error}</p>}

      {!loading && !error && favorites.length === 0 && (
        <div style={{ padding: "3rem", textAlign: "center", border: "1px solid #1f1f1f", borderRadius: 12 }}>
          <p style={{ fontSize: "1.5rem", marginBottom: 8 }}>🎵</p>
          <p style={{ color: "#fff", fontWeight: 500, marginBottom: 6 }}>No saved tracks yet</p>
          <p style={{ color: "#555", fontSize: "0.85rem", marginBottom: 16 }}>Search for your city and save tracks you love.</p>
          <Link to="/" style={{ padding: "8px 16px", borderRadius: 8, background: "#5b4fd4", color: "#fff", textDecoration: "none", fontSize: "0.85rem", fontWeight: 500 }}>
            Get Started →
          </Link>
        </div>
      )}

      {!loading && favorites.map(fav => (
        <div key={fav._id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 14px", background: "#111", border: "1px solid #1f1f1f", borderRadius: 10, marginBottom: 5 }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, background: "#1a1a1a", border: "1px solid #222", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.1rem", flexShrink: 0 }}>
            {fav.emoji}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontSize: "0.9rem", fontWeight: 500, color: "#fff", margin: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{fav.title}</p>
            <p style={{ fontSize: "0.78rem", color: "#555", margin: "2px 0 0" }}>{fav.artist} · {fav.city} · {fav.mood}</p>
          </div>
          <div style={{ display: "flex", gap: 5, flexShrink: 0 }}>
            <a href={`https://www.youtube.com/results?search_query=${encodeURIComponent(fav.title + " " + fav.artist)}`} target="_blank" rel="noopener noreferrer"
              style={{ ...btnBase, textDecoration: "none" }}>▶ Listen</a>
            <button onClick={() => deleteFavorite(fav._id)} style={{ ...btnBase, color: "#f87171", borderColor: "#2a1a1a" }}>Remove</button>
          </div>
        </div>
      ))}
    </main>
  );
}