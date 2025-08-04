import React, { useState, useEffect } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import tableStyles from "../styles/DashboardTable.module.css";
import { useAuth } from "../context/AuthContext";

const StopsPage = () => {
  const [stops, setStops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { user, isAuthenticated } = useAuth();

  useEffect(() => {
    console.log("StopsPage useEffect triggered. Auth state:", user);
    const fetchStops = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/v1/stops", {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${user?.token}`, 
          },
        });
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        console.log("Fetched stops data:", data);
        setStops(data);
      } catch (e) {
        console.error("Failed to fetch stops:", e);
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };


    if (isAuthenticated && user?.token) {
      console.log("User is authenticated, fetching stops...");
      fetchStops();
    } else {
      console.log("User is not authenticated, not fetching stops.");

      setLoading(false);
    }
  }, [user, isAuthenticated]);

  if (loading) return <DashboardLayout title="Stop"><div>Loading stops...</div></DashboardLayout>;
  if (error) return <DashboardLayout title="Stop"><div>Error fetching stops: {error}</div></DashboardLayout>;

  const renderTableContent = () => {
    if (stops.length === 0) {
      return (
        <tr>
          <td colSpan="3" style={{ textAlign: "center" }}>No stops found. You can add new ones.</td>
        </tr>
      );
    }
    return stops.map((stop) => (
      <tr key={stop.id}>
        <td>{stop.id}</td>
        <td>{stop.name}</td>
        <td>{stop.description}</td>
      </tr>
    ));
  };

  return (
    <DashboardLayout title="Stop">
      <div className={tableStyles.tableContainer}>
        <table className={tableStyles.dashboardTable}>
          <thead>
            <tr>
              <th>Stop ID</th>
              <th>Name</th>
              <th>Location/Description</th>
            </tr>
          </thead>
          <tbody>
            {renderTableContent()}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
};

export default StopsPage;