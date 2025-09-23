import React, { useState, useEffect } from "react";
import Sidebar from "../Components/Dash/Sidebar";
import axios from "axios";

const Dashboard = () => {
  const [incidentreport, setincidentreport] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const getAllIncident = async () => {
    try {
      const { data } = await axios.get(
        "https://womensecbackend.onrender.com/api/v1/incidents"
      );
      if (data) setincidentreport(data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getAllIncident();
    window.scrollTo(0, 0);
  }, []);

  const filteredReports = incidentreport.filter((p) =>
    p.uname.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.pincode.includes(searchTerm)
  );

  return (
    <div className="d-flex justify-content-start">
      <Sidebar />
      <div className="container table-responsive mx-3">
        <div className="features_wrapper" style={{ marginTop: "-50px" }}>
          <div className="row">
            <div className="col-12 text-center">
              <p className="features_subtitle">Latest Women Incident Reported !</p>
              <h2 className="features_title">Women Incident Data</h2>
            </div>
          </div>
        </div>

        <div className="mb-3 mt-3">
          <input
            type="text"
            className="form-control"
            placeholder="Search by Name, Address or Pincode"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <table className="table table-striped table-bordered table-hover" style={{ marginTop: "-50px" }}>
          <thead className="table-dark text-center">
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Report</th>
              <th scope="col">Address</th>
              <th scope="col">Pincode</th>
            </tr>
          </thead>
          <tbody className="text-center">
            {filteredReports.length === 0 ? (
              <tr>
                <td colSpan="4">No incident reports found</td>
              </tr>
            ) : (
              filteredReports.map((p) => (
                <tr key={p._id || p.uname}>
                  <th scope="row">{p.uname}</th>
                  <td>{p.report}</td>
                  <td>{p.address}</td>
                  <td>{p.pincode}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
