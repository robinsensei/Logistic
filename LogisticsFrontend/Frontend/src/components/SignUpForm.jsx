import React, { useState } from "react";
import styles from "../styles/SignUpForm.module.css";

const idTypes = [
  "Passport",
  "Driver's License",
  "National ID",
  "Student ID",
  "Other"
];

const SignUpForm = ({ onSubmit, onCancel }) => {
  const [form, setForm] = useState({
    email: "",
    firstname: "",
    lastname: "",
    password: "",
    contact: "",
    idNumber: "",
    idType: idTypes[0],
    image: null,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      const file = files[0];
      setForm((prev) => ({ ...prev, image: file }));
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => setImagePreview(reader.result);
        reader.readAsDataURL(file);
      } else {
        setImagePreview(null);
      }
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(form);
    }
  };

  return (
    <form className={styles.signUpForm} onSubmit={handleSubmit} autoComplete="off">
      <h2 style={{ textAlign: "center", color: "#0070f3", marginBottom: "1rem" }}>Sign Up</h2>
      <div className={styles.formGrid}>
        <div className={styles.inputGroup}>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="Enter your email"
            autoComplete="username"
          />
        </div>
        <div className={styles.inputGroup}>
          <label htmlFor="contact">Contact Number</label>
          <input
            id="contact"
            name="contact"
            type="tel"
            value={form.contact}
            onChange={handleChange}
            required
            placeholder="Enter your contact number"
          />
        </div>
        <div className={styles.inputGroup}>
          <label htmlFor="firstname">First Name</label>
          <input
            id="firstname"
            name="firstname"
            type="text"
            value={form.firstname}
            onChange={handleChange}
            required
            placeholder="Enter your first name"
          />
        </div>
        <div className={styles.inputGroup}>
          <label htmlFor="lastname">Last Name</label>
          <input
            id="lastname"
            name="lastname"
            type="text"
            value={form.lastname}
            onChange={handleChange}
            required
            placeholder="Enter your last name"
          />
        </div>
        <div className={styles.inputGroup}>
          <label htmlFor="password">Password</label>
          <div className={styles.passwordWrapper}>
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={handleChange}
              required
              placeholder="Enter your password"
              autoComplete="new-password"
            />
            <button
              type="button"
              className={styles.showPasswordBtn}
              onClick={() => setShowPassword((prev) => !prev)}
              tabIndex={-1}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>
        <div className={styles.inputGroup}>
          <label htmlFor="image">Profile Image</label>
          <input
            id="image"
            name="image"
            type="file"
            accept="image/*"
            onChange={handleChange}
          />
          {imagePreview && (
            <img
              src={imagePreview}
              alt="Preview"
              style={{ marginTop: "0.5rem", maxWidth: "120px", borderRadius: "8px" }}
            />
          )}
        </div>
        <div className={styles.inputGroup}>
          <label htmlFor="idNumber">ID Number</label>
          <input
            id="idNumber"
            name="idNumber"
            type="text"
            value={form.idNumber}
            onChange={handleChange}
            required
            placeholder="Enter your ID number"
          />
        </div>
        <div className={styles.inputGroup}>
          <label htmlFor="idType">ID Type</label>
          <select
            id="idType"
            name="idType"
            value={form.idType}
            onChange={handleChange}
            required
          >
            {idTypes.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>
      </div>
      <div className={styles.actions}>
        <button className={styles.button} type="submit">Sign Up</button>
        {onCancel && (
          <button
            type="button"
            className={styles.cancelButton}
            onClick={onCancel}
          >
            Cancel
          </button>
        )}
      </div>
      <div className={styles.footerNote}>
        <span>Already have an account?</span>
        <a href="/signin" className={styles.link}>Sign In</a>
      </div>
    </form>
  );
};

export default SignUpForm;