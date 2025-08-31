import React, { useState } from "react";
import styles from "./PostAd.module.css";

function PostAd({ onClose }) {

  const [listingOption, setListingOption] = useState("exchange");

  const handleRadioChange = (event) => {
    setListingOption(event.target.value);
  }


  return (
    <div className={styles.modaloverlay}>
      <div className={styles.modalContent}>

          <button type="button" className={styles.closeButton} onClick={onClose}>
            X
          </button>

          <h2>Welcome ' User! '  Let's Post your Ad.</h2>
          <hr />

          <div className={styles.formalign}>

              <div>       

                  <label className={styles["label"]}>
                    Ad Title:
                    <br />
                    <input className={styles["input"]} type="text" placeholder="Enter ad title" />
                  </label>

                  <label className={styles["label"]}>
                    Description:
                    <br />
                    <textarea 
                    className={styles.textarea}
                    placeholder="Enter a description" 
                    rows="2"
                    />
                  </label>

              </div>

              <div className={styles.srow}> 
                  <div> 
                      <label className={styles.labelcategory}>
                        Item Category:
                        <br />
                        <select className={styles.select}>
                          <option value="electronics">Electronics</option>
                          <option value="furniture">Furniture</option>
                          <option value="sports_items">Sports Items</option>
                          <option value="other">Other</option>
                        </select>
                      </label>
                  </div>
                  
                  <div className="radiobtn"> 
                  <p className={styles.adtype}> Add Type :</p>
                      <label>
                        <input type="radio" name="addType" value="exchange" /> Exchange 
                      </label>
                      <label>
                        <input type="radio" name="addType" value="price_offer" /> Price Offer
                      </label>
                        
                  </div>
              
              </div>

              <div className={styles.trow}>
                <div> Add Item Images: </div>
                
                <div className={styles.boxContainer}>
                  {[...Array(4)].map((_, index) => (
                    <div key={index} className={styles.uploadBox}>+</div>
                  ))}
                </div>

              </div>

              <div className={styles.frow}>
                  <div> 
                  <button className={styles.addLocationButton}>
                    Ad Item Location
                  </button>
                  </div>
                  
                  <div> 
                    <p> Add Item Location and Gain more Reach</p>
                  </div>
              </div>

              <div className={styles.post}>
              <button className={styles.postButton}>
                    Post Your Ad
                  </button>
              </div>
            
                  
            </div>

          
        
      </div>
    </div>
  );
}

export default PostAd;
