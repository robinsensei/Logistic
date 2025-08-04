import React from "react";
import { PieChart, Pie, Cell, Tooltip } from "recharts";

// Sample data for pickups and drop-offs
const data = [
  { name: "Pickups", value: 400 },
  { name: "Drop-offs", value: 300 },
];

const COLORS = ["#0088FE", "#FFBB28"];

const PickupDropoffChart = () => (
  <div style={{ width: "100%", height: 300 }}>
    <h3>Pickup vs Drop-off Points</h3>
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
    </PieChart>
  </div>
);

export default PickupDropoffChart;