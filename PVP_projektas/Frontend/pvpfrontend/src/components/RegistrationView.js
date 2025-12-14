import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import "./RegistrationView.css";
import FormInput from "./FormInput";
import bubbles from "../pictures/bubbles_forms.png";
import logo from "../pictures/Logo.png";

function RegistrationView(props) {
  const navigate = useNavigate();

  const [values, setValues] = useState(props.initialFormValues);
  const onChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    props.handleSubmit(values);
  };

  return (
    <div className="SignUpForm">
      {" "}
      <div
        className="LeftSection"
        style={{ backgroundColor: props.backgroundColor }}
      >
        <Link to={"/"} className="logoLink-form">
          <img src={logo} alt="Logo" className="logo-form" />
        </Link>
        <h2>{props.leftHeader}</h2>
        <p>{props.leftText}</p>
        <button
          className="secondaryButton"
          onClick={() => navigate(props.navigate)}
        >
          {props.secondaryButtonText}
        </button>
      </div>
      <div className="RightSection">
        {" "}
        <h1>{props.rightHeader}</h1>
        <form className="registrationForm" onSubmit={handleSubmit}>
          {props.inputs.map((input) => (
            <FormInput
              key={input.id}
              {...input}
              value={values[input.name]}
              onChange={onChange}
            ></FormInput>
          ))}
          {props.error && (
            <div className="errorMessage">
              <p>{props.error}</p>
            </div>
          )}
          <button className="primaryButton" type="submit">
            {props.primaryButtonText}
          </button>
        </form>
        <img src={bubbles} alt="Bubbles" className="bottom-image" />
      </div>
    </div>
  );
}

export default RegistrationView;
