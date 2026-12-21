"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import revenueData from "@/public/assets/data/revenue-data.json";

const AreaChartExample = () => (
  <AreaChart
    style={{
      width: "100%",
      maxWidth: "700px",
      aspectRatio: 1.618,
    }}
    responsive
    data={revenueData}
  >
    <CartesianGrid strokeDasharray="3 3" />

    <XAxis dataKey="month" />

    <YAxis />

    <Tooltip />
    <Legend />

    <Area
      type="monotone"
      dataKey="revenue"
      stroke="#2563eb"
      fill="#2563eb"
      fillOpacity={0.15}
    />
    <Area
      type="monotone"
      dataKey="expenses"
      stroke="#f97316"
      fill="#f97316"
      fillOpacity={0.1}
    />
  </AreaChart>
);

export default AreaChartExample;
