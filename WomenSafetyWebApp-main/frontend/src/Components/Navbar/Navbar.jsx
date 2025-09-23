import React, { useEffect, useState } from "react";
import { BiMenuAltRight } from "react-icons/bi";
import logo from "../../images/logo.png";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import "../../styles/navbar.css";
import { useAuth } from "../../context/auth";

const Navbar = () => {
  const [auth, setAuth] = useAuth();
  const navigate = useNavigate();
  const [color, setColor] = useState(false);

  const handleLogout = () => {
    setAuth({ ...auth, user: null, token: "" });
    localStorage.removeItem("auth");
    toast.success("Logged Out Successfully");
    navigate("/login");
  };

  const changeColor = () => {
    setColor(window.scrollY >= 90);
  };

  useEffect(() => {
    window.addEventListener("scroll", changeColor);
    return () => window.removeEventListener("scroll", changeColor);
  }, []);

  useEffect(() => {
    const navLinks = document.querySelectorAll(".nav-link");
    const navCollapse = document.querySelector(".navbar-collapse.collapse");

    const handleNavClick = () => {
      navCollapse.classList.remove("show");
    };

    navLinks.forEach((link) => link.addEventListener("click", handleNavClick));
    return () =>
      navLinks.forEach((link) =>
        link.removeEventListener("click", handleNavClick)
      );
  }, []);

  const guestLinks = (
    <>
      <Link to="/login" className="nav-link learn-more-btn btn-extra-header">
        Login
      </Link>
      <Link to="/register" className="nav-link learn-more-btn">
        Register
      </Link>
    </>
  );

  const userLinks = (
    <>
      <Link
        to={
          auth?.user?.role === 1
            ? "/dashboard"
            : "/dashboard/profile"
        }
        className="nav-link learn-more-btn"
      >
        {auth?.user?.role === 1 ? "Dashboard" : "Profile"}
      </Link>
      <span
        onClick={handleLogout}
        className="nav-link learn-more-btn-logout"
        style={{ cursor: "pointer" }}
      >
        Logout
      </span>
    </>
  );

  return (
    <header className="header_wrapper">
      <nav
        className={`navbar navbar-expand-lg fixed-top ${
          color ? "navbar-scrolled" : ""
        }`}
      >
        <div className="container-fluid mx-3">
          <Link to="/">
            <img src={logo} style={{ width: "130px" }} alt="SAFE SIREN" />
          </Link>
          <button
            className="navbar-toggler pe-0"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <BiMenuAltRight size={35} />
          </button>
          <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
            <ul className="navbar-nav menu-navbar-nav">
              <Link to="/" className="nav-item">
                <a className="nav-link">Home</a>
              </Link>
              <Link to="/about" className="nav-item">
                <a className="nav-link">About Us</a>
              </Link>
              <Link to="/contact" className="nav-item">
                <a className="nav-link">Contact Us</a>
              </Link>
              <Link to="/report" className="nav-item">
                <a className="nav-link">Report Incident</a>
              </Link>
            </ul>
            <ul className="mt-2 text-center">
              {auth?.user ? userLinks : guestLinks}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
