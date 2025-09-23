import React, { useEffect } from "react";
import "../styles/about.css";
import "../styles/features.css";
import Navbar from "../Components/Navbar/Navbar";
import Footer from "../Components/Footer/Footer";
import aboutImg from "../images/aboutUs.png";
import aboutImg2 from "../images/aboutUs2.png";

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Navbar />
      <section id="about" className="about_wrapper">
        <div className="container">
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
              <h2 className="about_title">Safe Siren is Here for Your Safety</h2>
              <p className="about_text" style={{ textAlign: "justify" }}>
                We ensure that each and every human being reaches home safely. 
                With advanced features like mail notifications, mobile messaging, 
                and live location sharing, we act as a trusted digital bodyguard.
              </p>
            </div>
            <div className="col-lg-7 text-center text-md-start">
              <img decoding="async" src={aboutImg} className="img-fluid" alt="About Safe Siren" />
            </div>
          </div>

          {/* Section 2 */}
          <div className="innovate my-5">
            <div className="row align-items-center">
              <div className="col-lg-6 px-5 text-center text-md-start mb-4 mb-lg-0">
                <img decoding="async" src={aboutImg2} className="img-fluid" alt="Reliable Source" />
              </div>
              <div className="col-lg-6 text-center text-lg-start">
                <p className="about_number">2</p>
                <h2 className="about_title">The Best Reliable Source</h2>
                <p className="about_text" style={{ textAlign: "justify" }}>
                  We're more than just a web app; we're your trusted partner in reaching home safely.
                </p>
                <div className="mt-4">
                  <a className="learn-more-btn btn-header" href="#contact">
                    Contact Us
                  </a>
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

export default About;
