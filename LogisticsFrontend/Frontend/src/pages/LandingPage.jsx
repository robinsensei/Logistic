import React, { useState, useEffect } from "react";
import HeroSection from "../sections/HeroSection";
import Navbar from "../components/Navbar";
import ContactSection from "../sections/ContactSection";
import RoutesPage from "./RoutesPage";
import SchedulePage from "./SchedulePage";
import AnnouncementsPage from './AnnouncementsPage';
import HowToRidePage from './HowToRidePage';
import FAQsPage from './FAQsPage';

const SECTION_ANCHORS = [
  { id: "hero", label: "Hero" },
  { id: "routes", label: "Routes" },
  { id: "schedule", label: "Schedule" },
  { id: "tracking", label: "Tracking" },
  { id: "announcements", label: "Announcements" },
  { id: "how-to-ride", label: "Ride?" },
  { id: "faq", label: "FAQs" },
  { id: "contact", label: "Contact" }
];

const Section = ({ id, children, style }) => (
  <section
    id={id}
    style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      scrollMarginTop: "80px", 
      ...style
    }}
  >
    {children}
  </section>
);

const LandingPage = () => {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
     
      if (window.scrollY === 0) {
        setActiveSection("hero");
        if (window.location.hash !== "#hero") {
          history.replaceState(null, "", "#hero");
        }
        return;
      }

      let current = SECTION_ANCHORS[0].id;
      for (let i = SECTION_ANCHORS.length - 1; i >= 0; i--) {
        const section = SECTION_ANCHORS[i];
        const el = document.getElementById(section.id);
        if (el) {
          const rect = el.getBoundingClientRect();

          if (rect.top <= 80) {
            current = section.id;
            break;
          }
        }
      }
      setActiveSection(current);


      if (window.location.hash !== `#${current}`) {
        history.replaceState(null, "", `#${current}`);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });


    if (window.location.hash) {
      const hash = window.location.hash.replace("#", "");
      const el = document.getElementById(hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        setActiveSection(hash);
      }
    }

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <Navbar
        sectionAnchors={SECTION_ANCHORS}
        activeSection={activeSection}
        useGsapScroll
      />
      <div>
        <Section id="hero">
          <HeroSection />
        </Section>
        <Section id="routes">
          <RoutesPage />
        </Section>
        <Section id="schedule">
          <SchedulePage />
        </Section>
        <Section id="tracking">
          <h2>Tracking</h2>
        </Section>
        <Section id="announcements">
          <AnnouncementsPage />
        </Section>
        <Section id="how-to-ride">
          <HowToRidePage />
        </Section>
        <Section id="faq">
          <FAQsPage/>
        </Section>
        <Section id="contact">
          <ContactSection />
        </Section>
      </div>
    </>
  );
};

export default LandingPage;