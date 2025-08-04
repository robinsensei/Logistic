import React from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import tableStyles from "../styles/DashboardTable.module.css";

const AddSchedulePage = () => (
  <DashboardLayout title="Add Schedule">
    <div className={tableStyles.tableContainer}>
    
      <table className={tableStyles.dashboardTable}>
        <thead>
          <tr>
            <th>Schedule ID</th>
            <th>Date</th>
            <th>Route</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>301</td>
            <td>2024-06-01</td>
            <td>City A - City B</td>
          </tr>
          <tr>
            <td>302</td>
            <td>2024-06-02</td>
            <td>City C - City D</td>
          </tr>
        </tbody>
      </table>
    </div>
  </DashboardLayout>
);

export default AddSchedulePage;