import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import itemStyles from "./components/Registration/settingItem.module.css";
import SettingsView from "./components/Registration/SettingsView";
import { FIELD_ITEMS } from "./utils/settingUtils";

function FieldSettingsPage({ handleButtonClick, userId }) {
  const navigate = useNavigate();
  const [selectedField, setSelectedField] = useState(null);
  const [isButtonDisabled, setIsButtonDisabled] = useState(true);

  const handleClick = () => {
    handleButtonClick(selectedField)
      .then(() => {
        navigate(`/personalizavimas/daznis?userId=${userId}`);
      })
      .catch((error) => {
        alert(error);
      });
  };

  const handleChangeSingle = (value, isChecked) => {
    var checkboxes = document.querySelectorAll('[name^="check"]');

    checkboxes.forEach((item) => {
      if (item.value !== value) {
        item.checked = false;
        item.parentElement.parentElement.classList.remove(itemStyles.checked);
      }
    });
    if (isChecked) {
      setSelectedField(value);
      setIsButtonDisabled(false);
    } else {
      setSelectedField(null);
      setIsButtonDisabled(true);
    }
  };

  return (
    <SettingsView
      items={FIELD_ITEMS}
      onChange={(value, isChecked) => handleChangeSingle(value, isChecked)}
      description="Į ką norite sutelkti dėmesį?"
      onButtonClick={handleClick}
      isButtonDisabled={isButtonDisabled}
      name={"check"}
    />
  );
}

export default FieldSettingsPage;
