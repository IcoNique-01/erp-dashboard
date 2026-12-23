import { Legend, Pie, PieChart, Tooltip } from "recharts";
import { Suspense } from "react";

interface chartDataProp {
  [key: string]: string | number;
}

interface pieConfig {
  innerRadius: string;
  outerRadius: string;
  cornerRadius: string;
  paddingAngle: number;
  dataKey: string;
}
interface pieChartProp {
  dataDrop: chartDataProp[];
  pie: pieConfig;
  isAnimationActive: boolean;
}

export default function PieChart2({
  dataDrop,
  pie,
  isAnimationActive = true,
}: pieChartProp) {
  return (
    <PieChart
      style={{
        width: "100%",
        maxWidth: "500px",
        maxHeight: "80vh",
        aspectRatio: 1,
      }}
      responsive
    >
      <Pie
        data={dataDrop}
        innerRadius={pie.innerRadius}
        outerRadius={pie.outerRadius}
        cornerRadius={pie.cornerRadius}
        paddingAngle={pie.paddingAngle}
        dataKey={pie.dataKey}
        isAnimationActive={isAnimationActive}
      />
      {/* <Pie
        data={dataDrop}
        innerRadius="80%"
        outerRadius="100%"
        cornerRadius="50%"
        paddingAngle={5}
        dataKey="value"
        isAnimationActive={isAnimationActive}
      /> */}
      <Tooltip />
      <Legend iconType="circle" />
    </PieChart>
  );
}
