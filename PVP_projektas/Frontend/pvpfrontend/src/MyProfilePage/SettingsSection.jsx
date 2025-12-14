import React, { useState, useEffect } from "react";
import { FIELD_ITEMS, TIMING_ITEMS } from "../utils/settingUtils";
import SettingItem from "../components/Registration/SettingItem";
import itemStyles from "../components/Registration/settingItem.module.css";
import styles from "./settingsSection.module.css";

function SettingsSection({
  goal,
  handleFieldButtonClick,
  handleTimingButtonClick,
  dailyTasks,
  monthlyTasks,
  weeklyTasks,
}) {
  goal = goal.trim();

  const [selectedField, setSelectedField] = useState(null);
  const [isFieldButtonDisabled, setIsFieldButtonDisabled] = useState(true);

  const [selectedValues, setSelectedValues] = useState([]);
  const [isTimingButtonDisabled, setIsTimingButtonDisabled] = useState(true);

  useEffect(() => {
    const updatedValues = [];

    if (dailyTasks) updatedValues.push("Kasdieninės užduotys");
    if (weeklyTasks) updatedValues.push("Savaitinės užduotys");
    if (monthlyTasks) updatedValues.push("Mėnesinės užduotys");

    setSelectedValues(updatedValues);
  }, []);

  const handleTimingSaveClick = () => {
    const dailyTasks = selectedValues.some(
      (item) => item == "Kasdieninės užduotys"
    );
    const weeklyTasks = selectedValues.some(
      (item) => item == "Savaitinės užduotys"
    );
    const monthlyTasks = selectedValues.some(
      (item) => item == "Mėnesinės užduotys"
    );

    handleTimingButtonClick(dailyTasks, weeklyTasks, monthlyTasks)
      .then(() => {
        //alert("Settings saved successfully!");
      })
      .catch((error) => {
        alert(error);
      });
  };

  const handleFieldSaveClick = () => {
    handleFieldButtonClick(selectedField)
      .then(() => {
        //alert("Settings saved successfully!");
      })
      .catch((error) => {
        alert(error);
      });
  };

  const handleTimingChange = (value, isChecked) => {
    setSelectedValues((prevValues) => {
      let updatedValues;

      if (isChecked) {
        updatedValues = [...prevValues, value];
      } else {
        updatedValues = prevValues.filter((val) => val !== value);
      }

      if (updatedValues.length !== 0) {
        setIsTimingButtonDisabled(false);
      } else {
        setIsTimingButtonDisabled(true);
      }

      return updatedValues;
    });
  };

  const handleFieldChange = (value, isChecked) => {
    var checkboxes = document.querySelectorAll('[name^="check"]');

    checkboxes.forEach((item) => {
      if (item.value !== value) {
        item.checked = false;
        item.parentElement.parentElement.classList.remove(itemStyles.checked);
      }
    });

    if (isChecked) {
      setSelectedField(value);
      setIsFieldButtonDisabled(false);
    } else {
      setSelectedField(null);
      setIsFieldButtonDisabled(true);
    }
  };

  const isDefaultChecked = (text) => {
    if (text == "Kasdieninės užduotys" && dailyTasks) return true;
    else if (text == "Savaitinės užduotys" && weeklyTasks) return true;
    else if (text == "Mėnesinės užduotys" && monthlyTasks) return true;
    else return false;
  };

  return (
    <>
      <div className={styles.container}>
        <div className={styles.fieldContainer}>
          {FIELD_ITEMS.map((item) => (
            <SettingItem
              isChecked={goal == item.value}
              key={item.id}
              image={item.image}
              value={item.value ? item.value : item.text}
              text={item.text}
              description={item.description}
              onChange={(value, checked) => handleFieldChange(value, checked)}
              name={"check" + item.id}
            />
          ))}
          <button
            className="primaryButton"
            onClick={handleFieldSaveClick}
            disabled={isFieldButtonDisabled}
          >
            IŠSAUGOTI
          </button>
        </div>
        <div className={styles.timingContainer}>
          {TIMING_ITEMS.map((item) => (
            <SettingItem
              key={item.id}
              image={item.image}
              value={item.value ? item.value : item.text}
              text={item.text}
              description={item.description}
              onChange={(value, checked) => handleTimingChange(value, checked)}
              isChecked={isDefaultChecked(item.text)}
            />
          ))}
          <button
            className="primaryButton"
            onClick={handleTimingSaveClick}
            disabled={isTimingButtonDisabled}
          >
            IŠSAUGOTI
          </button>
        </div>
      </div>
    </>
  );
}

export default SettingsSection;
