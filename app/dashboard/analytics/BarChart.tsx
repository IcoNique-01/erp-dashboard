"use client";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import { RechartsDevtools } from "@recharts/devtools";
import revenueData from "@/public/assets/data/revenue-data.json";
import { Suspense } from "react";

const SimpleBarChart = () => {
  return (
    <Suspense>
      <BarChart
        style={{
          width: "100%",
          maxWidth: "700px",
          maxHeight: "70vh",
          aspectRatio: 1.618,
        }}
        responsive
        data={revenueData}
        margin={{
          top: 0,
          right: 0,
          left: 0,
          bottom: 0,
        }}
      >
        <CartesianGrid />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="revenue" fill="#76518F" radius={[10, 10, 0, 0]} />
        <Bar dataKey="expenses" fill="#A99AC5" radius={[10, 10, 0, 0]} />
        <RechartsDevtools />
      </BarChart>
    </Suspense>
  );
};

export default SimpleBarChart;
