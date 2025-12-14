import React, { useState } from "react";
import './FieldDescription.css';

const FormInput = (props) => {
  return (
    <div className="formInput">
        <div className="heading" 
        style={{ backgroundColor: props.color }}>
            <img src={props.image} alt="Icon" className="icon" />
            <p className="title">{props.title}</p>
        </div>
        <p className="descr">{props.descr}</p>
    </div>
  );
};

export default FormInput;