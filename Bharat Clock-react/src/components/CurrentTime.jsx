import React from "react";

let CurrentTime = () => {
  let time = new Date();
  return (
    <p>
      {" "}
      This is a Current Time :{time.toLocaleDateString()} -{""}
      {time.toLocaleTimeString()}{" "}
    </p>
  );
};

export default CurrentTime;
