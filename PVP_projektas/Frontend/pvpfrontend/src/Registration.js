import React from "react";
import RegistrationView from "./components/RegistrationView";
import user from "./pictures/user.png";
import email from "./pictures/email.png";
import password from "./pictures/password.png";
import { useNavigate } from "react-router-dom";

function Registration({ handlePost }) {
  const navigate = useNavigate();

  const handleSubmit = (values) => {
    handlePost(values)
      .then((userId) => {
        navigate(`/personalizavimas/sritis?userId=${userId}`);
      })
      .catch((error) => {
        alert("An error occurred during registration.");
        console.error("Registration error:", error);
      });
  };

  const initialFormValues = {
    name: "",
    email: "",
    password: "",
  };

  const inputs = [
    {
      image: user,
      id: 0,
      name: "name",
      type: "text",
      placeholder: "Vardas",
      errorMessage: "! Privalo būti tik raidės",
      label: "Vardas",
      pattern: "^[ĄČĘĖĮŠŲŪŽAąčęėįšųūžA-Za-z]{1,50}$",
      required: true,
    },
    {
      image: email,
      id: 1,
      name: "email",
      type: "email",
      placeholder: "Elektroninio pašto adresas",
      label: "Elektroninis paštas",
      required: true,
    },
    {
      image: password,
      id: 2,
      name: "password",
      type: "password",
      placeholder: "Slaptažodis",
      errorMessage: "! Privalo būti bent 5 simbolių ilgio",
      label: "Slaptažodis",
      pattern: "^[ĄČĘĖĮŠŲŪŽAąčęėįšųūžA-Za-z0-9]{5,100}$",
      required: true,
    },
  ];

  return (
    <div className="main">
      <RegistrationView
        inputs={inputs}
        leftHeader="Sveiki sugįžę!"
        leftText="Jau turite paskyrą?"
        rightHeader="Sukurti paskyrą"
        secondaryButtonText="PRISIJUNGTI"
        navigate="/prisijungimas"
        primaryButtonText="REGISTRUOTIS"
        handleSubmit={handleSubmit}
        initialFormValues={initialFormValues}
        backgroundColor="#b2d3c7"
      ></RegistrationView>
    </div>
  );
}

export default Registration;
