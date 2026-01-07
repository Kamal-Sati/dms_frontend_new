import { NavLink } from "react-router-dom";

export default function Sidebar({ open }) {
  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <aside className={`sidebar ${open ? "open" : ""}`}>
      <h2>DMS Panel</h2>
      <nav>
        <NavLink to="/admin/dashboard">Dashboard</NavLink>
        <NavLink to="/admin/distributors">Distributor List</NavLink>
         <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </nav>
    </aside>
  );
}
