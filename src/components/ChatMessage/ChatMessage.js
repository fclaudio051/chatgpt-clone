// No arquivo ChatMessage.js

import React from "react";
import "./ChatMessage.css";
import Avatar from "../../assets/avatar";

export const ChatMessage = ({ message }) => {
  return (
    <div
      className={`chat-message ${message.user === "gpt" ? "gemine" : "user"}`}
    >
      <div className="chat-message-center">
        {message.user === "gpt" && (
          <div className="avatar gemine">
            <Avatar />
          </div>
        )}

        <div className="message-text">{message.message}</div>

        {message.user !== "gpt" && <div className="avatar user"></div>}
      </div>
    </div>
  );
};
