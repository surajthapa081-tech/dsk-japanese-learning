import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

function Header() {
  return (
    <header
      style={{
        background: "#BC002D",
        color: "white",
        padding: "12px 24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
      }}
    >
      <Link
        to="/"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "15px",
          textDecoration: "none",
          color: "white",
        }}
      >
        <img
          src={logo}
          alt="DSK Logo"
          style={{
            width: "55px",
            height: "55px",
            objectFit: "contain",
            background: "white",
            borderRadius: "50%",
            padding: "4px",
          }}
        />

        <div>
          <h2
            style={{
              margin: 0,
              fontSize: "22px",
            }}
          >
            🇯🇵 DSK Japanese Learning
          </h2>

          <p
            style={{
              margin: 0,
              fontSize: "13px",
              opacity: 0.9,
            }}
          >
            DSK Educational Consultancy
          </p>
        </div>
      </Link>

      <div>Version 1.0</div>
    </header>
  );
}

export default Header;