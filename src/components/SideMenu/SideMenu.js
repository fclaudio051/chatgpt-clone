import React from "react";
import "./SideMenu.css";

export const SideMenu = ({ handleNewChat }) => {
  return (
    <aside className="sidemenu">
      <div className="sidemenu-button" onClick={handleNewChat}>
        <span>+</span>
        Novo Chat
      </div>
    </aside>
  );
};

export default SideMenu;
