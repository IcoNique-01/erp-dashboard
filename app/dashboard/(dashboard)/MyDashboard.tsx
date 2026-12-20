"use client";

import { useEffect, useState, Suspense } from "react";
import { ShoppingCart, User2, Wallet, Repeat2 } from "lucide-react";
import AreaChartExample from "../AreaChart";
import RealPieChart from "../PieChart";

const sideIcon: Record<string, React.ComponentType<any>> = {
  ShoppingCart,
  User2,
  Wallet,
  Repeat2,
};

const dummyData = [
  {
    name: "total sales",
    value: 1528,
    icon: "ShoppingCart",
    format: "number",
  },
  {
    name: "total customers",
    value: 11500,
    icon: "User2",
    format: "number",
  },
  {
    name: "total revenue",
    value: 32550,
    icon: "Wallet",
    format: "currency",
  },
  {
    name: "repeat buyers",
    value: 610,
    icon: "Repeat2",
    format: "number",
  },
] as const;

const MyDashboard = () => {
  const [currentTime, setCurrentTime] = useState<Date | null>(null);
  const dayOfWeek = currentTime?.toLocaleDateString("en-US", {
    weekday: "long",
  });
  const dayOfMonth = currentTime?.getDate();
  const monthName = currentTime?.toLocaleDateString("en-US", { month: "long" });

  useEffect(() => {
    const time = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(time);
  }, []);

  const getGreeting = (date: Date) => {
    const hours = date.getHours();

    if (hours >= 0 && hours < 12) {
      return "Good Morning";
    } else if (hours >= 12 && hours < 16) {
      return "Good Afternoon";
    } else {
      return "Good Evening";
    }
  };

  const formatValue = (
    value: number,
    format: "number" | "currency" = "number",
  ) => {
    if (format === "currency") {
      return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 0,
      }).format(value);
    }
    return new Intl.NumberFormat("en-NG").format(value);
  };

  return (
    <section className="w-full flex flex-col space-y-3 pr-4">
      <div className="rounded-2xl bg-white py-5 px-7 w-full flex items-center justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-500">
            Business Overview
          </span>
          <h1 className="font-bold text-2xl sm:text-3xl tracking-tight text-neutral-900">
            {currentTime ? getGreeting(currentTime) : "Welcome"}, Imokhai Nathan
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            Here's an overview of your business performance and daily
            operations.{" "}
          </p>
        </div>
        <div className="shrink-0 rounded-xl py-2.5 px-5 bg-blue-500/10 flex flex-col items-center justify-center">
          <span className="text-[11px] text-neutral-500 font-semibold uppercase tracking-wider">
            {dayOfWeek}
          </span>
          <span className="text-4xl font-bold tracking-tight leading-none my-1 text-neutral-900">
            {dayOfMonth}
          </span>
          <span className="text-[11px] text-neutral-500 font-semibold uppercase tracking-wider">
            {monthName}
          </span>
        </div>
      </div>
      <div className="w-full grid grid-cols-4 gap-3">
        {dummyData.map((data, index) => {
          const IconComponent = sideIcon[data.icon];
          return (
            <div key={index} className="rounded-2xl bg-white px-5 py-3">
              <div className=" flex items-center justify-between w-full">
                <span className="text-sm text-neutral-400 font-medium capitalize tracking-wide">
                  {data.name}
                </span>
                <span className="bg-blue-500/10 p-2 rounded-lg text-blue-500 flex items-center justify-center">
                  <IconComponent />
                </span>
              </div>
              <div>
                <h2 className="font-bold  text-xl">
                  {formatValue(data.value, data.format)}
                </h2>
              </div>
            </div>
          );
        })}
      </div>
      <div className="w-full flex gap-3">
        <div className="rounded-2xl bg-white px-5 py-3 w-[60%] flex flex-col gap-3">
          <h2 className="font-bold">Revenue Chart</h2>
          <Suspense>
            <AreaChartExample />
          </Suspense>
        </div>
        <div className="rounded-2xl bg-white px-5 py-3 w-[40%] flex flex-col gap-3">
          <h2 className="font-bold">Revenue Chart</h2>
          <div className="w-full">
            <RealPieChart />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MyDashboard;
