import React, { useState } from "react";
import styles from "./MyList.module.css";

const initialCardData = [
  { image: "icons/cat/12.png", title: "Football", text: "This is card number 1." },
  { image: "icons/cat/27.png", title: "Table", text: "This is card number 2." },
  { image: "icons/cat/15.png", title: "Soccer Shoes", text: "This is card number 3." },
  { image: "icons/cat/20.png", title: "Couch", text: "This is card number 4." },
  { image: "icons/cat/30.png", title: "Backpack", text: "This is card number 5." },
  { image: "icons/cat/33.png", title: "Water Bottle", text: "This is card number 6." },
  { image: "icons/cat/31.png", title: "Sleeping Bag", text: "This is card number 7." },
  { image: "icons/cat/18.png", title: "Jump Rope", text: "This is card number 8." },
];

function MyList({ onClose, cardCount }) {
  const [cardData, setCardData] = useState(initialCardData);
  const [showEditPopup, setShowEditPopup] = useState(false);
  const [selectedCardIndex, setSelectedCardIndex] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    images: ["", "", ""],
  });
  const [showConfirmRemove, setShowConfirmRemove] = useState(false);

  const handleRemove = (index) => {
    setSelectedCardIndex(index);
    setShowConfirmRemove(true);
  };

  const confirmRemove = () => {
    const updatedCardData = cardData.filter((_, i) => i !== selectedCardIndex);
    setCardData(updatedCardData);
    setShowConfirmRemove(false);
  };

  const cancelRemove = () => {
    setShowConfirmRemove(false);
  };

  const handleAdd = () => {
    const newCard = {
      image: "icons/newCard.png",
      title: `Card ${cardData.length + 1}`,
      text: `This is card number ${cardData.length + 1}.`,
    };
    setCardData([...cardData, newCard]);
  };

  const handleEditClick = (index) => {
    setSelectedCardIndex(index);
    setFormData({
      title: cardData[index].title,
      description: cardData[index].text,
      images: [cardData[index].image, "", ""],
    });
    setShowEditPopup(true);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleImageChange = (e, index) => {
    const updatedImages = [...formData.images];
    updatedImages[index] = e.target.value;
    setFormData({ ...formData, images: updatedImages });
  };

  const handleSave = () => {
    const updatedCardData = [...cardData];
    updatedCardData[selectedCardIndex] = {
      ...updatedCardData[selectedCardIndex],
      title: formData.title,
      text: formData.description,
      image: formData.images[0], // Assuming image 1 is primary
    };
    setCardData(updatedCardData);
    setShowEditPopup(false);
  };

  return (
    <div className={styles.modaloverlay}>
      <div className={styles.modalcontent}>
        <div style={{ width: "100%", textAlign: "left", marginBottom: "10px" }}>
          <h2 className={styles.containerTitle}>My Collection</h2>
          <p className={styles.containerDescription}>
            Manage your listed items for exchange. Edit or remove them as needed.
          </p>
        </div>

        <button className={styles.closebutton} onClick={onClose}>
          &times;
        </button>

        <div className={styles.gridContainer}>
          {cardData.slice(0, cardCount).map((card, index) => (
            <div
              key={index}
              className="card mb-3"
              style={{ maxWidth: "310px", height: "150px", overflow: "hidden" }}
            >
              <div className="row g-0" style={{ height: "100%" }}>
                <div
                  className="col-md-4"
                  style={{
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "#f8f9fa",
                  }}
                >
                  <img
                    src={card.image}
                    className="img-fluid rounded-start"
                    alt="..."
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div className="col-md-8" style={{ height: "100%", overflow: "hidden" }}>
                  <div
                    className="card-body"
                    style={{
                      textAlign: "left",
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    }}
                  >
                    <h5 className="card-title" style={{ marginBottom: "2px" }}>
                      {card.title}
                    </h5>
                    <div>
                      <div
                        className="card-text"
                        style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}
                      >
                        {card.text}
                      </div>
                      <p className="card-text" style={{ marginBottom: "5px" }}>
                        <small className="text-body-secondary">Last updated 3 mins ago</small>
                      </p>
                    </div>
                    <div>
                      <button className={styles.editBtn} onClick={() => handleEditClick(index)}>
                        Edit
                      </button>
                      <button
                        className={styles.removeBtn}
                        onClick={() => handleRemove(index)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <div
            className="card mb-3"
            style={{
              maxWidth: "310px",
              height: "150px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#f8f9fa",
              cursor: "pointer",
              background: "#e0e0e0",
              borderRadius: "10px",
            }}
            onClick={handleAdd}
          >
            <div
              style={{
                fontSize: "30px",
                fontWeight: "bold",
                color: "#007bff",
                textAlign: "center",
              }}
            >
              +
            </div>
          </div>
        </div>
      </div>

      {/* Edit Popup */}
      {showEditPopup && (
        <div className={styles.editPopupOverlay}>
          <div className={styles.editPopupContent}>
            <h3>Edit Item Info</h3>
            <div className={styles.formcontainer}>
              <div>
                <label>Title</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleFormChange}
                  placeholder="Enter title"
                />

                <label>Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleFormChange}
                  placeholder="Enter description"
                />
              </div>

              <div>
                <label>Images</label>
                {formData.images.map((img, index) => (
                  <input
                    key={index}
                    type="text"
                    value={img}
                    onChange={(e) => handleImageChange(e, index)}
                    placeholder={`Enter image ${index + 1} URL`}
                  />
                ))}
              </div>
            </div>

            <div className={styles.flex2}>
              <div>
                <button className={styles.updateLocationBtn}>Update Location</button>
              </div>
              <div>
                <label>Select Category</label>
                <select
                  name="category"
                  onChange={handleFormChange}
                  value={formData.category}
                >
                  <option value="category1">Electronics</option>
                  <option value="category2">Sports</option>
                  <option value="category3">Furniture</option>
                  <option value="category4">Outdoor and travel</option>
                </select>
              </div>
            </div>

            <button className={styles.saveBtn} onClick={handleSave}>
              Re-Post Ad
            </button>
            <button className={styles.cancelBtn} onClick={() => setShowEditPopup(false)}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Confirmation Remove Popup */}
      {showConfirmRemove && (
        <div className={styles.confirmRemoveOverlay}>
          <div className={styles.confirmRemoveContent}>
            <h3>Are you sure you want to remove this item?</h3>
            <div className={styles.removeActions}>
              <button className={styles.confirmRemoveBtn} onClick={confirmRemove}>
                Yes, Remove
              </button>
              <button className={styles.cancelRemoveBtn} onClick={cancelRemove}>
                No, Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MyList;
