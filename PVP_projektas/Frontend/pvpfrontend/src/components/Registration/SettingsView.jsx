import React from "react";
import styles from "./settingsView.module.css";
import bubbles from "../../pictures/bubbles_forms.png";
import SettingItem from "../Registration/SettingItem";
import logo from "../../pictures/Logo.png";

function SettingsView({
  items,
  description,
  onButtonClick,
  onChange,
  isButtonDisabled,
  name = "",
}) {
  return (
    <div className={styles.page}>
      <img src={logo} alt="Logo" className="logo-form" />
      <h1 className={styles.title}>Suasmeninkite savo profilį</h1>
      <p className={styles.descr}>{description}</p>

      <div className={styles.settings}>
        {items.map((item) => (
          <SettingItem
            key={item.id}
            image={item.image}
            value={item.value ? item.value : item.text}
            text={item.text}
            description={item.description}
            onChange={(value, checked) => onChange(value, checked)}
            name={name + item.id}
          />
        ))}
      </div>
      <button
        className="primaryButton nextButton"
        onClick={onButtonClick}
        disabled={isButtonDisabled}
      >
        TOLIAU
      </button>
      <img src={bubbles} alt="Bubbles" className={styles.bubbles} />
    </div>
  );
}

export default SettingsView;
