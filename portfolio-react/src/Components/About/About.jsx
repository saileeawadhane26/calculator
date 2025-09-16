import React from "react";
import "./About.css";
import theme_pattern from "../../assets/theme_pattern.svg";
import sailee from "../../assets/sailee.png";
const About = () => {
  return (
    <div className="about">
      <div className="about-title">
        <h1>About me</h1>
        <img src={theme_pattern} alt="" />
      </div>
      <div className="about-sections">
        <div className="about-left">
          <img src={sailee} alt="" />
        </div>
        <div className="about-right">
          <div className="about-para">
            <p>sayali</p>
            <p>
              Maharashtra State Eligibility Test (MH-SET) for Assistant
              Professor Accredited by U.G.C. & Conducted by. Savitribai Phule
              Pune University state Agency
            </p>
          </div>

          <div className="about-skills">
            <div className="about-skill">
              <p>HTML & CSS </p> <hr style={{ width: "70%" }} />
            </div>
            <div className="about-skill">
              <p>React JS</p> <hr style={{ width: "50%" }} />
            </div>
            <div className="about-skill">
              <p>JavaScript</p> <hr style={{ width: "50%" }} />
            </div>
            <div className="about-skill">
              <p>Next JS </p> <hr style={{ width: "40%" }} />{" "}
            </div>
          </div>
        </div>
      </div>
      <div className="about-achievements">
        <div className="about-achievement">
          <h1>Freshers</h1>
          <p>2 Internship Completed </p>
        </div>
        <hr />
      </div>
    </div>
  );
};

export default About;
