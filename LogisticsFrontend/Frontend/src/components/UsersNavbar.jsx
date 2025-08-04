import React from "react";
import styles from "../styles/UsersNavbar.module.css";

const UsersNavbar = ({ title }) => (
  <nav className={styles.navbar}>
    <span className={styles.title}>{title}</span>
    <div className={styles.right}>
      <button className={styles.signOutButton}>Sign Out</button>
    </div>
  </nav>
);

export default UsersNavbar;