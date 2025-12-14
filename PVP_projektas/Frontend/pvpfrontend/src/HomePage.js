import React from "react";
import { useState } from "react";
import "./HomePage.css";
import { useNavigate } from "react-router-dom";
import FieldDescription from "./components/FieldDescription";
import Support from "./components/Support";
import health from "./pictures/health.png";
import household from "./pictures/household.png";
import personalDev from "./pictures/personalDev.png";
import entertainment from "./pictures/entertainment.png";
function HomePage() {
  const navigate = useNavigate();

  const fields = [
    {
      image: health,
      id: 0,
      color: "#B2D3C7",
      title: "Sveikata ir fizinė būklė",
      descr:
        "Pagerinkite savo savijautą atlikdami pritaikytas užduotis, skirtas pagerinti jūsų fizinę ir psichinę sveikatą. Nuo kasdienių treniruočių ir maistingų valgių planų iki sąmoningumo praktikų – mūsų platforma padeda ugdyti sveikesnį gyvenimo būdą.",
    },
    {
      image: household,
      id: 1,
      color: "#F4816C",
      title: "Namų ruoša",
      descr:
        "Supaprastinkite savo namų gyvenimą atlikdami užduotis, kuriomis siekiama optimizuoti efektyvumą ir organizuotumą. Nesvarbu, ar tai būtų netvarkos pašalinimo seansai, valgio ruošimo vadovai ar energijos taupymo patarimai, mes siūlome praktiškus sprendimus, kaip sukurti harmoningą gyvenamąją aplinką.",
    },
    {
      image: personalDev,
      id: 2,
      color: "#D0C5D9",
      title: "Asmeninis tobulėjimas",
      descr:
        "Pasinerkite į malonumo ir atradimų pasaulį atlikdami mūsų siūlomas asmeninio tobulinimo užduotis. Įkvepiame atsipalaiduoti, pasimėgauti ir plėsti akiratį laisvalaikio ir pramogų srityje.",
    },
    {
      image: entertainment,
      id: 3,
      color: "#FAD36D",
      title: "Pramogos",
      descr:
        "Nesvarbu, ar tai būtų kasdieniniai dienoraščio raginimai, naujų kalbų ar instrumentų mokymasis, mūsų platformoje pateikiami įrankiai ir gairės, padedančios nuolat tobulėti visose jūsų gyvenimo srityse.",
    },
  ];

  return (
    <div className="homePage">
      <section className="mainContent">
        <div className="callToAction">
          <h1>Tobulink save</h1>
          <h3>
            Savęs tobulinimas su GROWITY tapo paprastas. Išsikelkite tikslus,
            motyvuokite save ir tobulėkite atlikdami mūsų siūlomas užduotis.
          </h3>
          <p className="buttonDescr">
            Pradėkite naudotis mūsų sistema jau šiandien
          </p>
          <button
            className="primaryButton"
            onClick={() => navigate("/registracija")}
          >
            REGISTRUOTIS
          </button>
        </div>
      </section>
      <section className="descrContent">
        <h3>Jūsų tikslai. Jūsų prioritetai. Mūsų iššūkiai.</h3>
        <div className="fields">
          {fields.map((field) => (
            <FieldDescription key={field.id} {...field}></FieldDescription>
          ))}
        </div>
      </section>
      <section>
        <Support />
      </section>
    </div>
  );
}

export default HomePage;
