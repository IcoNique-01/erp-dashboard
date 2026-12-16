import type { Metadata } from "next";
import Navbar from "../Navbar";
import MyDashboard from "./MyDashboard";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Overview of sales, inventory, and customer activity.",
};

export default function DashboardPage() {
  return (
    <section className="flex flex-col space-y-3 w-full pb-2.5">
      <div className=" sticky top-0">
        <Navbar title="dashboard" />
      </div>
      <MyDashboard />
    </section>
  );
}
