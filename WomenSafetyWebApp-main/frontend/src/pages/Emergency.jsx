import React, { useState, useEffect } from "react";
import "../styles/Emergency.css";
import { PiSirenBold } from "react-icons/pi";
import Parallelx from "../Components/Parallelx";
import Navbar from "../Components/Navbar/Navbar";
import Footer from "../Components/Footer/Footer";
import { useAuth } from "../context/auth";
import toast from "react-hot-toast";

const Emergency = () => {
  const [isButtonDisabled, setIsButtonDisabled] = useState(false);
  const [lat, setLat] = useState("");
  const [long, setLong] = useState("");
  const [auth] = useAuth();

  const handleSubmit = async () => {
    if (!lat || !long) {
      toast.error("Location not available yet!");
      return;
    }

    setIsButtonDisabled(true);
    try {
      const payload = { userId: auth?.user._id, lat, long };
      const res = await fetch(
        "https://womensecbackend.onrender.com/api/v1/emergency/emergencypressed",
        {
          method: "POST",
          body: JSON.stringify(payload),
          headers: { "Content-Type": "application/json" },
        }
      );

      if (res.status === 200) {
        toast.success("SOS SENT SUCCESSFULLY");
      } else {
        toast.error("SOS FAILED");
        setIsButtonDisabled(false);
      }
    } catch (e) {
      console.error(e);
      toast.error("Something went wrong");
      setIsButtonDisabled(false);
    }
  };

  const showPosition = (position) => {
    setLat(position.coords.latitude);
    setLong(position.coords.longitude);
  };

  const handleLocationError = (error) => {
    console.error(error);
    toast.error("Failed to get location");
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(showPosition, handleLocationError);
    } else {
      toast.error("Geolocation is not supported by this browser");
    }
  }, []);

  return (
    <>
      <Navbar />
      <div className="heightRes">
        <section className="banner_wrapper">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-md-12 my-5 text-center">
                <p className="banner-subtitle">Your Safety our Priority</p>
                <h1 className="banner-title mb-5">
                  Help us bring <span>Women Safety</span> to Reality with us
                </h1>
                <button
                  className="button-30"
                  onClick={handleSubmit}
                  disabled={isButtonDisabled}
                  type="button"
                >
                  <PiSirenBold size={200} className="text-white" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Parallelx />
      <Footer />
    </>
  );
};

export default Emergency;
