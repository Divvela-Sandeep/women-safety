import React from "react";
import "../styles/features.css";
import search from "../gifs/search.gif";
import puzzle from "../gifs/puzzle.gif";
import statis from "../gifs/statis.gif";
import noti from "../gifs/noti.gif";
import rock from "../gifs/rock.gif";
import proct from "../gifs/proct.gif";

const featureList = [
  {
    img: search,
    title: "Emergency Mail Alert",
    desc: "We take your security seriously, and that's why we've implemented Mailing systems. Your information is safeguarded with the latest encryption technology, ensuring your Safety and security. Allowing users to track loved ones!",
  },
  {
    img: puzzle,
    title: "Emergency Service Support",
    desc: "Get ready to explore every angle, every detail, and every curve of Security. Get email and mobile notification when a person is in danger by just one tap and all SOS will be sent with precise locations.",
  },
  {
    img: statis,
    title: "Incident Reporting",
    desc: "We take your community seriously, and that's why we've implemented Incident reporting for the community. Your details and information are safeguarded with the latest encryption technology.",
  },
  {
    img: noti,
    title: "Live Location",
    desc: "With the help of the latest technology and devices available widely in the market, we use live location to track the victim and safeguard them from unnecessary threats.",
  },
  {
    img: rock,
    title: "Emergency Chat",
    desc: "When there is an emergency, you need help in every way possible. Our operators, connected with government officials, will connect you and help you get out of that situation.",
  },
  {
    img: proct,
    title: "Mail Services",
    desc: "Get email notifications to explore every angle and detail of the app. Mail services prompt you when your loved ones are in danger.",
  },
];

const Features = () => {
  return (
    <section id="features" className="features_wrapper">
      <div className="container">
        <div className="row">
          <div className="col-12 text-center mb-5">
            <p className="features_subtitle">Feature-Packed Driving</p>
            <h2 className="features_title">Our Automated Features</h2>
          </div>
        </div>

        <div className="row">
          {featureList.map((feature, index) => (
            <div key={index} className="col-lg-4 col-sm-6 mb-5">
              <div
                className={`ft-${index % 2 === 0 ? "1" : "2"} text-center header-img-section`}
              >
                <img src={feature.img} width={150} alt={feature.title} />
                <h3 className="mt-4">{feature.title}</h3>
                <p className="features_text" style={{ textAlign: "justify" }}>
                  {feature.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
