import React from "react";
import UsersNavbar from "../components/UsersNavbar";
import Sidebar from "../components/Sidebar";
import styles from "../styles/AdminDashboard.module.css";


const adminEmail = localStorage.getItem("adminEmail") || "admin@example.com";

const DashboardLayout = ({ children, title = "Admin Dashboard" }) => (
  <div className={styles.dashboardRoot}>
    <UsersNavbar email={adminEmail} title={title} />
    <Sidebar />
    <main className={styles.mainContent}>
      {children}
    </main>
  </div>
);

export default DashboardLayout;