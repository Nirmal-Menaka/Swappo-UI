import React from "react";
import "./ChatModel.css";

function ChatModel({ onClose, isOpen }) {
  return (
    <div className={`chat-panel ${isOpen ? "open" : ""}`}>
      <div className="chat-panel-content">

        <button className="close-chat-button" onClick={onClose}>X</button>

        <img src="icons/chtpanelLG.png" className="chtplanelg" alt="Chat Logo" />
        <h2>Welcome to live chat</h2>

        <div className="chat-container">

          <div className="chat-box">
            <div className="chat-message">Hello! How can I help you?</div>
            <div className="chat-message">Please ask your questions here.</div>
          </div>

          <input type="text" className="chat-input" placeholder="Type your message..." />
          <button className="send-button">Send</button>
          
        </div>

      </div>
    </div>
  );
}

export default ChatModel;
