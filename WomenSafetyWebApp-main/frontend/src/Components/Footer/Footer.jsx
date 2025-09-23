import React from "react";
import "../../styles/footer.css";
import { BsLinkedin, BsGithub } from "react-icons/bs";
import logo from "../../images/logo.png";
import { useAuth } from "../../context/auth";

const Footer = () => {
  const [auth] = useAuth();

  return (
    <section id="contact" className="footer_wrapper">
      <div className="container">
        <div className="row">
          {/* Logo and About */}
          <div className="col-lg-5 footer_logo mb-4 mb-lg-0">
            <img decoding="async" src={logo} width={150} alt="SAFE SIREN Logo" />
            <p className="footer_text" style={{ textAlign: "justify" }}>
              At SAFE SIREN, we're dedicated to creating a secure platform for women's safety, and we give our best at what we do.
            </p>
          </div>

          {/* Contact Info */}
          <div className="col-lg-4 px-lg-5 mb-4 mb-lg-0">
            <h3 className="footer_title">Contact</h3>
            <p className="footer_text">
              <a href="mailto:dodiyameet041@gmail.com">dodiyameet041@gmail.com</a>
              <br />
              <span className="footer-address">
                K.T Marg, Vidyavardhini's College of Engineering and Technology,
                <br />
                Vasai, Maharashtra, India
              </span>
            </p>
          </div>

          {/* Social Media */}
          <div className="col-lg-3 mb-4 mb-lg-0">
            <h3 className="footer_title">Social Media</h3>
            <p>
              <a
                href="https://www.linkedin.com/in/meetdodiya/"
                className="footer_social_media_icon"
                style={{ color: "white" }}
              >
                <BsLinkedin size={25} />
              </a>
              <a
                href="https://github.com/MeetDOD"
                className="footer_social_media_icon"
                style={{ color: "white" }}
              >
                <BsGithub size={25} />
              </a>
            </p>
          </div>

          {/* Footer Credits */}
          <div className="col-12 footer_credits text-center">
            <span>
              © 2023 <a href="/">SAFE SIREN</a>™. All Rights Reserved.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Footer;
