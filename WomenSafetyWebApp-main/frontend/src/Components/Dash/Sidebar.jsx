import React from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../../context/auth";
import { RiAdminLine } from "react-icons/ri";
import "../../styles/Sidebar.css";

const Sidebar = () => {
  const [auth, setAuth] = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    setAuth({ ...auth, user: null, token: "" });
    localStorage.removeItem("auth");
    toast.success("Logged Out Successfully");
    navigate("/login");
  };

  return (
    <div style={{ zIndex: 999 }}>
      {/* Desktop Sidebar */}
      <aside className="sidebar-desktop d-flex flex-column flex-shrink-0 p-3 text-white bg-dark vh-100" style={{ width: 280 }}>
        <Link to="/" className="nav-link text-white mb-3 d-flex align-items-center">
          <RiAdminLine size={25} className="mx-1" /> Admin Dashboard
        </Link>
        <ul className="nav nav-pills flex-column mb-auto">
          <li className="nav-item">
            <Link to="/" className="nav-link text-white">
              <i className="fa-solid fa-house mx-2"></i> Home
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/dashboard" className="nav-link text-white">
              <i className="fa-solid fa-tower-broadcast mx-2"></i> Emergency Alert
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/incident" className="nav-link text-white">
              <i className="fa-regular fa-flag mx-2"></i> Incident Report
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/closedreport" className="nav-link text-white">
              <i className="fa-solid fa-folder-closed mx-2"></i> Closed Reports
            </Link>
          </li>
        </ul>
        <hr />
        <div className="text-center">
          <button onClick={handleLogout} className="btn btn-danger w-75">
            Logout
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      <nav className="sidebar-mobile bg-white d-flex justify-content-around p-2 fixed-bottom">
        <Link to="/" className="nav-linkt text-center">
          <i className="fa-solid fa-house"></i>
          <span>Home</span>
        </Link>
        <Link to="/dashboard" className="nav-linkt text-center">
          <i className="fa-solid fa-tower-broadcast"></i>
          <span>Emergency</span>
        </Link>
        <Link to="/incident" className="nav-linkt text-center">
          <i className="fa-regular fa-flag"></i>
          <span>Incident</span>
        </Link>
        <Link to="/closedreport" className="nav-linkt text-center">
          <i className="fa-solid fa-folder-closed"></i>
          <span>Closed</span>
        </Link>
        <button onClick={handleLogout} className="nav-linkt text-center btn-logout">
          <i className="fa-solid fa-arrow-right-from-bracket"></i>
          <span>Logout</span>
        </button>
      </nav>
    </div>
  );
};

export default Sidebar;
