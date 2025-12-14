import React, { useState } from "react";
import eyeClosedImg from "../pictures/eye_closed.png";
import eyeOpenImg from "../pictures/eye_open.png";
import "./FormInput.css";

const FormInput = (props) => {
  const [focused, setFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [eyeImgSrc, setEyeImgSrc] = useState(eyeClosedImg);
  const { image, label, errorMessage, onChange, id, type, ...inputProps } =
    props;

  const handleFocus = () => {
    setFocused(true);
  };

  const togglePasswordVisibility = (event) => {
    setShowPassword(event.type === "mousedown");
    setEyeImgSrc(event.type === "mousedown" ? eyeOpenImg : eyeClosedImg);
  };

  return (
    <div className="main-container">
      <div className="input-container">
        <img src={image} alt="Password" className="icon" />
        <input
          className="input-field"
          {...inputProps}
          type={showPassword ? "text" : type}
          onChange={onChange}
          onBlur={handleFocus}
          focused={focused.toString()}
        />
        {type === "password" && (
          <img
            src={eyeImgSrc}
            alt="Show Password"
            className="eye-icon icon"
            onMouseDown={togglePasswordVisibility}
            onMouseUp={togglePasswordVisibility}
            onMouseOut={togglePasswordVisibility}
          />
        )}
      </div>
      <p className="error">{errorMessage}</p>
    </div>
  );
};

export default FormInput;
