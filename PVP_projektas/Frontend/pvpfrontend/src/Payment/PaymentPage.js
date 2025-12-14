import React from "react";
import Checkout from "./Checkout";
import styles from "./paymentPage.module.css";
import bubbles from "../pictures/bubbles_forms.png";
import discount from "../pictures/discount.png";

function PaymentPage() {
  return (
    <div className={styles.paymentPage}>
      <img
        src={discount}
        alt="60% discount"
        className={styles.discountImg}
      ></img>
      <section className={styles.checkoutContainer}>
        <div className={styles.checkoutWhite}>
          <Checkout />
        </div>
        <p className={styles.discount}>
          <span className={styles.discountCode}>Nuolaidos kodas </span>GROWITY60
        </p>
      </section>
      <img src={bubbles} alt="Bubbles" className="bottom-image" />
    </div>
  );
}

export default PaymentPage;
