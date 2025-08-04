import React, { useRef, useState, useEffect } from "react";
import styles from "../styles/AnnouncementsPage.module.css";

const announcements = [
  {
    id: 1,
    title: "Libreng Sakay Updates",
    description:
      "Get the latest schedules, routes, and participating buses offering free rides to commuters across key locations.",
  },
  {
    id: 2,
    title: "Route & Schedule Notices",
    description:
      "Important updates about route modifications, new pickup points, and schedule adjustments for public buses and jeeps.",
  },
  {
    id: 3,
    title: "Official Transport Announcements",
    description:
      "Announcements released by government transport agencies regarding service improvements, temporary suspensions, and safety reminders.",
  },
  {
    id: 4,
    title: "Public Transit Alerts",
    description:
      "Real-time alerts and service notifications to help you plan your daily commute better and avoid delays.",
  },
  {
    id: 5,
    title: "Pampasaherong Paalala",
    description:
      "Mga opisyal na abiso ukol sa pampublikong sakayan, kasama na ang libreng sakay, bagong ruta, at pansamantalang pagbabago sa biyahe.",
  },
  {
    id: 6,
    title: "Transport Service Bulletins",
    description:
      "All scheduled maintenance, new bus route launches, and important commuter information in one place.",
  },
  {
    id: 7,
    title: "Daily Commuter Guide",
    description:
      "Plan your day better with daily updates on transport availability, rush hour advisories, and service enhancements.",
  },
];

const CARD_WIDTH = 350 + 24; // card width + gap (adjust gap if needed)

const AnnouncementsPage = () => {
  const scrollRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const resumeTimeout = useRef(null);

  // Duplicate for seamless loop
  const loopAnnouncements = [...announcements, ...announcements];

  // Manual scroll handlers
  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -CARD_WIDTH, behavior: "smooth" });
    }
  };
  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: CARD_WIDTH, behavior: "smooth" });
    }
  };

  // Pause animation
  const handlePause = () => {
    setIsPaused(true);
    if (resumeTimeout.current) clearTimeout(resumeTimeout.current);
  };

  // Resume animation after 3s
  const handleResume = () => {
    if (resumeTimeout.current) clearTimeout(resumeTimeout.current);
    resumeTimeout.current = setTimeout(() => setIsPaused(false), 3000);
  };

  // Track active card for dot pagination
  useEffect(() => {
    const handleScroll = () => {
      if (scrollRef.current) {
        const scrollLeft = scrollRef.current.scrollLeft;
        const idx = Math.round(scrollLeft / CARD_WIDTH) % announcements.length;
        setActiveIndex(idx);
      }
    };
    const el = scrollRef.current;
    if (el) el.addEventListener("scroll", handleScroll);
    return () => {
      if (el) el.removeEventListener("scroll", handleScroll);
      if (resumeTimeout.current) clearTimeout(resumeTimeout.current);
    };
  }, []);

  return (
    <div id="announcements" className={styles.pageContainer}>
      <h1 className={styles.mainTitle}>Announcements</h1>
      <div className={styles.carouselControls}>
        <button onClick={scrollLeft} className={styles.carouselBtn}>
          ◀
        </button>
        <button onClick={scrollRight} className={styles.carouselBtn}>
          ▶
        </button>
      </div>
      <div className={styles.announcementsCarousel} ref={scrollRef}>
        <div
          className={`${styles.carouselTrack} ${isPaused ? styles.paused : ""}`}
        >
          {loopAnnouncements.map((announcement, idx) => (
            <div
              key={idx}
              className={styles.announcementCard}
              onMouseDown={handlePause}
              onMouseUp={handleResume}
              onMouseLeave={handleResume}
              onTouchStart={handlePause}
              onTouchEnd={handleResume}
            >
              <h3 className={styles.cardTitle}>{announcement.title}</h3>
              <p className={styles.cardDescription}>{announcement.description}</p>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.dotsContainer}>
        {announcements.map((_, idx) => (
          <span
            key={idx}
            className={`${styles.dot} ${
              activeIndex === idx ? styles.activeDot : ""
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default AnnouncementsPage;