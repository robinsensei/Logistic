import React from "react";
import Sidebar from "../components/Sidebar";
import UsersNavbar from "../components/UsersNavbar";
import styles from "../styles/AdminDashboard.module.css";
import ClientsStatusChart from "../components/ClientsStatusChart";
import RidershipPerRouteChart from "../components/RidershipPerRouteChart";
import PassengersByAgeChart from "../components/PassengersByAgeChart";
import TimeBasedUsageChart from "../components/TimeBasedUsageChart";
import PickupDropoffChart from "../components/PickupDropoffChart";
import BusUsageDistributionChart from "../components/BusUsageDistributionChart";
import PieCard from "../components/PieCard";

// For demo, get admin email from localStorage or use a placeholder
const adminEmail = localStorage.getItem("adminEmail") || "admin@example.com";

function AdminDashboard() {
  return (
    <div className={styles.dashboardRoot}>

      <UsersNavbar email={adminEmail} title="Admin Dashboard" />
      <div className={styles.dashboardContainer}>

        <Sidebar />

        <main className={styles.mainContent}>
          <div className={styles.chartsGrid}>
            <PieCard title="Clients Status">
              <ClientsStatusChart />
            </PieCard>
            <PieCard title="Ridership per Route">
              <RidershipPerRouteChart />
            </PieCard>
            <PieCard title="Passengers by Age Group">
              <PassengersByAgeChart />
            </PieCard>
            <PieCard title="Time-based Usage">
              <TimeBasedUsageChart />
            </PieCard>
            <PieCard title="Pickup vs Drop-off Points">
              <PickupDropoffChart />
            </PieCard>
            <PieCard title="Bus Usage Distribution">
              <BusUsageDistributionChart />
            </PieCard>
          </div>
        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;