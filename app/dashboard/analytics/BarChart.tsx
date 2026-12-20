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
import { Suspense } from "react";

interface chatDataProp {
  month: string;
  [key: string]: string | number;
}

interface BarConfig {
  dataKey: string;
  fill: string;
}

interface barProp {
  chatData: chatDataProp[];
  bar: BarConfig[];
  start: number;
  end: number;
}

const SimpleBarChart = ({ chatData, fill_1, fill_2, start, end }: barProp) => {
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
        data={chatData.slice(start, end)}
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
        <Bar dataKey="revenue" fill={fill_1} radius={[5, 5, 0, 0]} />
        <Bar dataKey="expenses" fill={fill_2} radius={[5, 5, 0, 0]} />
        <RechartsDevtools />
      </BarChart>
    </Suspense>
  );
};

export default SimpleBarChart;
