import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

import User from "./User";
import Registration from "./Registration";
import Login from "./Login";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./HomePage";
import AboutPage from "./AboutPage";
import FieldSettingsPage from "./FieldSettingsPage";
import TimingSettingsPage from "./TimingSettingsPage";
import MyProfile from "./MyProfilePage/MyProfile";
import Payment from "./Payment/PaymentPage";
import SubscribtionHandler from "./Payment/SubscribtionHandler";
import React from "react";
import { jwtDecode } from "jwt-decode";

function App() {
  const [name, setName] = useState("");
  const [userID, setUserID] = useState("");
  const [userRole, setUserRole] = useState("");
  const [settings, setSettings] = useState({
    id: "",
    goal: "",
    dailyTasks: false,
    weeklyTasks: false,
    monthlyTasks: false,
  });
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    getUser();
  }, []);

  useEffect(() => {
    if (settings.id) {
      getSettings();
    }
  }, [settings.id]);

  const getUser = () => {
    const jwt = localStorage.getItem("jwt");
    if (!jwt) {
      // Handle unauthenticated state, redirect to login page or show error
      return;
    }

    const id = getClientIdFromToken(jwt);
    setUserID(id);

    axios
      .get(`https://localhost:7098/api/Client/${id}`)
      .then((result) => {
        setName(result.data.name);
        setUserID(result.data.ID);
        setUserRole(result.data.Role);
        setSettings((prevSettings) => ({
          ...prevSettings,
          id: result.data.SettingsID,
        }));
        //setTasks(result.data.Tasks ?? []);

        let json = localStorage.getItem("Tasks");
        if (!json) {
          localStorage.setItem("Tasks", JSON.stringify([]));
          setTasks([]);
        } else {
          setTasks(JSON.parse(json));
        }
      })
      .catch((error) => {
        //alert("Error fetching user data:", error);
      });

    return id;
  };

  const getClientIdFromToken = (token) => {
    try {
      const decoded = jwtDecode(token);
      return decoded.iss;
    } catch (error) {
      console.error("Error decoding JWT token:", error);
      return null;
    }
  };

  const getSettings = async () => {
    try {
      const result = await axios.get(
        `https://localhost:7098/api/Settings/${settings.id}`
      );
      setSettings({
        id: result.data.ID,
        goal: result.data.Goal,
        dailyTasks: result.data.daily_tasks,
        weeklyTasks: result.data.monthly_tasks,
        monthlyTasks: result.data.yearly_tasks,
      });
    } catch (error) {
      //alert("Error getting settings information");
    }
  };

  const logout = () => {
    const url = "https://localhost:7098/api/Client/logout";
    const headers = { Accept: "*/*" };
    const data = {};

    axios
      .post(url, data, { headers })
      .then(() => {
        setName("");
        setUserRole("");
        setUserID("");
        setSettings({
          id: "",
          goal: "",
          dailyTask: false,
          weeklyTask: false,
          monthlyTask: false,
        });

        localStorage.removeItem("jwt");
      })
      .catch((error) => {
        alert("Error:", error);
      });
  };

  const register = async (values) => {
    const settingsId = await createSettings();

    const url = "https://localhost:7098/api/Client";
    const data = {
      name: values.name,
      email: values.email,
      password: values.password,
      role: 0,
    };

    try {
      const result = await axios.post(url, data);
      const token = result.data.Token;
      localStorage.setItem("jwt", token);
      const userId = result.data.id;

      await saveSettings(
        settingsId,
        userId,
        values.name,
        values.email,
        values.password
      );

      localStorage.setItem("taskCount", 0);

      setUserID(userId);
      setName(values.name);
      return userId;
    } catch (error) {
      throw error;
    }
  };

  const createSettings = async () => {
    const url = "https://localhost:7098/api/Settings";
    const data = {};

    try {
      const result = await axios.post(url, data);
      const settingsId = result.data.ID;
      setSettings((prevSettings) => ({
        ...prevSettings,
        id: settingsId,
      }));
      return settingsId;
    } catch (error) {
      throw error;
    }
  };

  const saveSettings = async (settingsId, userId, name, email, password) => {
    const url = `https://localhost:7098/api/Client?id=${userId}`;
    const data = {
      id: userId,
      name: name,
      email: email,
      password: password,
      settingsId: settingsId,
    };

    try {
      await axios.put(url, data);
    } catch (error) {
      throw error;
    }
  };

  const setField = async (selectedField) => {
    const data = {
      id: settings.id,
      daily_tasks: settings.dailyTasks,
      monthly_tasks: settings.weeklyTasks,
      yearly_tasks: settings.monthlyTasks,
      goal: selectedField,
    };
    const url = `https://localhost:7098/api/Settings?id=${settings.id}`;

    try {
      await axios.put(url, data);
      setSettings((prevSettings) => ({
        ...prevSettings,
        goal: selectedField,
      }));
    } catch (error) {
      throw error;
    }
  };

  const setTiming = async (dailyTasks, weeklyTasks, monthlyTasks) => {
    const data = {
      id: settings.id,
      daily_tasks: dailyTasks,
      monthly_tasks: weeklyTasks,
      yearly_tasks: monthlyTasks,
      goal: settings.goal,
    };
    const url = `https://localhost:7098/api/Settings?id=${settings.id}`;

    try {
      await axios.put(url, data);
      setSettings((prevSettings) => ({
        ...prevSettings,
        dailyTasks: dailyTasks,
        weeklyTasks: weeklyTasks,
        monthlyTasks: monthlyTasks,
      }));
    } catch (error) {
      throw error;
    }
  };

  const putTasks = async (updatedTasks) => {
    localStorage.setItem("Tasks", JSON.stringify(updatedTasks));
    // try {
    //   const { data: existingUserData } = await axios.get(
    //     `https://localhost:7098/api/Client/${userID}`
    //   );

    //   const updatedUserData = {
    //     ...existingUserData,
    //     Tasks: updatedTasks,
    //   };

    //   console.log(updatedUserData);

    //   const response = await axios.put(
    //     `https://localhost:7098/api/Client?id=${userID}`,
    //     updatedUserData
    //   );
    //   console.log("Response from PUT request:", response);

    //   setTasks(updatedTasks);
    // } catch (error) {
    //   alert("Error updating tasks:", error);
    //   throw error;
    // }
  };

  const PrivateRoute = ({ element }) => {
    return userID ? element : <Navigate to="/registracija" />;
  };

  const PublicRoute = ({ element }) => {
    return !userID ? element : <Navigate to="/profilis" />;
  };

  function ScrollToTop() {
    const { pathname } = useLocation();

    useEffect(() => {
      window.scrollTo(0, 0);
    }, [pathname]);

    return null;
  }

  return (
    <BrowserRouter>
      <Header name={name} role={userRole} logout={logout} />
      <div className="App">
        <ScrollToTop />
        <Routes>
          <Route
            path="/registracija"
            element={
              <PublicRoute element={<Registration handlePost={register} />} />
            }
          />
          <Route path="/prenumerata" element={<Payment />} />
          <Route
            path="/prenumerata/success"
            element={<SubscribtionHandler />}
          />
          <Route
            path="/prisijungimas"
            element={
              <PublicRoute
                element={<Login getUser={getUser} userId={userID} />}
              />
            }
          />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/naudotojas" element={<User />} />
          <Route
            path="/profilis"
            element={
              <PrivateRoute
                element={
                  <MyProfile
                    tasks={tasks}
                    settings={settings}
                    clientName={name}
                    handleFieldButtonClick={setField}
                    handleTimingButtonClick={setTiming}
                    putTasks={putTasks}
                  />
                }
              />
            }
          />
          <Route path="/" element={<HomePage />} />
          <Route
            path="/personalizavimas/sritis"
            element={
              <PrivateRoute
                element={
                  <FieldSettingsPage
                    handleButtonClick={setField}
                    userId={userID}
                  />
                }
              />
            }
          />
          <Route
            path="/personalizavimas/daznis"
            element={
              <PrivateRoute
                element={
                  <TimingSettingsPage
                    handleButtonClick={setTiming}
                    userId={userID}
                  />
                }
              />
            }
          />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </div>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
