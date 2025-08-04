import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import RoutesPage from "./pages/RoutesPage"; // Import the correct component
import HowToRidePage from "./pages/HowToRidePage";
import FAQsPage from "./pages/FAQsPage";
import AnnouncementsPage from "./pages/AnnouncementsPage";
import LandingPage from "./pages/LandingPage";
import SignInPage from "./pages/SignInPage";
import SignUpPage from "./pages/SignUpPage";
import AdminDashboard from "./pages/AdminDashboard";
import AddRoutesPage from "./pages/AddRoutesPage";
import AddBusPage from "./pages/AddBusPage";
import AddUserPage from "./pages/AddUserPage";
import PlanRoutePage from "./pages/PlanRoutePage";
import AddSchedulePage from "./pages/AddSchedulePage";
import ClientAccountPage from "./pages/ClientAccountPage";
import StopsPage from "./pages/StopsPage";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";

// GSAP and ScrollToPlugin
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
gsap.registerPlugin(ScrollToPlugin);

// Empty public page components (replace with your real pages if needed)
const SchedulePage = () => <div id="schedule" style={{ minHeight: "100vh", padding: "4rem" }}><h2>Schedule</h2></div>;
const TrackingPage = () => <div id="tracking" style={{ minHeight: "100vh", padding: "4rem" }}><h2>Track</h2></div>;
const ContactPage = () => <div id="contact" style={{ minHeight: "100vh", padding: "4rem" }}><h2>Contact</h2></div>;

// GSAP scroll handler component for public routes only (NOT LandingPage)
function ScrollToSectionOnRouteChange() {
  const location = useLocation();

  useEffect(() => {
    // Don't run GSAP scroll logic on LandingPage
    if (location.pathname === "/") return;

    // Map path to section id
    const pathToId = {
      "/routes": "routes",
      "/schedule": "schedule",
      "/tracking": "tracking",
      "/announcements": "announcements",
      "/how-to-ride": "how-to-ride",
      "/faq": "faq",
      "/contact": "contact",
    };
    const sectionId = pathToId[location.pathname];
    if (sectionId) {
      const el = document.getElementById(sectionId);
      if (el) {
        gsap.to(window, { duration: 1, scrollTo: { y: el, offsetY: 60 } });
      }
    }
  }, [location.pathname]);

  return null;
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/signin" element={<SignInPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/viewroutes" element={<RoutesPage />} />
          <Route path="/schedule" element={<SchedulePage />} />
          <Route path="/tracking" element={<TrackingPage />} />
          <Route path="/announcements" element={<AnnouncementsPage />} />
          <Route path="/how-to-ride" element={<HowToRidePage />} />
          <Route path="/faq" element={<FAQsPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Protected Admin Routes (DO NOT CHANGE) */}
          <Route element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
            <Route path="/dashboard" element={<AdminDashboard />} />
            <Route path="/dashboard/add-routes" element={<AddRoutesPage />} />
            <Route path="/dashboard/add-bus" element={<AddBusPage />} />
            <Route path="/dashboard/add-users" element={<AddUserPage />} />
            <Route path="/dashboard/plan-a-routes" element={<PlanRoutePage />} />
            <Route path="/dashboard/add-schedule" element={<AddSchedulePage />} />
            <Route path="/dashboard/client-account-activation" element={<ClientAccountPage />} />
            <Route path="/dashboard/stop" element={<StopsPage />} />
          </Route>
        </Routes>
        <ScrollToSectionOnRouteChange />
      </Router>
    </AuthProvider>
  );
}

export default App;