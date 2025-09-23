import React, { useEffect, useState } from "react";
import "../styles/Profile.css";
import Navbar from "../Components/Navbar/Navbar";
import Footer from "../Components/Footer/Footer";
import { useAuth } from "../context/auth";
import toast from "react-hot-toast";
import axios from "axios";

const Profile = () => {
  const [auth, setAuth] = useAuth();
  const [formData, setFormData] = useState({
    uname: "",
    email: "",
    phoneNo: "",
    address: "",
    pinCode: "",
    emergencyMail: "",
    emergencyNo: "",
    extraEmail1: "",
    extraEmail2: "",
    extraPhone1: "",
    extraPhone2: "",
  });

  useEffect(() => {
    if (auth?.user) {
      setFormData({
        uname: auth.user.uname || "",
        email: auth.user.email || "",
        phoneNo: auth.user.phoneNo || "",
        address: auth.user.address || "",
        pinCode: auth.user.pinCode || "",
        emergencyMail: auth.user.emergencyMail || "",
        emergencyNo: auth.user.emergencyNo || "",
        extraEmail1: auth.user.extraEmail1 || "",
        extraEmail2: auth.user.extraEmail2 || "",
        extraPhone1: auth.user.extraPhone1 || "",
        extraPhone2: auth.user.extraPhone2 || "",
      });
    }
    window.scrollTo(0, 0);
  }, [auth?.user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.put(
        "https://womensecbackend.onrender.com/api/v1/users/update",
        { uid: auth.user._id, ...formData }
      );

      if (data?.error) {
        toast.error(data.error);
      } else {
        // Update auth context and localStorage
        const updatedUser = data.updatedUser;
        setAuth({ ...auth, user: updatedUser });
        const ls = JSON.parse(localStorage.getItem("auth") || "{}");
        ls.user = updatedUser;
        localStorage.setItem("auth", JSON.stringify(ls));

        toast.success("Profile Updated Successfully");
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong!");
    }
  };

  return (
    <>
      <Navbar />
      <div className="container marginStyle">
        <div className="main-body">
          <div className="row gutters-sm">
            {/* Left Card */}
            <div className="col-md-4 mb-3">
              <div className="card">
                <div className="card-body text-center">
                  <img
                    src="https://bootdey.com/img/Content/avatar/avatar7.png"
                    alt="User"
                    className="rounded-circle mb-3"
                    width={150}
                  />
                  <h4>{auth?.user?.uname}</h4>
                  <p className="text-muted font-size-sm">
                    Pincode: {auth?.user?.pinCode}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Card */}
            <div className="col-md-8">
              <div className="card mb-3">
                <div className="card-body">
                  <form onSubmit={handleSubmit}>
                    {/* Name & Email */}
                    <div className="row mb-3">
                      <div className="col-sm-3">
                        <h6 className="mb-0">Full Name</h6>
                      </div>
                      <div className="col-sm-9">
                        <input
                          type="text"
                          name="uname"
                          value={formData.uname}
                          onChange={handleChange}
                          className="form-control"
                          required
                        />
                      </div>
                    </div>

                    <div className="row mb-3">
                      <div className="col-sm-3">
                        <h6 className="mb-0">Email</h6>
                      </div>
                      <div className="col-sm-9">
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className="form-control"
                          required
                        />
                      </div>
                    </div>

                    {/* Emergency Emails */}
                    {["emergencyMail", "extraEmail1", "extraEmail2"].map(
                      (field, idx) => (
                        <div className="row mb-3" key={field}>
                          <div className="col-sm-3">
                            <h6 className="mb-0">
                              {idx === 0
                                ? "Emergency Email"
                                : `Emergency Email ${idx + 1}`}
                            </h6>
                          </div>
                          <div className="col-sm-9">
                            <input
                              type="email"
                              name={field}
                              value={formData[field]}
                              onChange={handleChange}
                              className="form-control"
                            />
                          </div>
                        </div>
                      )
                    )}

                    {/* Phones */}
                    {[
                      { field: "phoneNo", label: "Phone" },
                      { field: "emergencyNo", label: "Emergency Phone 1" },
                      { field: "extraPhone1", label: "Emergency Phone 2" },
                      { field: "extraPhone2", label: "Emergency Phone 3" },
                    ].map(({ field, label }) => (
                      <div className="row mb-3" key={field}>
                        <div className="col-sm-3">
                          <h6 className="mb-0">{label}</h6>
                        </div>
                        <div className="col-sm-9">
                          <input
                            type="tel"
                            name={field}
                            value={formData[field]}
                            onChange={handleChange}
                            className="form-control"
                          />
                        </div>
                      </div>
                    ))}

                    {/* Address & Pincode */}
                    <div className="row mb-3">
                      <div className="col-sm-3">
                        <h6 className="mb-0">Address</h6>
                      </div>
                      <div className="col-sm-9">
                        <input
                          type="text"
                          name="address"
                          value={formData.address}
                          onChange={handleChange}
                          className="form-control"
                        />
                      </div>
                    </div>

                    <div className="row mb-3">
                      <div className="col-sm-3">
                        <h6 className="mb-0">Pincode</h6>
                      </div>
                      <div className="col-sm-9">
                        <input
                          type="text"
                          name="pinCode"
                          value={formData.pinCode}
                          onChange={handleChange}
                          className="form-control"
                        />
                      </div>
                    </div>

                    <div className="row">
                      <div className="col-sm-12">
                        <button type="submit" className="btn btn-outline-dark">
                          Update Profile
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Profile;
