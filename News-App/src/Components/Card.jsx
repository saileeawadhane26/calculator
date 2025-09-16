import React from "react";

const Card = ({ data }) => {
  console.log(data);
  return (
    <div className="CardContainer">
      {data.map((curItem, index) => {
        return (
          <div className="card">
            <img src={curItem.urlToImage} />
            <div className="cardContent">
              <a>{curItem.title}</a>
              <p>{curItem.discription}</p>
              <button>Read More</button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Card;
