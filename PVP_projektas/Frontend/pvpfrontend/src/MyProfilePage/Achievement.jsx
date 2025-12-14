import React from "react";
import styles from "./achievement.module.css";

const Achievement = ({ image, title, isCompleted = false }) => {
  return (
    <div className={styles.container}>
      <img
        src={image}
        className={`${styles.achImg} ${
          isCompleted ? "" : styles.notAchievedImg
        }`}
      />
      <p className={`${styles.achText} ${styles.notAchievedText}`}>{title}</p>
    </div>
  );
};

export default Achievement;
