import React, { useState, useEffect } from "react";
import styles from "../styles/AddBusForm.module.css";

const AddBusForm = ({
  onSubmit,
  isLoading,
  serverError,
  initialData = null, 
}) => {
  const [formData, setFormData] = useState({
    plateNumber: "",
    model: "",
    capacity: "",
    status: "ACTIVE",
  });


  useEffect(() => {
    if (initialData) {
      setFormData({
        plateNumber: initialData.plateNumber || "",
        model: initialData.model || "",
        capacity: initialData.capacity || "",
        status: initialData.status || "ACTIVE",
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      capacity: Number(formData.capacity),
      id: initialData?.id, 
    });
  };

  return (
    <div className={styles.formContainer}>
      <h3>{initialData ? "Edit Bus" : "Add a New Bus"}</h3>
      <form onSubmit={handleSubmit}>
        <div className={styles.formGrid}>
          <div className={styles.formGroup}>
            <label htmlFor="plateNumber">Plate Number</label>
            <input
              type="text"
              id="plateNumber"
              name="plateNumber"
              value={formData.plateNumber}
              onChange={handleChange}
              placeholder="e.g., ABC-1234"
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="model">Model</label>
            <input
              type="text"
              id="model"
              name="model"
              value={formData.model}
              onChange={handleChange}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="capacity">Capacity</label>
            <input
              type="number"
              id="capacity"
              name="capacity"
              value={formData.capacity}
              onChange={handleChange}
              required
              min="10"
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="status">Status</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              required
            >
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
              <option value="UNDER_MAINTENANCE">Under Maintenance</option>
            </select>
          </div>
          <button
            type="submit"
            className={styles.submitButton}
            disabled={isLoading}
          >
            {isLoading
              ? initialData
                ? "Updating..."
                : "Adding..."
              : initialData
              ? "Update Bus"
              : "Add Bus"}
          </button>
          {serverError && (
            <p className={styles.formError}>{serverError}</p>
          )}
        </div>
      </form>
    </div>
  );
};

export default AddBusForm;