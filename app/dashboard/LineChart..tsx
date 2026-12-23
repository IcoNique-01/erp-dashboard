"use client";
import {
  CartesianGrid,
  createHorizontalChart,
  Legend,
  Line,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { RechartsDevtools } from "@recharts/devtools";
import { Suspense } from "react";

interface chatDataProp {
  [key: string]: string | number;
}

interface lineConfig {
  type: "basis" | "linear" | "monotone" | "natural" | "step";
  stroke: string;
  dataKey: string;
  strokeDasharray: string;
}

interface graphProp {
  dataDrop: chatDataProp[];
  line: lineConfig[];
  interval: number;
}

const Typed = createHorizontalChart<chatDataProp, string, number>()({
  XAxis,
  YAxis,
  Tooltip,
  Line,
});

export default function LineChart({ dataDrop, line, interval }: graphProp) {
  return (
    <Suspense>
      <Typed.LineChart
        style={{
          width: "100%",
          maxWidth: "700px",
          maxHeight: "70vh",
          aspectRatio: 1.618,
        }}
        responsive
        data={dataDrop}
        margin={{
          top: 15,
          right: 0,
          left: 0,
          bottom: 5,
        }}
      >
        <CartesianGrid />
        <Typed.XAxis
          dataKey="month"
          interval={interval}
          padding={{right: 15 }}
        />
        <Typed.YAxis width="auto" />
        <Tooltip />
        <Legend />
        {line.map((lines, i) => (
          <Typed.Line
            key={i}
            type={lines.type}
            dataKey={lines.dataKey}
            stroke={lines.stroke}
            strokeDasharray={lines.strokeDasharray}
          />
        ))}
        <RechartsDevtools />
      </Typed.LineChart>
    </Suspense>
  );
}
