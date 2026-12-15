import type { Metadata } from "next";
import Navbar from "../Navbar";
import MyDashboard from "./MyDashboard";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Overview of sales, inventory, and customer activity.",
};

export default function page() {
  return (
    <section className="flex flex-col space-y-3 w-full">
      <Navbar title="dashboard" />
      <MyDashboard />
    </section>
  );
}
