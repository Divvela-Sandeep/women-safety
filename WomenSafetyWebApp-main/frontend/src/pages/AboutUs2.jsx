import React, { useEffect } from "react";
import "../styles/about.css";
import "../styles/features.css";
import Navbar from "../Components/Navbar/Navbar";
import Footer from "../Components/Footer/Footer";
import { Link } from "react-router-dom";
import aboutImg from "../images/aboutUs.png";
import aboutImg2 from "../images/aboutUs2.png";

const AboutUs2 = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Navbar />
      <section id="about" className="about_wrapper">
        <div className="container">
          {/* Header */}
          <div className="features_wrapper" style={{ marginTop: "-90px" }}>
            <div className="row">
              <div className="col-12 text-center">
                <p className="features_subtitle">Our Team for Your Safety</p>
                <h2 className="features_title">About Us</h2>
              </div>
            </div>
          </div>

          {/* Section 1 */}
          <div className="row align-items-center my-5">
            <div className="col-lg-5 text-center text-lg-start mb-4 mb-lg-0">
              <p className="about_number">1</p>
              <h2 className="about_title">
                Welcome to Safe Siren: Empowering Women, Ensuring Safety
              </h2>
              <p className="about_text" style={{ textAlign: "justify" }}>
                At Safe Siren, we are dedicated to creating a safer world for
                women. Our journey began with a simple yet powerful idea — to
                provide women with a tool that empowers them to feel secure and
                confident in any situation. We understand the unique challenges
                women face and are committed to using technology to address
                them head-on.
              </p>
            </div>
            <div className="col-lg-7 text-center text-md-start">
              <img decoding="async" src={aboutImg} className="img-fluid" alt="Safe Siren Overview" />
            </div>
          </div>

          {/* Section 2 */}
          <div className="innovate my-5">
            <div className="row align-items-center">
              <div className="col-lg-6 px-5 text-center text-md-start mb-4 mb-lg-0">
                <img decoding="async" src={aboutImg2} className="img-fluid" alt="Why Safe Siren" />
              </div>
              <div className="col-lg-6 text-center text-lg-start">
                <p className="about_number">2</p>
                <h2 className="about_title">Why Safe Siren?</h2>
                <p className="about_text" style={{ textAlign: "justify" }}>
                  <strong>Safety in Your Hands:</strong> We put safety in your hands with a user-friendly mobile application designed to be your personal guardian. Whether you're walking alone at night, traveling to a new city, or just want to ensure your safety, our app is here for you.
                  <br />
                  <strong>Real-time Alerts:</strong> Our app offers real-time location sharing and emergency alert features, allowing you to instantly notify trusted contacts and authorities in case of an emergency.
                </p>
                <div className="mt-4">
                  <Link to="/contact" className="learn-more-btn btn-header">
                    Contact Us
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default AboutUs2;
