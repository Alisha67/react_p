import React from "react";
import "./style.css";

const menuItems = [
  {
    id: 1,
    name: "Shirt",
    price: "Rs 2000",
    color: "white",
    img: "/public/download.png",
  },
  {
    id: 2,
    name: "Pant",
    price: "Rs 2600",
    color: "black",
  },
  {
    id: 3,
    name: "Pant",
    price: "Rs 2600",
    color: "black",
  },
];

const Card = () => {
  return (
    <>
      <div className="card">
        {menuItems.map((menuItem, index) => (
          <>
            <div key={index} style={{ background: "#0089ff3b", padding: "1rem", border: "1rem", borderRadius: "1rem", margin: "1rem", width: "50%" }}>
              <div>
                <img src={menuItem.img} />
              </div>
              <div>{menuItem.name}</div>
              <div>{menuItem.price}</div>
              <div>{menuItem.color}</div>
            </div>
          </>
        ))}
      </div>
    </>
  );
};

export default Card;
