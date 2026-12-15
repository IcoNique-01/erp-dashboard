import type { Metadata } from "next";
import Navbar from "../Navbar";
import SettingPage from "./SettingPage";

export const metadata: Metadata = {
  title: "Settings",
  description: "Manage your account, preferences, and business settings.",
};

export default function page() {
  return (
    <section className="flex flex-col space-y-3 w-full pb-2.5">
      <div className=" sticky top-0">
        <Navbar title="user settings" />
      </div>
      <SettingPage />
    </section>
  );
}
