import React from "react";
import styles from "../styles/HeroSection.module.css";
import busPic from "../assets/BusPicture.jpeg";
import SignForm from "../components/SignInForm"; 

const HeroSection = ({ showSignIn, onCancelSignIn, id }) => (
  <section
    id={id}
    className={styles.hero}
    style={{
      backgroundImage: `url(${busPic})`
    }}
    role="banner"
    aria-label="Hero section with UrbanSync branding"
  >
    <div className={styles.overlay}></div>
    <div className={styles.heroFlex}>
      <div className={styles.heroLeft}>
  <span className={styles.heroTitle}>UrbanSync</span>
  <span className={styles.heroSubtitle}>Smart Urban Transport Management System</span>
</div>
      <div className={styles.heroRight}>
  <div className={styles.heroDescription}>
    <span className={styles["desc-large"]}>
      UrbanSync is a comprehensive mobile and web-based platform
    </span>
    <span className={styles["desc-medium"]}>
      designed to monitor and manage bus transportation systems across Quezon City,
    </span>
    <span className={styles["desc-small"]}>
      enhancing route tracking, scheduling, and commuter convenience.
    </span>
  </div>
</div>
    </div>
  </section>
);

export default HeroSection;