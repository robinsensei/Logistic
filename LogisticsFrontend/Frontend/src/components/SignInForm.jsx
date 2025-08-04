import React, { useState } from "react";
import styles from "../styles/SignInForm.module.css";
import { Link } from "react-router-dom";

const SignInForm = ({ onSubmit }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit({ email, password });
    }
  };

  return (
    <div className={styles.signInFormWrapper}>
      <div className={styles.leftSide}>
        <h2 className={styles.leftTitle}>Free ride for all person of Quezon City</h2>
        <p className={styles.leftSubtitle}>
          Enjoy convenient and free transportation services exclusively for Quezon City residents.
        </p>
      </div>
      <form className={styles.signInForm} onSubmit={handleSubmit} autoComplete="off">
        <h2 className={styles.title}>Sign In</h2>
        <div className={styles.inputGroup}>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            placeholder="Enter your email"
            autoComplete="username"
          />
        </div>
        <div className={styles.inputGroup}>
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            placeholder="Enter your password"
            autoComplete="current-password"
          />
        </div>
        <button className={styles.button} type="submit">Sign In</button>
        <div className={styles.signupPrompt}>
          <span>Don't have an account?</span>{" "}
          <Link to="/signup" className={styles.signupLink}>Sign Up</Link>
        </div>
      </form>
    </div>
  );
};

export default SignInForm;