import React, { useState, useEffect, Component } from "react";
import "./AboutPage.css";
import Support from "./components/Support";
import TeamMember from "./components/TeamMember";
import woman from "./pictures/teamMembers/woman.png";
import man1 from "./pictures/teamMembers/man1.png";
import man2 from "./pictures/teamMembers/man2.png";
import man3 from "./pictures/teamMembers/man3.png";
import man4 from "./pictures/teamMembers/man4.png";
import man5 from "./pictures/teamMembers/man5.png";
import largeTeamImage from "./pictures/team.png";
import smallTeamImage from "./pictures/tasks_small.png";

function AboutPage() {
  const members = [
    {
      image: man1,
      id: 0,
      name: "Deividas Zelenkauskas",
      group: "IFAp-1",
      descr: "Atsakingas už sistemos dokumentaciją.",
    },
    {
      image: man2,
      id: 0,
      name: "Augustas Ladyginas",
      group: "IFAi-1",
      descr: "Atsakingas už backend funkcionalumą.",
    },
    {
      image: man3,
      id: 0,
      name: "Justas Grigonis",
      group: "Veb-1",
      descr: "Atsakingas už dokumentaciją ir finansus.",
    },
    {
      image: woman,
      id: 0,
      name: "Neda Narmontaitė",
      group: "IFZm-1",
      descr: "Atsakinga už dizainą ir frontend funkcionalumą.",
    },
    {
      image: man4,
      id: 0,
      name: "Rytis Sadzevičius",
      group: "IFAp-1",
      descr: "Atsakingas už frontend funkcionalumą.",
    },
    {
      image: man5,
      id: 0,
      name: "Simas Tijusas",
      group: "IFF-1/8",
      descr: "Atsakingas už backend funkcionalumą.",
    },
  ];

  return (
    <div className="aboutPage">
      <section className="team">
        <div className="teamContainer">
          <div className="teamTitle">
            <h2>Mūsų komanda</h2>
          </div>
          <div className="teamMembers">
            {members.map((member) => (
              <TeamMember key={member.id} {...member}></TeamMember>
            ))}
          </div>
        </div>
      </section>
      <section className="product">
        <div className="productContainer">
          <div className="productTitle productTitleSmall">
            <h2>Mūsų produktas</h2>
          </div>
          <div className="productDescr">
            <img
              src={largeTeamImage}
              alt="Team"
              className="teamImage largeImage"
            ></img>
            <img
              src={smallTeamImage}
              alt="Team"
              className="teamImage smallImage"
            ></img>
            <p>
              Mūsų komanda sugalvojo GROWITY. Šio produkto idėja buvo sukurta
              siekiant skatinti fizinę ir psichologinę sveikatą žmonių, kurie
              naudojasi socialiniais tinklais ir leidžia laiką prie kompiuterio.
              Mūsų sistemoje bus kelios kategorijos, pvz., psichikos, fiziniai,
              namų ruošos darbai, kuriuos žmonės gali pasirinkti ir atlikti
              užduotis. Užduotys bus skirstomos į kasdienines, mėnesio ir metų
              laikotarpio užduotis. Kiekviena žmogui skirta užduotis kažką atneš
              reikšmingo fiziniam, psichiniam vystymuisi, savęs pažinimo. Šis
              produktas bus skirtas jį radusiems žmonėms, kuriems sunkiau
              sugalvoti naudingus dalykus ir kaip pakeisti kenksmingą naršymą
              internete su produktyviu savęs tobulėjimu. Produkto esmė yra
              suteikti žmonėms naujų galimybių atrasti naujų pomėgių ir žalingą
              įprotį pakeisti kasdienybe, naudinga kūnui ir protui.
            </p>
          </div>
          <div className="productTitle productTitleBig">
            <h2>Produktas</h2>
          </div>
        </div>
      </section>
      <section>
        <Support />
      </section>
    </div>
  );
}

export default AboutPage;
