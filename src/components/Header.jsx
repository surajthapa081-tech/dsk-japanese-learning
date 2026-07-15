import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

function Header() {
  return (
    <header
      style={{
        background: "#BC002D",
        color: "#fff",
        padding: "14px 36px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 6px 18px rgba(0,0,0,.15)",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <Link
        to="/"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "18px",
          textDecoration: "none",
          color: "inherit",
        }}
      >
        <img
          src={logo}
          alt="DSK Logo"
          style={{
            width: 60,
            height: 60,
            background: "#fff",
            borderRadius: "50%",
            padding: 5,
            boxShadow: "0 4px 10px rgba(0,0,0,.25)",
          }}
        />

        <div>
          <h1
            style={{
              margin: 0,
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: ".5px",
            }}
          >
            🇯🇵 DSK Japanese Learning
          </h1>

          <p
            style={{
              marginTop: 4,
              marginBottom: 0,
              fontSize: 14,
              opacity: .9,
            }}
          >
            DSK Educational Consultancy
          </p>
        </div>
      </Link>

      <div
        style={{
          background: "rgba(255,255,255,.15)",
          padding: "8px 18px",
          borderRadius: 30,
          fontWeight: 600,
          fontSize: 14,
        }}
      >
        Version 1.0
      </div>
    </header>
  );
}

export default Header;