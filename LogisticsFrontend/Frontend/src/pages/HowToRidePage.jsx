import React from "react";
import styles from "../styles/HowToRidePage.module.css";

const steps = [
  {
    title: "✅ Step 1: Register Your Account",
    points: [
      "Create your commuter profile using the official registration page.",
      "Make sure to enter accurate personal information.",
    ],
  },
  {
    title: "✅ Step 2: Receive Your QR Code",
    points: [
      "After successful registration, you will receive a unique QR code:",
      "• Download or screenshot it.",
      "• Save it in your phone or print a copy.",
    ],
  },
  {
    title: "✅ Step 3: Go to the Bus Terminal or Stop",
    points: ["Wait at designated loading areas for participating buses."],
  },
  {
    title: "✅ Step 4: Scan Your QR Code When Boarding",
    points: [
      "You can scan your QR in two ways:",
      "• With the conductor's device",
      "• At the automated scanner inside the bus",
      "🚍 Your ride will be recorded instantly. This helps monitor capacity, track usage, and validate free ride programs like Libreng Sakay.",
    ],
  },
  {
    title: "✅ Step 5: Enjoy Your Ride",
    points: [
      "Take your seat or hold onto the handrails.",
      "Observe transport safety protocols.",
    ],
  },
  {
    title: "✅ Step 6: Prepare to Alight",
    points: [
      "Press the stop signal or inform the conductor when nearing your destination.",
    ],
  },
];

const reminders = [
  "Free rides apply only on selected routes.",
  "Always check announcements for updates.",
  "Show valid ID or QR-based pass if required.",
];

const tips = [
  "Prepare exact change if fare is required.",
  "Give way to seniors, PWDs, and pregnant passengers.",
  "Follow safety and cleanliness protocols at all times.",
];

const HowToRidePage = () => (
  <div id="how-to-ride" className={styles.pageContainer}>
    <h1 className={styles.mainTitle}>How to Ride?</h1>
    <div className={styles.flexContainer}>
      <div className={styles.infoCard}>
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>💳 Libreng Sakay Reminders</h2>
          <ul className={styles.reminderList}>
            {reminders.map((reminder, index) => (
              <li key={index} className={styles.reminderItem}>{reminder}</li>
            ))}
          </ul>
        </div>
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>📌 Commuter Tips</h2>
          <ul className={styles.tipList}>
            {tips.map((tip, index) => (
              <li key={index} className={styles.tipItem}>{tip}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className={styles.stepsCard}>
        <h2 className={styles.subHeader}>Step-by-Step Guide</h2>
        {steps.map((step, index) => (
          <div key={index} className={styles.stepContent}>
            <h3 className={styles.itemTitle}>{step.title}</h3>
            <div className={styles.itemDescription}>
              {step.points.map((point, pIndex) => (
                <p key={pIndex} className={styles.point}>{point}</p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default HowToRidePage;