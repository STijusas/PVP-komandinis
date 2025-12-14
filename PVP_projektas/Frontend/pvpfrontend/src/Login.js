import axios from "axios";
import { useNavigate } from "react-router-dom";
import React, { useState } from "react";
import RegistrationView from "./components/RegistrationView";
import email from "./pictures/email.png";
import password from "./pictures/password.png";

function Login({ getUser, userId }) {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handlePost = (values) => {
    const url = "https://localhost:7098/api/Client/login";
    const data = {
      email: values.slapyvardis,
      password: values.slaptazodis,
    };

    axios
      .post(url, data, {
        withCredentials: true,
      })
      .then((response) => {
        if (response.status === 200) {
          const token = response.data.Token;
          localStorage.setItem("jwt", token);
          const id = getUser();
          navigate(`/profilis`);
        } else {
          console.error("Network response was not ok");
        }
      })
      .catch((error) => {
        if (error.response) {
          // The request was made and the server responded with an error status code
          setError("Neteisingi prisijungimo duomenys");
        } else if (error.request) {
          // The request was made but no response was received
          setError("Nesėkmingas prisijungimas, bandykite dar kartą");
        } else {
          // Something happened in setting up the request that triggered an error
          setError("An error occurred.");
        }
      });
  };

  const initialFormValues = {
    slapyvardis: "",
    slaptazodis: "",
  };

  const inputs = [
    {
      image: email,
      id: 1,
      name: "slapyvardis",
      type: "email",
      placeholder: "Elektroninio pašto adresas",
      errorMessage: "Privalo būti teisingas el. pašto adresas",
      label: "Elektroninis paštas",
      required: true,
    },
    {
      image: password,
      id: 2,
      name: "slaptazodis",
      type: "password",
      placeholder: "Slaptažodis",
      errorMessage: "Privalo būti bent 5 simbolių ilgio",
      label: "Slaptažodis",
      pattern: "^[ĄČĘĖĮŠŲŪŽAąčęėįšųūžA-Za-z0-9]{5,100}$",
      required: true,
    },
  ];

  return (
    <div className="main">
      <RegistrationView
        inputs={inputs}
        leftHeader="Neturite paskyros?"
        leftText="Užsiregistruokite ir pradėkite siekti savo tikslų."
        rightHeader="Prisijungti prie paskyros"
        secondaryButtonText="REGISTRUOTIS"
        navigate="/registracija"
        primaryButtonText="Prisijungti"
        handleSubmit={handlePost}
        initialFormValues={initialFormValues}
        backgroundColor="#CDC2D2"
        error={error}
      ></RegistrationView>
    </div>
  );
}

export default Login;
