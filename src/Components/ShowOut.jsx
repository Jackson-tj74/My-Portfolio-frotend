import { Outlet } from "react-router-dom";
import ModernBentoFooter from "./Footer";
import { NavBar } from "./NavBar";
import AIAssistant from "./AIAssistant";

export const ShowOut = () => {
  return (
    <div className="portfolio-site">
        <a href="#main" className="skip-link">Skip to content</a>
        <NavBar />
      <main id="main">
        <Outlet />
      </main>

     <ModernBentoFooter />
     <AIAssistant />
    </div>
  );
};
