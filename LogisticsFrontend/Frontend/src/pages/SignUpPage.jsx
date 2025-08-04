import React from "react";
import Navbar from "../components/Navbar";
import SignUpForm from "../components/SignUpForm";
import styles from "../styles/SignUpForm.module.css";
import busPic from "../assets/BusPicture.jpeg";
import { useNavigate } from "react-router-dom";
const SignUpPage = () => (
  <>
    <div
      className={styles.pageBackground}
      style={{
        backgroundImage: `url(${busPic})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        position: "fixed",
        inset: 0,
        zIndex: 0,
        minHeight: "100vh",
        width: "100vw"
      }}
      aria-hidden="true"
    />
    <div className={styles.pageWrapper}>
      <Navbar />
      <div className={styles.centeredContent}>
        <SignUpForm />
      </div>
    </div>
  </>
);

export default SignUpPage;