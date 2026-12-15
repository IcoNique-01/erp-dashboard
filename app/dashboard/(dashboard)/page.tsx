import type { Metadata } from "next";
import Navbar from "../Navbar";

export const metadata: Metadata = {
  title: "Iconic ERP Dashboard",
  description: "This is the ERP dashboard",
};

export default function page() {
  return (
    <>
      <Navbar title="dashboard" />
      <div></div>
    </>
  );
}
