import React, { useState } from "react";
import "./Login.css";

const LoginSignup = () => {
  const [action, setAction] = useState("Sign Up");

  return (
    <div className="container">
      <div className="Header">
        <div className="text">{action}</div>
        <div className="Underline"></div>
      </div>
      <div className="inputs">
        <div className="inputs"></div>
        <div className="input">
          <input type="Name" placeholder="Enter Name" />
        </div>

        <div className="input">
          <input type="Email" placeholder="Enter Email" />
        </div>

        <div className="input">
          <input type="Password" placeholder="Enter Password" />
        </div>
      </div>
      <div className="forgot password">
        Lost password? <span>Click Here</span>
      </div>
      <div className="submit-container">
        <div
          className={action === "Login" ? "Submit gray" : "Submit"}
          onClick={() => {
            setAction("Sign up");
          }}
        >
          Sign Up
        </div>
        <div
          className={action === "Sign Up" ? "Submit gray" : "Submit"}
          onClick={() => {
            setAction("Login");
          }}
        >
          Login
        </div>
      </div>
    </div>
  );
};

export default LoginSignup;
