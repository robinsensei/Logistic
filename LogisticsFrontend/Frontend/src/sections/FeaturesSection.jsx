import React from "react";
import styles from "../styles/FeaturesSection.module.css";

const features = [
  {
    title: "Fast Setup",
    description: "Get your site up and running in seconds with Vite.",
  },
  {
    title: "Modern Design",
    description: "Sleek, responsive layouts that look great on any device.",
  },
  {
    title: "Easy Customization",
    description: "Tweak colors, fonts, and layouts to match your brand.",
  },
];

const FeaturesSection = () => (
  <section className={styles.features}>
    <h2>Features</h2>
    <div className={styles.grid}>
      {features.map((feature, idx) => (
        <div key={idx} className={styles.card}>
          <h3>{feature.title}</h3>
          <p>{feature.description}</p>
        </div>
      ))}
    </div>
  </section>
);

export default FeaturesSection;