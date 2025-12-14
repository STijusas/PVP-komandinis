import React, { useState } from "react";
import styles from "./settingItem.module.css";

const SettingsItem = ({
  image,
  text,
  value,
  isChecked,
  onChange,
  description = "",
  name,
}) => {
  const [checked, setChecked] = useState(isChecked);

  const handleChange = () => {
    setChecked(!checked);
    onChange(value, !checked);
  };

  return (
    <div className={`${styles.container} ${checked ? styles.checked : ""}`}>
      <label className={styles.label}>
        <input
          name={name}
          type="checkbox"
          checked={checked}
          onChange={handleChange}
          className={styles.checkboxItem}
        />
        <img src={image} className={styles.icon} />
        <div className={styles.text}>
          <p className={styles.mainText}>{text}</p>
          <p className={styles.descr}>{description}</p>
        </div>
      </label>
    </div>
  );
};

export default SettingsItem;
