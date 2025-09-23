import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import Navbar from "../Components/Navbar/Navbar";
import Footer from "../Components/Footer/Footer";
import reports from "../images/report.png";

const Report = () => {
  const [report, setReport] = useState("");
  const [pincodeOfIncident, setPincodeOfIncident] = useState("");
  const [address, setAddress] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!report.trim()) return toast.error("Report is Required!");
    if (!pincodeOfIncident.trim()) return toast.error("PinCode is Required!");
    if (!address.trim()) return toast.error("Address is Required!");

    try {
      const res = await axios.post(
        "https://womensecbackend.onrender.com/api/v1/incidents",
        { report, pincodeOfIncident, address }
      );

      if (res.status === 201) {
        toast.success("Incident Reported Successfully");
        setReport("");
        setPincodeOfIncident("");
        setAddress("");
      }
    } catch (err) {
      console.error(err);
      toast.error("Error in Sending Report");
    }
  };

  return (
    <>
      <Navbar />
      <div className="marginStyle">
        <div className="container d-flex justify-content-center align-items-center">
          <div className="row border rounded-5 p-3 bg-white shadow box-area reverseCol">
            {/* Left Image */}
            <div className="col-md-6 rounded-4 d-flex justify-content-center align-items-center flex-column left-box">
              <div className="featured-image mb-3 animateImg">
                <img src={reports} className="img-fluid" alt="Incident" />
              </div>
            </div>

            {/* Right Form */}
            <div className="col-md-6 right-box">
              <form onSubmit={handleSubmit}>
                <div className="header-text mb-4">
                  <h2>Incident Report</h2>
                  <p>We use your incident report to take appropriate action!</p>
                </div>

                <div className="mb-3">
                  <input
                    type="number"
                    value={pincodeOfIncident}
                    onChange={(e) => setPincodeOfIncident(e.target.value)}
                    className="form-control form-control-lg border-dark fs-6 mb-3"
                    placeholder="Enter the PinCode of the Incident"
                    required
                  />
                  <textarea
                    rows={3}
                    value={report}
                    onChange={(e) => setReport(e.target.value)}
                    className="form-control form-control-lg border-dark fs-6 mb-3"
                    placeholder="Write the Report of the Incident"
                    required
                  />
                  <textarea
                    rows={3}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="form-control form-control-lg border-dark fs-6 mb-3"
                    placeholder="Enter the Address of the Incident"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn text-white btn-lg btn-block"
                  style={{ width: "100%", backgroundColor: "blueviolet" }}
                >
                  Submit Incident
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Report;
