import { useState } from "react";

export default function Header({ toggle }) {
  const user = JSON.parse(localStorage.getItem("user"));
  const [menu, setMenu] = useState(false);

  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <header className="header">
      <button className="menu-btn" onClick={toggle}>☰</button>

      <div className="profile" onClick={() => setMenu(!menu)}>
        <div className="avatar">{user?.name?.[0]}</div>
        <span>{user?.name}</span>

        {menu && (
          <div className="profile-menu">
            <button onClick={logout}>Logout</button>
          </div>
        )}
      </div>
    </header>
  );
}
