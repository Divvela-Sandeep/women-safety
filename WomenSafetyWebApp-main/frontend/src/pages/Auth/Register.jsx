import React, { useEffect, useState } from "react";
import "../../styles/auth.css";
import { Link, useNavigate } from "react-router-dom";
import registerImg from "../../images/register.png";
import axios from "axios";
import toast from "react-hot-toast";

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    uname: "",
    email: "",
    phone: "",
    password: "",
    emergencyNo: "",
    emergencyMail: "",
    pincode: "",
  });
  const [loading, setLoading] = useState(false);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Validation functions
  const validateEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePhone = (num) =>
    /^\d{10,15}$/.test(num.replace(/\D/g, ""));
  const validatePincode = (pin) => /^\d{6}$/.test(pin);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { uname, email, phone, password, emergencyNo, emergencyMail, pincode } = form;

    // Validation
    if (!uname.trim()) return toast.error("Name is required");
    if (!email.trim() || !validateEmail(email)) return toast.error("Invalid Email");
    if (!phone.trim() || !validatePhone(phone)) return toast.error("Invalid Phone Number");
    if (!password) return toast.error("Password is required");
    if (!emergencyNo.trim() || !validatePhone(emergencyNo)) return toast.error("Invalid Emergency Number");
    if (phone === emergencyNo) return toast.error("Emergency Number must differ from Personal Number");
    if (!emergencyMail.trim() || !validateEmail(emergencyMail)) return toast.error("Invalid Emergency Email");
    if (email === emergencyMail) return toast.error("Emergency Email must differ from Personal Email");
    if (!pincode.trim() || !validatePincode(pincode)) return toast.error("Invalid Pincode");

    try {
      setLoading(true);
      const res = await axios.post(
        "https://womensecbackend.onrender.com/api/v1/users/register",
        { ...form }
      );
      toast.success("Registered Successfully");
      navigate("/login");
    } catch (err) {
      const message = err.response?.data?.message || err.message || "Registration failed";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="my-5">
      <div className="container d-flex justify-content-center align-items-center">
        <div className="row border rounded-5 p-3 bg-white shadow box-area reverseCol" style={{ maxWidth: 1000 }}>
          <div className="col-md-6 rounded-4 d-flex justify-content-center align-items-center flex-column left-box">
            <div className="featured-image mb-3 animateImg">
              <img src={registerImg} className="img-fluid mt-5" width={500} alt="Register" />
            </div>
          </div>

          <div className="col-md-6 right-box">
            <form onSubmit={handleSubmit} className="row align-items-center">
              <div className="header-text mb-2">
                <h2>Welcome</h2>
                <p>We are happy to have you here</p>
              </div>

              {["uname","email","phone","password","emergencyNo","emergencyMail","pincode"].map((field, idx) => (
                <div className="input-group d-flex align-items-center mb-3" key={idx}>
                  <input
                    name={field}
                    value={form[field]}
                    onChange={handleChange}
                    type={field.includes("password") ? "password" : field.includes("email") ? "email" : "text"}
                    className="form-control form-control-lg border-dark fs-6"
                    placeholder={field === "uname" ? "Full Name" :
                                 field === "phone" ? "Phone Number" :
                                 field === "password" ? "Password" :
                                 field === "emergencyNo" ? "Emergency Number" :
                                 field === "emergencyMail" ? "Emergency Email" :
                                 "Pincode"}
                  />
                </div>
              ))}

              <div className="d-flex flex-row align-items-center mt-4">
                <button
                  className="btn btn-lg text-white"
                  type="submit"
                  style={{ backgroundColor: "blueviolet", width: "100%" }}
                  disabled={loading}
                >
                  {loading ? "Registering..." : "Register"}
                </button>
              </div>

              <div className="d-flex flex-row align-items-center my-3">
                <Link to="/login" className="btn btn-outline-dark btn-lg btn-block" style={{ width: "100%" }}>
                  Login
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
