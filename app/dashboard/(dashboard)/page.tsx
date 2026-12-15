import type { Metadata } from "next";
import Navbar from "../Navbar";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Overview of sales, inventory, and customer activity.",
};

export default function page() {
  return (
    <>
      <Navbar title="dashboard" />
      <div></div>
    </>
  );
}
