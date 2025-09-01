import React, { useState } from "react";
import "./index.css";
import { FaBars, FaTimes, FaSearch, FaUser, FaShoppingBag } from "react-icons/fa";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      {/* Left links */}
      <div className="nav-links left">
        <a href="/">Shop</a>
        <a href="/">Explore</a>
      </div>

      {/* Logo in center */}
      <div className="logo">
        <img
          src="https://i.postimg.cc/SQCLBHs8/Screenshot-2025-08-30-162532.png"
          alt="logo"
        />
      </div>

      {/* Right links + icons */}
      <div className={`nav-links right ${open ? "open" : ""}`}>
        <a href="/">Rewards</a>
        <a href="/">Contact</a>
        <FaSearch className="icon" />
        <FaUser className="icon" />
        <FaShoppingBag className="icon" />
      </div>

      {/* Mobile menu icon */}
      <div className="menu-icon" onClick={() => setOpen(!open)}>
        {open ? <FaTimes /> : <FaBars />}
      </div>
    </nav>
  );
}