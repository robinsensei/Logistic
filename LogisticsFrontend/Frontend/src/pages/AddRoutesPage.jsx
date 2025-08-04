import React, { useState, useEffect } from "react";
import apiClient from "../api/axios";
import DashboardLayout from "../layouts/DashboardLayout";
import tableStyles from "../styles/DashboardTable.module.css";
import formStyles from "../styles/DashboardForm.module.css";

const AddRoutesPage = () => {
  const [routes, setRoutes] = useState([]);
  const [newRoute, setNewRoute] = useState({ name: '', code: '', description: '' });
  const [error, setError] = useState('');
  useEffect(() => {
    const fetchRoutes = async () => {
      try {
        const response = await apiClient.get("/routes");
        setRoutes(response.data);
      } catch (error) {
        console.error("Could not fetch routes:", error);
      }
    };

    fetchRoutes();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewRoute(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const response = await apiClient.post("/routes", newRoute);

      setRoutes(prevRoutes => [response.data, ...prevRoutes]);

      setNewRoute({ name: '', code: '', description: '' });
    } catch (err) {
      console.error("Failed to add route:", err);
      if (err.response && err.response.data && err.response.data.message) {

          setError(err.response.data.message);
      } else {
          setError("An unexpected error occurred. Please try again.");
      }
    }
  };

  return (
    <DashboardLayout title="Add Routes">
      <div className={formStyles.formContainer}>
        <form onSubmit={handleSubmit}>
          <h2>Create a New Route</h2>
          {error && <p className={formStyles.errorMessage}>{error}</p>}
          <div className={formStyles.formGroup}>
            <label htmlFor="name">Route Name</label>
            <input type="text" id="name" name="name" value={newRoute.name} onChange={handleChange} required />
          </div>
          <div className={formStyles.formGroup}>
            <label htmlFor="code">Route Code (Optional)</label>
            <input type="text" id="code" name="code" value={newRoute.code} onChange={handleChange} />
          </div>
          <div className={formStyles.formGroup}>
            <label htmlFor="description">Description</label>
            <input type="text" id="description" name="description" value={newRoute.description} onChange={handleChange} required />
          </div>
          <button type="submit" className={formStyles.formButton}>Add Route</button>
        </form>
      </div>

      <div className={tableStyles.tableContainer}>
        <table className={tableStyles.dashboardTable}>
          <thead>
            <tr>
              <th>Route ID</th>
              <th>Name</th>         
              <th>Code</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {routes.map((route) => (
              <tr key={route.id}>             
                <td>{route.id}</td>
                <td>{route.name}</td>
                <td>{route.code}</td>
                <td>{route.description}</td>            
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
};

export default AddRoutesPage;
