import React from "react";
import "./Support.css";
import logo from "../pictures/Logo.png";

function Support(props) {
  const handleCoffeeButtonClick = () => {
    window.open("https://www.buymeacoffee.com/", "_blank");
  };

  return (
    <div className="support">
      <div className="buttonDiv">
        <h3>Prisidėkite!</h3>
        <button onClick={handleCoffeeButtonClick}></button>
      </div>
      <div>
        <div className="heading">
          <h2>Patinka</h2>
          <img src={logo} alt="Growity" className="logo" />
          <h2>?</h2>
        </div>
        <p className="descr">
          Jei mūsų projektas Jums paliko įspūdį ir norite prisidėti prie
          nesustojančio tobulėjimo ar pavaišinti komandą puodeliu kavos,
          kviečiame paremti produktą "Buy me a coffee" platformoje.
        </p>
      </div>
    </div>
  );
}

export default Support;
