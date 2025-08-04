import React from "react";
import { PieChart, Pie, Cell, Tooltip } from "recharts";

// Sample data for time-based usage of ridership
const data = [
  { name: "Morning", value: 40 },
  { name: "Afternoon", value: 30 },
  { name: "Night", value: 30 },
];

const COLORS = ["#0088FE", "#00C49F", "#FFBB28"];

const TimeBasedUsageChart = () => (
  <PieChart width={400} height={400}>
    <Pie
      data={data}
      dataKey="value"
      nameKey="name"
      cx="50%"
      cy="50%"
      outerRadius={80}
      fill="#8884d8"
      label
    >
      {data.map((entry, index) => (
        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
      ))}
    </Pie>
    <Tooltip />
  </PieChart>
);

export default TimeBasedUsageChart;