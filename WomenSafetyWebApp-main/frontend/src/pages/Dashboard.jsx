import React, { useEffect, useState } from "react";
import Sidebar from "../Components/Dash/Sidebar";
import axios from "axios";
import toast from "react-hot-toast";

const Dashboard = () => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch closed alerts from backend
  const fetchClosedAlerts = async () => {
    try {
      const res = await axios.get(
        "https://womensecbackend.onrender.com/api/v1/users/closed-alerts"
      );
      setAlerts(res.data); // assuming response is an array of alert objects
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch closed alerts");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClosedAlerts();
  }, []);

  return (
    <div className="d-flex justify-content-start">
      <Sidebar />
      <div className="container table-responsive mx-3">
        <div className="features_wrapper" style={{ marginTop: "-50px" }}>
          <div className="row">
            <div className="col-12 text-center">
              <p className="features_subtitle">Latest Women Closed Alert!</p>
              <h2 className="features_title">Women Closed Data</h2>
            </div>
          </div>
        </div>

        {loading ? (
          <p className="text-center mt-4">Loading alerts...</p>
        ) : alerts.length === 0 ? (
          <p className="text-center mt-4">No closed alerts found.</p>
        ) : (
          <table className="table table-striped table-bordered table-hover mt-3">
            <thead className="table-dark text-center">
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Report</th>
                <th scope="col">Address</th>
                <th scope="col">Pincode</th>
              </tr>
            </thead>
            <tbody className="text-center">
              {alerts.map((alert, index) => (
                <tr key={index}>
                  <th scope="row">{alert.name}</th>
                  <td>{alert.report}</td>
                  <td>{alert.address}</td>
                  <td>{alert.pincode}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
