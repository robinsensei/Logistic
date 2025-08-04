import React from "react";
import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from "recharts";


const data = [
  { name: "Approved", value: 12 },
  { name: "Pending", value: 5 },
  { name: "Not Approved", value: 3 },
];

const COLORS = ["#4CAF50", "#FFC107", "#F44336"];

const ClientsStatusChart = ({ clientsData = data }) => (
  <div style={{ width: "100%", height: 300 }}>
    <h3>Clients Status</h3>
    <ResponsiveContainer>
      <PieChart>
        <Pie
          data={clientsData}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={90}
          label
        >
          {clientsData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  </div>
);

export default ClientsStatusChart;