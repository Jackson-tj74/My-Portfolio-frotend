import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Home } from "./Pages/Home";
import { ShowOut } from "./Components/ShowOut";
import { AboutI } from "./Pages/AboutI";
import { Projects } from "./Pages/Projects";
import { Services } from "./Pages/Services";
import { ContactUs } from "./Pages/ContactUs";
import { LoginPage } from "./Pages/LoginPage";
import { DashboardPage } from "./Pages/DashboardPage";
import { SettingsPage } from "./Pages/SettingsPage";
import ProtectedRoute from "../ProtectedRoutes";
import ContentManager from "./Components/Dasboboard/ContentManager";
import NotificationsPage from "./Pages/NotificationsPage";
import AboutManager from "./Components/Dasboboard/AboutManager";
import AppErrorBoundary from "./Components/AppErrorBoundary";

function App() {
  return (
    <BrowserRouter>
      <AppErrorBoundary>
      <main id="main">
      <Routes>
      
        <Route path="/" element={<ShowOut />}>
          <Route index element={<Home />} />
          <Route path="about" element={<AboutI />} />
          <Route path="projects" element={<Projects />} />
          <Route path="services" element={<Services />} />
          <Route path="contact-me" element={<ContactUs />} />
        </Route>
           <Route path="/login" element={< LoginPage/>} />
         
             <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
           <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <SettingsPage />
               </ProtectedRoute>
            }
            />
           <Route path="/dashboard/content" element={<ProtectedRoute><ContentManager /></ProtectedRoute>} />
           <Route path="/dashboard/content/:kind" element={<ProtectedRoute><ContentManager /></ProtectedRoute>} />
           <Route path="/dashboard/about" element={<ProtectedRoute><AboutManager /></ProtectedRoute>} />
           <Route path="/dashboard/notifications" element={<ProtectedRoute><NotificationsPage /></ProtectedRoute>} />
           <Route path="/dashboard/messages" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
        
        <Route path="*" element={<Home />} />
      </Routes>
      </main>
      </AppErrorBoundary>
    </BrowserRouter>
  );
}

export default App;
