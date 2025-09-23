import React from "react";
import toast from "react-hot-toast";
import "../styles/ContactUs.css"; // Optional: add your styles

const ContactUs = () => {
  const handleSubmit = () => {
    toast.success("Email Sent Successfully");
  };

  return (
    <div className="container marginStyle">
      <div className="row d-flex justify-content-center align-items-center">
        <div className="col-md-8 border rounded-5 p-3 bg-white shadow box-area">
          <form
            className="right-box"
            action="https://formspree.io/f/mzbqpgzj"
            method="POST"
            onSubmit={handleSubmit}
          >
            <div className="row align-items-center">
              <div className="header-text mb-4 text-center">
                <h2>Contact Us</h2>
                <p>We are here to help, available 24/7</p>
              </div>

              <div className="input-group d-flex align-items-center mb-3">
                <input
                  type="email"
                  name="email"
                  className="form-control form-control-lg border-dark fs-6"
                  placeholder="Enter your Email"
                  required
                />
              </div>

              <div className="input-group d-flex align-items-center mb-3">
                <input
                  type="text"
                  name="fullName"
                  className="form-control form-control-lg border-dark fs-6"
                  placeholder="Enter your Full Name"
                  required
                />
              </div>

              <div className="input-group d-flex align-items-center mb-3">
                <input
                  type="text"
                  name="subject"
                  className="form-control form-control-lg border-dark fs-6"
                  placeholder="Enter Subject"
                  required
                />
              </div>

              <div className="input-group d-flex align-items-center mb-3">
                <textarea
                  name="message"
                  className="form-control form-control-lg border-dark fs-6"
                  placeholder="Enter your Message"
                  required
                  rows={4}
                />
              </div>

              <div className="d-flex align-items-center my-3">
                <button
                  type="submit"
                  className="btn text-white btn-lg btn-block"
                  style={{ width: "100%", backgroundColor: "blueviolet" }}
                >
                  Submit Mail
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
