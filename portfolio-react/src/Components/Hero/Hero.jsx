import "./Hero.css";
import React from "react";
import sailee from "../../assets/sailee.png";

const Hero = () => {
  return (
    <div className="hero">
      <img src={sailee} alt="" />
      <h1>
        <span>I'm Saylee Awadhane,</span> frontend developer based in Nagpur.
      </h1>
      <p>
        I am a Fresher frontend developer , completed my 6 months internship
        program in hubnex lab.
      </p>
      <div className="hero-action">
        <div className="hero-connect">Connect with me</div>
        <div className="hero-resume">My resume</div>
      </div>
    </div>
  );
};

export default Hero;
