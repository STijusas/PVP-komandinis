import React, { useState, useEffect } from "react";
import styles from "./checkout.module.css";
import productImg from "../pictures/product.png";

const Item = ({ subscription }) => (
  <section>
    <div className={styles.product}>
      <img className={styles.productImg} src={productImg} />
      <div className={styles.description}>
        <h3 className={styles.productTitle}>GROWITY Prenumerata</h3>
        <p className={styles.details}>1 mėnesio kaina:</p>
        {/* {subscription && subscription.count >= 3 ? (
          <h5 className={styles.price}>5.00</h5>
        ) : (
          <h5 className={styles.price}>
            <s>5.00€</s> 2.00€
          </h5>
        )} */}
        <h5 className={styles.price}>
          <s>5.00€</s> 2.00€
        </h5>
      </div>
    </div>
    {/* <form action="/create-checkout-session" method="POST">
      <button className={styles.checkoutBtn} type="submit">
        Checkout
      </button>
    </form> */}
    <button className={styles.checkoutBtn} onClick={handleClick}>
      Pirkti
    </button>
  </section>
);

const handleClick = () => {
  window.location.href = "https://buy.stripe.com/test_00g7tWavBgnRgcUbIK";
};

const Message = ({ message }) => (
  <section className={styles.messageContainer}>
    <p className={styles.messageText}>{message}</p>
  </section>
);

function Checkout() {
  const [message, setMessage] = useState("");
  const [subscription, setSubscribtion] = useState(null);

  useEffect(() => {
    const subscriptionData = JSON.parse(localStorage.getItem("subscription"));
    if (subscriptionData) {
      // const { startDate, count } = subscriptionData;
      // setSubscribtion({ startDate: new Date(startDate), count });
      setSubscribtion(subscriptionData);
    }
  }, []);

  // const handleRenewSubscription = () => {
  //   const currentCount = subscription ? subscription.count : 0;
  //   const newSubscriptionData = {
  //     startDate: new Date(),
  //     count: currentCount + 1,
  //   };
  //   localStorage.setItem("subscription", JSON.stringify(newSubscriptionData));
  //   setSubscribtion(newSubscriptionData);
  // };

  // useEffect(() => {
  //   const query = new URLSearchParams(window.location.search);

  //   if (query.get("success")) {
  //     handleRenewSubscription();
  //     setMessage("Subscription renewed!");
  //   }

  //   if (query.get("canceled")) {
  //     setMessage("Order canceled.");
  //   }
  // }, []);

  return message ? (
    <Message message={message} />
  ) : (
    <Item subscription={subscription} />
  );
}

export default Checkout;
