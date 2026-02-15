import React from 'react';
import './Navbar.css';
import { FiMail } from 'react-icons/fi';

function Navbar() {
  return (
    <>
      <div className="vintage-header-strip">
        <span className="vintage-stamp">✉</span>
        <span className="vintage-text">EST. 2026 • HANDCRAFTED WITH LOVE</span>
        <span className="vintage-stamp">✉</span>
      </div>
      <nav className="navbar-vintage">
        <div className="navbar-content">
          <div className="logo-vintage">
            <FiMail className="logo-icon" />
            <div className="logo-text-container">
              <span className="logo-text">Vintage Postcard Studio</span>
              <span className="logo-subtitle">Timeless Memories</span>
            </div>
          </div>
          <div className="navbar-tagline">Create Your Memories, One Postcard at a Time</div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
