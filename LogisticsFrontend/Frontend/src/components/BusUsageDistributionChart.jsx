import React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

// Sample data for bus usage distribution
const data = [
  { name: "Bus A", value: 400 },
  { name: "Bus B", value: 300 },
  { name: "Bus C", value: 300 },
  { name: "Bus D", value: 200 },
];

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

const BusUsageDistributionChart = () => (
  <div style={{ width: "100%", height: 300 }}>
    <h3>Bus Usage Distribution</h3>
    <ResponsiveContainer>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={90}
          label
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  </div>
);

export default BusUsageDistributionChart;