import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header
      style={{
        background: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "12px 32px",
        borderBottom: "1px solid #eee",
      }}
    >
      <Link to="/" style={{ display: "flex", alignItems: "center", textDecoration: "none" }}>
        <h2 style={{ color: "#8b6f47", margin: 0, fontWeight: "bold" }}>DDBB 빵집</h2>
      </Link>
      <Link
        to="/guide"
        style={{
          color: "#222",
          textDecoration: "none",
          fontWeight: 500,
          fontSize: 16,
        }}
      >
        이용가이드
      </Link>
    </header>
  );
};

export default Header;

