import React, { useState, useEffect } from "react";
import axios from 'axios';
import DashboardLayout from "../layouts/DashboardLayout";
import tableStyles from "../styles/DashboardTable.module.css";

const PlanRoutePage = () => {
  const [routes, setRoutes] = useState([]);

  useEffect(() => {
    const fetchRoutes = async () => {
      try {
        const jwtToken = localStorage.getItem('jwtToken'); 

        const response = await axios.get("http://localhost:8080/api/v1/routes", {
          headers: {
            'Authorization': `Bearer ${jwtToken}`
          }
        });
   
        setRoutes(response.data);
      } catch (error) {
        console.error("Could not fetch routes:", error);
       
      }
    };

    fetchRoutes();
  }, []); 

  return (
    <DashboardLayout title="Plan A Routes">
      <div className={tableStyles.tableContainer}>
        <table className={tableStyles.dashboardTable}>
          <thead>
            <tr>
              <th>Plan ID</th>
              <th>Route</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {routes.map((route) => (
              <tr key={route.id}>
                <td>{route.id}</td>
                <td>{route.name}</td>
                <td>{route.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
};

export default PlanRoutePage;