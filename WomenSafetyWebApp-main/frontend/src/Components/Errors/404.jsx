import React from "react";
import notFound from "../../images/notFound.png";
import Footer from "../Footer/Footer";
import Navbar from "../Navbar/Navbar";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <>
      <Navbar />
      <div className="text-center marginStyle py-5">
        <img
          src={notFound}
          alt="Page Not Found"
          className="img-fluid"
          style={{ maxWidth: "400px" }}
        />
        <h1 className="mt-4">
          <span className="text-danger fs-1">404</span>
          <br />
          Page Not Found
        </h1>
        <Link to="/" className="btn btn-primary mt-3">
          Go to Home
        </Link>
      </div>
      <Footer />
    </>
  );
};

export default NotFound;
