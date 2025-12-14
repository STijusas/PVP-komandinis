import React, { useState, useEffect } from "react";
import { ACHIEVEMENTS } from "../utils/achievementUtils";
import Achievement from "./Achievement";
import styles from "./achievements.module.css";

function AchievementsSection({ taskCount }) {
  const achievementThresholds = [
    { count: 1, achievementId: 1 },
    { count: 100, achievementId: 6 },
    { count: 500, achievementId: 7 },
    { count: 1000, achievementId: 8 },
  ];

  const getIsCompleted = (id) => {
    const threshold = achievementThresholds.find(
      (achievement) => achievement.achievementId == id
    );
    return threshold ? taskCount >= threshold.count : false;
  };

  return (
    <div className={styles.container}>
      {ACHIEVEMENTS.map((achievement) => (
        <Achievement
          key={achievement.id}
          image={achievement.imagePath}
          title={achievement.title}
          isCompleted={getIsCompleted(achievement.id)}
        />
      ))}
    </div>
  );
}

export default AchievementsSection;
