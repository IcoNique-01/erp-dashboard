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
import { Suspense } from "react";

interface chatDataProp {
  [key: string]: string | number;
}

interface radiusProp {
  tl: number;
  tr: number;
  br: number;
  bl: number;
}

interface BarConfig {
  dataKey: string;
  fill: string;
  radi: radiusProp;
}

interface barProp {
  chatData: chatDataProp[];
  bar: BarConfig[];
  start: number;
  end: number;
  interval: number;
}

const SimpleBarChart = ({ chatData, bar, start, end, interval }: barProp) => {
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
        <XAxis
          dataKey="month"
          interval={interval}
          tick={{ fontSize: 14 }}
          tickMargin={6}
        />
        {/* <YAxis /> */}
        <Tooltip />
        <Legend iconType="square" />
        {bar.map((bars, i) => (
          <Bar
            key={i}
            dataKey={bars.dataKey}
            fill={bars.fill}
            radius={[bars.radi.tl, bars.radi.tr, bars.radi.br, bars.radi.bl]}
          />
        ))}
      </BarChart>
    </Suspense>
  );
};

export default SimpleBarChart;
