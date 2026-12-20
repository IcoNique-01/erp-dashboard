import type { Metadata } from "next";
import Navbar from "../Navbar";
import AnalyticsPage from "./AnalyticsPage";

export const metadata: Metadata = {
  title: "Analytics",
  description: "Overview of sales, inventory, and customer activity.",
};

export default function page() {
  return (
    <section className="flex flex-col space-y-3 w-full pb-2.5">
      <div className=" sticky top-0 z-999">
        <Navbar title="analytics & report" />
      </div>
      <AnalyticsPage />
    </section>
  );
}
