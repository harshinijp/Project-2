import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  return (
    <nav style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "14px 24px",
      borderBottom: "1px solid #1e1e2e",
      background: "#0a0a0f",
    }}>
      <Link to="/" style={{
        fontFamily: "'Syne', sans-serif", fontWeight: 800,
        fontSize: "1rem", color: "#fff", textDecoration: "none",
        letterSpacing: "-0.01em",
      }}>
        moodmusic
      </Link>

      <div style={{ display: "flex", gap: 20 }}>
        {[{ to: "/", label: "Home" }, { to: "/favorites", label: "Saved" }].map(link => (
          <Link key={link.to} to={link.to} style={{
            fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem",
            textDecoration: "none",
            color: location.pathname === link.to ? "#fff" : "#6b7280",
            fontWeight: location.pathname === link.to ? 500 : 400,
          }}>
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
