import React from "react";
import Calendar from "../components/Calendar";


const SCHEDULES = [
  { time: "07:00 AM", route: "Route 1: Downtown to Uptown" },
  { time: "08:30 AM", route: "Route 2: Eastside Loop" },
  { time: "10:00 AM", route: "Route 3: Central Express" },
  { time: "12:00 PM", route: "Route 4: West End Shuttle" },
  { time: "03:00 PM", route: "Route 5: North Connector" },
  { time: "05:30 PM", route: "Route 6: South Circular" }
];


const cardStyle = {
  borderRadius: 16,
  padding: "2.5rem 2rem",
  margin: 0,
  minHeight: 480,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "flex-start",
  background: "transparent",
  boxShadow: "none"
};

const ScheduleTable = ({ schedules }) => (
  <div style={{ overflowX: "auto", width: "100%" }}>
    <table
      style={{
        width: "100%",
        borderCollapse: "collapse",
        fontSize: "1.25rem",
        background: "transparent",
        borderRadius: 8,
        boxShadow: "none"
      }}
    >
      <thead>
        <tr style={{ background: "#1976d2", color: "#fff" }}>
          <th style={{ padding: "1rem", textAlign: "left" }}>Time</th>
          <th style={{ padding: "1rem", textAlign: "left" }}>Route</th>
        </tr>
      </thead>
      <tbody>
        {schedules.map((sched, idx) => (
          <tr key={idx} style={{ borderBottom: "1px solid #eee" }}>
            <td style={{ padding: "1rem" }}>{sched.time}</td>
            <td style={{ padding: "1rem" }}>{sched.route}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const SchedulePage = () => {
  return (
    <div
      id="schedule"
      style={{
        minHeight: "100vh",
        padding: "4rem 2rem",
        background: "transparent"
      }}
    >
      <h2 style={{ fontSize: "2.5rem", marginBottom: "2rem", textAlign: "center" }}>Schedule</h2>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "stretch",
          gap: "2.5rem",
          width: "100%",
          maxWidth: "100%",
          margin: "0 auto"
        }}
      >

        <div style={{
          flex: "0 0 400px",
          maxWidth: 400,
          minWidth: 320,
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}>
          <div style={{ ...cardStyle, width: "100%" }}>
            <Calendar />
          </div>
        </div>

        <div style={{
          flex: "1 1 600px",
          maxWidth: 700,
          minWidth: 320,
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}>
          <div style={{ ...cardStyle, width: "100%" }}>
            <ScheduleTable schedules={SCHEDULES} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SchedulePage;