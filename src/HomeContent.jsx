import React from "react";
import styles from "./HomeContent.module.css";  // Import CSS module

const HomeContent = ({ onGetStartedClick }) => {
  return (
    <div className={styles["home-container"]}>
      <div className={styles.setlocContainer}>
        <div className={styles.setlocinfo}> 
          <h1>Set Your Location Now</h1>
          <h2>& Unlock Smart Trading!</h2>
          <p>
            Our platform helps you find the best exchange deals by prioritizing items near you.<br /> 
            Set your location to get personalized item listings, connect with nearby traders, 
            <br />and make faster, more convenient swaps.
          </p>
        </div>
        <button className={styles.setlocButton} onClick={onGetStartedClick}>
          Get Started
        </button>
      </div>
    </div>
  );
};

export default HomeContent;
