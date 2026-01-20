import { useState } from "react";
import "./Header.css";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      {/* Left: Logo */}
      <div className="header-left">
        <img src="/logo.png" alt="Company Logo" className="company-logo" />
      </div>

      {/* Center: Title */}
      <h1 className="header-title">Employee Management System</h1>

      {/* Right: User Avatar */}
      <div className="header-right">
        <div
          className="avatar"
          onClick={() => setOpen(!open)}
          title="User Profile"
        >
          S
        </div>

        {open && (
          <div className="profile-menu">
            <div className="profile-name">Owner</div>
            <button>Profile</button>
           
          </div>
        )}
      </div>
    </header>
  );
}
