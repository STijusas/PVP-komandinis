import React, { useState } from "react";
import './TeamMember.css';

const TeamMember = (props) => {
  return (
    <div className="memberContent">
        <img src={props.image} alt="Profile photo" className="photo" />
        <div className="text" >
            <p className="name">{props.name}</p>
            <p className="group">{props.group}</p>
            <p className="descr">{props.descr}</p>
        </div>
    </div>
  );
};

export default TeamMember;