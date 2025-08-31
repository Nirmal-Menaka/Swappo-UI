import React from 'react';
import styles from './footer.module.css'; // Importing the CSS module

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.topBar}>
        <div className={styles.bottomlogo}>
        <img src="/icons/logohome.png" alt="SWA PPO Logo" className={styles.swappoImage} /><br />
          
        </div>

        <div className={styles.bottomHead}>
          <a href="#">About Us</a>
          <a href="#">Contact Us</a>
          <a href="#">Help Center</a>
          <a href="#">Follow On</a>

          <div className={styles.socialicon}> 
              <img src="icons/so/in.png" alt="Follow On"></img>
              <img src="icons//so/fb.png" alt="Follow On"></img>
              <img src="icons/so/tw.png" alt="Follow On"></img>
              <img src="icons/so/ins.png" alt="Follow On"></img>
          </div>
          
        </div>
      </div>

      <hr className={styles.hr} />

      <div className={styles.bottomBar}>
        <div className={styles.bottomContent}>
          <div >
            <a href="#">TERMS & CONDITIONS</a>
            <a href="#">PRIVACY POLICY</a>
          </div>
          <div >
            <p>Copyright 2025 © Swappo</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
