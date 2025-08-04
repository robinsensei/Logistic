import React from "react";
import styles from "../styles/FooterSection.module.css";

const FooterSection = () => (
  <footer className={styles.footer}>
    <p>&copy; {new Date().getFullYear()} Your Company. All rights reserved.</p>
  </footer>
);

export default FooterSection;