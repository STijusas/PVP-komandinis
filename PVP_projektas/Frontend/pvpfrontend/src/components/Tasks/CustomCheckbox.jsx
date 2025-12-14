import React from "react";
import styles from "./customCheckbox.module.css";

function CustomCheckbox({
  image,
  color,
  heading,
  task,
  handleCheckboxChange,
  fade,
  checked,
  timeLeft,
  checkboxId,
}) {
  const headingStyle = {
    backgroundColor: color,
  };

  return (
    <>
      <div className={styles.container}>
        <div className={styles.heading} style={headingStyle}>
          <div className={styles.leftContent}>
            <img src={image} />
            <p>{heading}</p>
          </div>
          <p className={styles.time}>{timeLeft}</p>
        </div>
        <div
          className={`${styles.task} ${
            fade ? styles.invisible : styles.visible
          }`}
        >
          <input
            type="checkbox"
            id={checkboxId}
            onChange={handleCheckboxChange}
            checked={checked}
          ></input>
          <label
            onClick={() => {}}
            className={styles.label}
            htmlFor={checkboxId}
          >
            {task}
          </label>
        </div>
      </div>
    </>
  );
}

export default CustomCheckbox;
