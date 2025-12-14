import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const SubscriptionHandler = () => {
  const navigate = useNavigate();

  useEffect(() => {
    console.log("hello");
    handleRenewSubscription();

    navigate("/profilis");
  }, [navigate]);

  const handleRenewSubscription = () => {
    console.log("handle");
    const newSubscriptionDate = new Date();
    localStorage.setItem("subscription", JSON.stringify(newSubscriptionDate));
  };

  return null;
};

export default SubscriptionHandler;
