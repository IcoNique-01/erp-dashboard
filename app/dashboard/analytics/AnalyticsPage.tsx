"use client";
import SimpleBarChart from "../BarChart";
import revenueData2 from "@/public/assets/data/revenue-data-2.json";
import quantity from "@/public/assets/data/quantity-data.json";
import order from "@/public/assets/data/order-data.json";
import LineDemo from "@/public/assets/data/line-data.json";
import LineChart from "../LineChart.";
import sales from "@/public/assets/data/sales_category.json";
import PieChart2 from "../PieChart2";
import monthlySum from "@/public/assets/data/monthly-summary.json"
import { useState, Suspense } from "react";

const AnalyticsPage = () => {
  const [revenue, set_revenue] = useState(false);
  const [last_year, set_year] = useState(false);
  const formatMoney = (value: number, currency: boolean) => {
    if (currency) {
      return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 0,
      }).format(value);
    }

    return new Intl.NumberFormat("en-NG").format(value);
  };

  const totalExpense = revenue
    ? revenueData2.reduce((sum, item) => sum + item.revenue, 0)
    : revenueData2.reduce((sum, item) => sum + item.expenses, 0);
  const totalQuantity = quantity.reduce((sum, item) => sum + item.quantity, 0);
  const totalOrder = order.reduce((sum, item) => sum + item.orders, 0);
  const totalYearly = last_year
    ? LineDemo.reduce((sum, item) => sum + item.y2024, 0)
    : LineDemo.reduce((sum, item) => sum + item.y2025, 0);
  return (
    <section className="w-full space-y-3 pr-4">
      <div className="w-full grid grid-cols-3 gap-4">
        <div className="rounded-2xl bg-white px-5 py-3 flex flex-col gap-3">
          <div className="w-full flex items-center justify-between">
            <div className="w-fit flex flex-col gap-1">
              <h2 className="font-bold">Revenue & expenses</h2>
              <p className=" text-sm text-neutral-500">
                {revenue ? "Total revenue: " : "Total expenses: "}
                <span className="font-semibold text-neutral-900">
                  {formatMoney(totalExpense, true)}
                </span>
              </p>
            </div>
            <button
              onClick={() => set_revenue(!revenue)}
              className={`cursor-pointer rounded-md px-3 py-1.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900 bg-blue-900 text-white shadow-sm`}
            >
              {revenue ? "Expenses" : "Revenue"}
            </button>
          </div>
          <div className="w-full">
            <SimpleBarChart
              chatData={revenueData2}
              bar={[
                {
                  dataKey: "revenue",
                  fill: "#bb4d00",
                  radi: { tl: 5, tr: 5, br: 0, bl: 0 },
                },
                {
                  dataKey: "expenses",
                  fill: "#ffd230",
                  radi: { tl: 5, tr: 5, br: 0, bl: 0 },
                },
              ]}
              start={6}
              end={12}
            />
          </div>
        </div>
        <div className="rounded-2xl bg-white px-5 py-3 flex flex-col gap-3">
          <div className="w-full flex flex-col gap-1">
            <h2 className="font-bold">Quantity sold</h2>
            <p className=" text-sm text-neutral-500">
              Total quantity sold:{" "}
              <span className="font-semibold text-neutral-900">
                {formatMoney(totalQuantity, false)}
              </span>
            </p>
          </div>
          <div className="w-full">
            <SimpleBarChart
              chatData={quantity}
              bar={[
                {
                  dataKey: "quantity",
                  fill: "#06B6D4",
                  radi: { tl: 10, tr: 10, br: 0, bl: 0 },
                },
              ]}
              start={0}
              end={12}
            />
          </div>
        </div>
        <div className="rounded-2xl bg-white px-5 py-3 flex flex-col gap-3">
          <div className="w-full flex flex-col gap-1">
            <h2 className="font-bold">Quantity sold</h2>
            <p className=" text-sm text-neutral-500">
              Total orders placed:{" "}
              <span className="font-semibold text-neutral-900">
                {formatMoney(totalOrder, false)}
              </span>
            </p>
          </div>
          <div className="w-full">
            <SimpleBarChart
              chatData={order}
              bar={[
                {
                  dataKey: "orders",
                  fill: "#14B8A6",
                  radi: { tl: 15, tr: 15, br: 0, bl: 0 },
                },
              ]}
              start={4}
              end={12}
            />
          </div>
        </div>
      </div>
      <div className="w-full grid grid-cols-5 gap-4">
        <div className="rounded-2xl col-span-3 bg-white px-5 py-3 flex flex-col gap-3">
          <div className="w-full flex items-center justify-between">
            <div className="w-fit flex flex-col gap-1">
              <h2 className="font-bold">Revenue trend: 2024 vs 2025</h2>
              <p className=" text-sm text-neutral-500">
                {last_year ? "2024 revenue: " : "2025 revenue: "}
                <span className="font-semibold text-neutral-900">
                  {formatMoney(totalYearly, true)}
                </span>
              </p>
            </div>
            <button
              onClick={() => set_year(!last_year)}
              className={`cursor-pointer rounded-md px-3 py-1.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900 bg-blue-900 text-white shadow-sm`}
            >
              {last_year ? "2025" : "2024"}
            </button>
          </div>{" "}
          <div className="w-full">
            <LineChart
              dataDrop={LineDemo}
              line={[
                {
                  type: "monotone",
                  stroke: "#2563eb",
                  dataKey: "y2025",
                  strokeDasharray: "",
                },
                {
                  type: "monotone",
                  stroke: "#f97316",
                  dataKey: "y2024",
                  strokeDasharray: "8 8",
                },
              ]}
            />
          </div>
        </div>
        <div className="rounded-2xl col-span-2 bg-white px-5 py-3 flex flex-col gap-3">
          <h2 className="font-bold">Sales by category</h2>
          <div className="w-full">
            <Suspense>
              <PieChart2
                dataDrop={sales}
                pie={{
                  innerRadius: "80%",
                  cornerRadius: "80%",
                  outerRadius: "100%",
                  paddingAngle: 5,
                  dataKey: "value",
                }}
                isAnimationActive={true}
              />
            </Suspense>
          </div>
        </div>
      </div>
      <div className="w-full rounded-2xl bg-white px-5 py-3">
        <h2 className="font-bold">Monthly Summary</h2>
        <table></table>
      </div>
    </section>
  );
};

export default AnalyticsPage;
