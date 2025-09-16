import React from "react";
import "./Home.css";
import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../assets/hero4.jpeg";
import play from "../../assets/play.png";
import info from "../../assets/info.png";
import TitleCards from "../../components/Titlecards/Titlecards";

const Home = () => {
  return (
    <div className="Home">
      <Navbar />
      <div className="Hero">
        <img src={Hero} alt="" className="hero-img" />
      </div>
      <div className="hero-btns">
        <button className="btn">
          <img src={play} alt="" /> Play{" "}
        </button>
        <button className="btn dark-btn">
          <img src={info} alt="" /> More Info{" "}
        </button>
      </div>
      <TitleCards />
    </div>
  );
};

export default Home;
