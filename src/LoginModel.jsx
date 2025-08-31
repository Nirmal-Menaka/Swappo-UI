import React, { useState } from "react";
import styles from "./LoginModel.module.css"; // Importing as a CSS module

function LoginModel({ onClose }) {
  const [isCreateAccount, setIsCreateAccount] = useState(false);

  const handleCreateAccount = () => {
    setIsCreateAccount(true);
  };

  const handleBackToLogin = () => {
    setIsCreateAccount(false);
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <div className={styles.modalImage}>
          <img
            src="icons/create.jpg"
            alt="Create Account"
            className={isCreateAccount ? styles.active : ""}
          />
          <img
            src="icons/login.jpg"
            alt="Login"
            className={!isCreateAccount ? styles.active : ""}
          />
        </div>

        {!isCreateAccount ? (
          <div className={styles.formSection}>
            <button type="button" className={styles.closeButton} onClick={onClose}>
              X
            </button>
            
            <div className={styles.welcomeContainer}>
              <p3>Welcome!</p3>
              <p4>Sign in to your Account</p4>
            </div>

            
            <form>
              <label>
                Username:<br />
                <input type="text" placeholder="Enter username" className={styles.inputField} />
              </label>
              <br />
              <label>
                Password:<br />
                <input type="password" placeholder="Enter password" className={styles.inputField} />
              </label>
              <br />
              <p>Forgot Password?</p><br />
              
            </form>

            

            <div className={styles.buttonGroup}>
              <button type="submit" className={styles.signinButton}>SIGN IN</button>
              <button type="submit" className={styles.signupButton} onClick={handleCreateAccount} >SIGN UP</button>
            </div><br/>

            <p2>OR LOGIN WITH</p2><br />

            <div className={styles.socialIcons}>
              <img src="icons/fb.png" alt="Google" className={styles.socialIcon} />
              <img src="icons/google.png" alt="Facebook" className={styles.socialIcon} />
              <img src="icons/in.png" alt="LinkedIn" className={styles.socialIcon} />
            </div>

          </div>
        ) : (
          <div className={styles.formSection}>
            <button type="button" className={styles.closeButton} onClick={onClose}>
              X
            </button>
            <h2>Create Account</h2><br />
            <hr className={styles.separatedhr} />
            
            <form>
              <label>
                Full Name:<br />
                <input type="text" placeholder="Enter full name" className={styles.inputField} />
              </label>
              <br />
              <label>
                Email:<br />
                <input type="email" placeholder="Enter email" className={styles.inputField} />
              </label>
              <br />
              <label>
                Password:<br />
                <input type="password" placeholder="Enter password" className={styles.inputField} />
              </label>
              <br />
              
              
              <button type="submit" className={styles.signupButton}>Sign Up</button><br /><br />
              <a href="#" onClick={handleBackToLogin} className={styles.link}>Back to Login</a>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default LoginModel;
