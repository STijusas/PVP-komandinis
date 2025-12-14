import React, { useState, useEffect } from "react";
import day from "../pictures/calendars/day.svg";
import week from "../pictures/calendars/week.svg";
import month from "../pictures/calendars/month.svg";
import CustomCheckbox from "../components/Tasks/CustomCheckbox";
import axios from "axios";

function TasksSection({
  tasks,
  goal,
  showDaily,
  showWeekly,
  showMonthly,
  putTasks,
  increaseTaskCount,
}) {
  const [dailyFade, setDailyFade] = useState(false);
  const [weeklyFade, setWeeklyFade] = useState(false);
  const [monthlyFade, setMonthlyFade] = useState(false);
  const [dailyChecked, setDailyChecked] = useState(false);
  const [weeklyChecked, setWeeklyChecked] = useState(false);
  const [monthlyChecked, setMonthlyChecked] = useState(false);

  const [userTasks, setUserTasks] = useState({
    Daily: null,
    Weekly: null,
    Monthly: null,
  });
  const [timeLeft, setTimeLeft] = useState({
    Daily: "",
    Weekly: "",
    Monthly: "",
  });
  const [deadlines, setDeadlines] = useState({
    Daily: null,
    Weekly: null,
    Monthly: null,
  });
  const [taskList, setTaskList] = useState({
    Daily: [],
    Weekly: [],
    Monthly: [],
  });

  const setTask = (task, timing) => {
    setUserTasks((prevState) => ({
      ...prevState,
      [timing]: task,
    }));
  };

  const getTasks = async () => {
    try {
      const result = await axios.get(`https://localhost:7098/api/Tasks`);
      const filteredTasks = result.data.filter(
        (task) => task.Category == goal.trim()
      );

      const updatedTaskList = {
        Daily: [],
        Weekly: [],
        Monthly: [],
      };

      filteredTasks.forEach((task) => {
        updatedTaskList[task.Timing]?.push(task);
      });

      setTaskList(updatedTaskList);
    } catch (error) {
      alert("Error getting tasks");
    }
  };

  const getRandomTask = (timing) => {
    const index = Math.floor(Math.random() * taskList[timing].length);
    return taskList[timing][index];
  };

  const assignNewTask = (timing) => {
    let updatedTasks = [...tasks];
    updatedTasks = updatedTasks.filter((task) => task?.Timing !== timing);
    const newTask = getRandomTask(timing);
    updatedTasks.push(newTask);
    setTask(newTask, timing);
    putTasks(updatedTasks);
  };

  const setNewDeadline = (timing) => {
    const deadlineMap = {
      Daily: 24 * 60 * 60 * 1000,
      Weekly: 7 * 24 * 60 * 60 * 1000,
      Monthly: 30 * 24 * 60 * 60 * 1000,
    };
    const deadline = new Date(new Date().getTime() + deadlineMap[timing]);
    setDeadlines((prevState) => {
      const updatedDeadlines = { ...prevState, [timing]: deadline };
      localStorage.setItem("Deadlines", JSON.stringify(updatedDeadlines));
      return updatedDeadlines;
    });
  };

  const updateTaskTimeLeft = (timing) => {
    if (deadlines[timing] == null) return;

    const now = new Date();
    const deadlineDate = new Date(deadlines[timing]);
    const left = deadlineDate - now;

    if (left <= 0) {
      assignNewTask(timing);
      setNewDeadline(timing);
    } else {
      let timeLeftString = "";
      if (timing === "Daily") {
        const hoursLeft = Math.floor(left / (1000 * 60 * 60));
        const minutesLeft = Math.floor((left % (1000 * 60 * 60)) / (1000 * 60));
        timeLeftString = `${hoursLeft}h ${minutesLeft}m`;
      } else if (timing === "Weekly") {
        const daysLeft = Math.floor(left / (1000 * 60 * 60 * 24));
        const hoursLeft = Math.floor(
          (left % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        );
        timeLeftString = `${daysLeft}d ${hoursLeft}h`;
      } else if (timing === "Monthly") {
        const daysLeft = Math.floor(left / (1000 * 60 * 60 * 24));
        timeLeftString = `${daysLeft}d`;
      }
      setTimeLeft((prevState) => ({
        ...prevState,
        [timing]: timeLeftString,
      }));
    }
  };

  const handleDailyTaskCompleted = () => {
    console.log("hanlde daily");
    increaseTaskCount();

    setDailyChecked(true);

    setTimeout(() => {
      setDailyFade(true);
      setTimeout(() => {
        setDailyFade(false);
      }, 500);

      setTimeout(() => {
        assignNewTask("Daily");
        setDailyChecked(false);
        setNewDeadline("Daily");
      }, 500);
    }, 300);
  };

  const handleWeeklyTaskCompleted = () => {
    console.log("hanlde weekly");
    increaseTaskCount();

    setWeeklyChecked(true);

    setTimeout(() => {
      setWeeklyFade(true);
      setTimeout(() => {
        setWeeklyFade(false);
      }, 500);

      setTimeout(() => {
        assignNewTask("Weekly");
        setWeeklyChecked(false);
        setNewDeadline("Weekly");
      }, 500);
    }, 300);
  };

  const handleMonthlyTaskCompleted = () => {
    console.log("hanlde monthly");
    increaseTaskCount();

    setMonthlyChecked(true);

    setTimeout(() => {
      setMonthlyFade(true);
      setTimeout(() => {
        setMonthlyFade(false);
      }, 500);

      setTimeout(() => {
        assignNewTask("Monthly");
        setMonthlyChecked(false);
        setNewDeadline("Monthly");
      }, 500);
    }, 300);
  };

  useEffect(() => {
    const storedDeadlines = JSON.parse(localStorage.getItem("Deadlines"));
    if (storedDeadlines) {
      setDeadlines(storedDeadlines);
    }
  }, []);

  useEffect(() => {
    getTasks();
  }, [goal]);

  useEffect(() => {
    const intervals = {
      daily: setInterval(() => updateTaskTimeLeft("Daily"), 60000),
      weekly: setInterval(() => updateTaskTimeLeft("Weekly"), 3600000),
      monthly: setInterval(() => updateTaskTimeLeft("Monthly"), 86400000),
    };

    updateTaskTimeLeft("Daily");
    updateTaskTimeLeft("Weekly");
    updateTaskTimeLeft("Monthly");

    return () => Object.values(intervals).forEach(clearInterval);
  }, [deadlines]);

  useEffect(() => {
    let updatedTasks = [...tasks];

    if (
      taskList.Daily.length == 0 ||
      taskList.Weekly.length == 0 ||
      taskList.Monthly.length == 0 ||
      !tasks
    )
      return;

    const updateTasks = (timing, show) => {
      const hasTask = tasks.some((task) => task?.Timing === timing);
      if (!hasTask && show) {
        const task = getRandomTask(timing);
        updatedTasks.push(task);
        setTask(task, timing);
        setNewDeadline(timing);
      } else if (hasTask && !show) {
        updatedTasks = updatedTasks.filter((task) => task?.Timing !== timing);
        setTask(null, timing);

        if (deadlines[timing.toLowerCase()]) {
          setDeadlines((prevState) => {
            const updatedDeadlines = {
              ...prevState,
              [timing.toLowerCase()]: null,
            };
            localStorage.setItem("Deadlines", JSON.stringify(updatedDeadlines));
            return updatedDeadlines;
          });
        }
      } else if (hasTask && show) {
        const task = tasks.find((task) => task?.Timing === timing);
        if (task.Category == goal.trim()) {
          setTask(task, timing);
        } else {
          updatedTasks = updatedTasks.filter((task) => task?.Timing !== timing);
          const newTask = getRandomTask(timing);
          updatedTasks.push(newTask);
          setTask(newTask, timing);
          setNewDeadline(timing);
        }
      }
    };

    updateTasks("Daily", showDaily);
    updateTasks("Weekly", showWeekly);
    updateTasks("Monthly", showMonthly);

    putTasks(updatedTasks);
  }, [showDaily, showWeekly, showMonthly, taskList, goal]);

  return (
    <>
      {showDaily && userTasks.Daily && (
        <CustomCheckbox
          color="#FCE5A7"
          heading="Šiandien"
          image={day}
          task={userTasks.Daily.Name}
          handleCheckboxChange={handleDailyTaskCompleted}
          checked={dailyChecked}
          fade={dailyFade}
          timeLeft={`Likęs laikas: ${timeLeft.Daily}`}
          checkboxId="dailyCheck"
        />
      )}
      {showWeekly && userTasks.Weekly && (
        <CustomCheckbox
          color="#CDC2D2"
          heading="Šią savaitę"
          image={week}
          task={userTasks.Weekly.Name}
          handleCheckboxChange={handleWeeklyTaskCompleted}
          checked={weeklyChecked}
          fade={weeklyFade}
          timeLeft={`Likęs laikas: ${timeLeft.Weekly}`}
          checkboxId="weeklyCheck"
        />
      )}
      {showMonthly && userTasks.Monthly && (
        <CustomCheckbox
          color="#D1E5DD"
          heading="Šį mėnesį"
          image={month}
          task={userTasks.Monthly.Name}
          handleCheckboxChange={handleMonthlyTaskCompleted}
          checked={monthlyChecked}
          fade={monthlyFade}
          timeLeft={`Likęs laikas: ${timeLeft.Monthly}`}
          checkboxId="monthlyCheck"
        />
      )}
    </>
  );
}

export default TasksSection;
