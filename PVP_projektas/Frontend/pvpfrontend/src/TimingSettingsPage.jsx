import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import SettingsView from "./components/Registration/SettingsView";
import { TIMING_ITEMS } from "./utils/settingUtils";

function TimingSettingsPage({ handleButtonClick, userId }) {
  const navigate = useNavigate();
  const [selectedValues, setSelectedValues] = useState([]);
  const [isButtonDisabled, setIsButtonDisabled] = useState(true);

  const handleClick = () => {
    const dailyTasks = selectedValues.some((item) => item == "Kasdieninės užduotys");
    const weeklyTasks = selectedValues.some((item) => item == "Savaitinės užduotys");
    const monthlyTasks = selectedValues.some((item) => item == "Mėnesinės užduotys");

    handleButtonClick(dailyTasks, weeklyTasks, monthlyTasks)
      .then(() => {
        navigate(`/profilis`);
      })
      .catch((error) => {
        alert(error);
      });
  };

  const handleChangeMultiple = (value, isChecked) => {
    setSelectedValues((prevValues) => {
      let updatedValues;

      if (isChecked) {
        updatedValues = [...prevValues, value];
      } else {
        updatedValues = prevValues.filter((val) => val !== value);
      }

      if (updatedValues.length !== 0) {
        setIsButtonDisabled(false);
      } else {
        setIsButtonDisabled(true);
      }

      return updatedValues;
    });
  };

  return (
    <SettingsView
      items={TIMING_ITEMS}
      onChange={(value, isChecked) => handleChangeMultiple(value, isChecked)}
      description="Jūsų užduočių dažnumas ir sunkumas"
      onButtonClick={handleClick}
      isButtonDisabled={isButtonDisabled}
    />
  );
}

export default TimingSettingsPage;
