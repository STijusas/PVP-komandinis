import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ReactComponent as Plus } from "../pictures/plus.svg";
import { ReactComponent as Minus } from "../pictures/minus.svg";
import "./MyProfile.css";
import Support from "../components/Support";
import TasksSection from "./TasksSection";
import SettingsSection from "./SettingsSection";
import bubbles from "../pictures/bubbles_small.png";
import AchievementsSection from "./AchievementsSection";

function MyProfile({
  tasks,
  settings,
  clientName,
  handleFieldButtonClick,
  handleTimingButtonClick,
  putTasks,
}) {
  const navigate = useNavigate();
  const [taskCount, setTaskCount] = useState(0);
  const [subscribed, setSubscribed] = useState(false);
  const [daysLeft, setDaysLeft] = useState(0);
  const [expanded, setExpanded] = useState({
    myTasks: false,
    achievements: false,
    settings: false,
    subscription: false,
  });

  useEffect(() => {
    const storedTaskCount = parseInt(localStorage.getItem("taskCount"), 10);
    if (!storedTaskCount) localStorage.setItem("taskCount", 0);
    setTaskCount(storedTaskCount ?? 0);

    const subscriptionData = localStorage.getItem("subscription");
    if (subscriptionData) {
      const { startDate } = subscriptionData;
      const currentDate = new Date();
      const parsedStartDate = new Date(startDate).toLocaleString();

      const diffTime = Math.abs(currentDate - parsedStartDate);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      const isValid = diffDays <= 30;
      const daysLeft = isValid ? Math.max(30 - diffDays, 0) : 0;

      //setSubscribed(isValid);
      setSubscribed(true);
      setDaysLeft(daysLeft);
    }
  }, []);

  const toggleExpand = (section) => {
    setExpanded({ ...expanded, [section]: !expanded[section] });
  };

  const increaseTaskCount = () => {
    const newTaskCount = taskCount + 1;
    setTaskCount(newTaskCount);
    localStorage.setItem("taskCount", newTaskCount);
  };

  return (
    <div className="myProfile">
      <section className="mainContent">
        <div className="callToAction">
          <h1>Sveiki, {clientName}</h1>
          <h2 className="completedText">Atliktos užduotys: {taskCount}</h2>
        </div>
      </section>

      <div className="buttonGroup">
        <button onClick={() => toggleExpand("myTasks")}>
          {expanded.myTasks ? <Minus /> : <Plus />}
          <span className="expandBtnText"> Užduotys</span>
        </button>
        {expanded.myTasks && (
          <div className="expandedContent">
            {taskCount >= 3 && !subscribed ? (
              <div className="notificationContainer">
                <img src={bubbles} className="bubblesImg" />
                <p className="paymentTitle">Sveikiname!</p>
                <p className="paymentDescr">
                  Atlikote tris pavyzdines užduotis.
                </p>
                <p className="paymentQuestion">Norite daugiau?</p>
                <button
                  onClick={() => navigate("/prenumerata")}
                  className="primaryButton paymentButton"
                >
                  GAUTI DABAR
                </button>
              </div>
            ) : (
              <TasksSection
                tasks={tasks}
                goal={settings.goal}
                showDaily={settings.dailyTasks}
                showWeekly={settings.weeklyTasks}
                showMonthly={settings.monthlyTasks}
                putTasks={putTasks}
                increaseTaskCount={increaseTaskCount}
              />
            )}
          </div>
        )}

        <button onClick={() => toggleExpand("achievements")}>
          {expanded.achievements ? <Minus /> : <Plus />}
          <span className="expandBtnText"> Pasiekimai</span>
        </button>
        {expanded.achievements && (
          <div className="expandedContent">
            <AchievementsSection taskCount={taskCount}/>
          </div>
        )}

        <button onClick={() => toggleExpand("subscription")}>
          {expanded.subscription ? <Minus /> : <Plus />}
          <span className="expandBtnText"> Prenumerata</span>
        </button>
        {expanded.subscription && (
          <div className="expandedContent">
            <div className="notificationContainerSmall">
              {subscribed ? (
                <>
                  {/* <p>
                    Your subscription is valid for{" "}
                    <span className="daysLeftText">{daysLeft}</span> more days.
                  </p> */}
                  <p>Jūsų prenumerata aktyvi.</p>
                  <p className="refundsText">
                    Jei turite klausimų, susisiekite - helpdesk@growity.com
                  </p>
                </>
              ) : (
                <>
                  <p>Jūs neturite aktyvios prenumeratos</p>
                  <button
                    onClick={() => navigate("/prenumerata")}
                    className="primaryButton paymentButton notificationBtn"
                  >
                    GAUTI DABAR
                  </button>
                </>
              )}
            </div>
          </div>
        )}

        <button onClick={() => toggleExpand("settings")}>
          {expanded.settings ? <Minus /> : <Plus />}
          <span className="expandBtnText"> Nustatymai</span>
        </button>
        {expanded.settings && (
          <div className="expandedContent">
            <SettingsSection
              goal={settings.goal}
              handleFieldButtonClick={handleFieldButtonClick}
              handleTimingButtonClick={handleTimingButtonClick}
              dailyTasks={settings.dailyTasks}
              monthlyTasks={settings.monthlyTasks}
              weeklyTasks={settings.weeklyTasks}
            />
          </div>
        )}
      </div>
      <section>
        <Support />
      </section>
    </div>
  );
}

export default MyProfile;
