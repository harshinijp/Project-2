import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  return (
    <nav style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "16px 32px", borderBottom: "1px solid #1f1f1f",
    }}>
      <Link to="/" style={{ fontWeight: 600, fontSize: "15px", color: "#fff", textDecoration: "none" }}>
        moodmusic
      </Link>
      <div style={{ display: "flex", gap: 24 }}>
        {[{ to: "/", label: "Home" }, { to: "/favorites", label: "Saved" }].map(l => (
          <Link key={l.to} to={l.to} style={{
            fontSize: "13px", textDecoration: "none",
            color: location.pathname === l.to ? "#fff" : "#666",
            fontWeight: location.pathname === l.to ? 500 : 400,
          }}>{l.label}</Link>
        ))}
      </div>
    </nav>
  );
}