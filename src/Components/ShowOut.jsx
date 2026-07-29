import React from "react";
import { Outlet, Link } from "react-router-dom";
import ModernBentoFooter from "./Footer";
import { NavBar } from "./NavBar";
import AIAssistant from "./AIAssistant";

export const ShowOut = () => {
  return (
    <div>
        <NavBar />
      

      <main>
        <Outlet />
      </main>

     <ModernBentoFooter />
     <AIAssistant />
    </div>
  );
};
