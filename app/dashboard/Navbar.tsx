"use client";
import { useState, useEffect } from "react";

interface NavbarProp {
  title: string;
}

const Navbar = ({ title }: NavbarProp) => {
  const [currentTime, setCurrentTime] = useState<Date | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [status, setStatus] = useState(true);

  useEffect(() => {
    setIsMounted(true);
    const time = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(time);
  }, []);

  return (
    <section className="w-full flex items-center justify-between py-4 px-6 border-b border-neutral-400">
      <h1 className=" font-bold text-2xl capitalize">{title}</h1>
      <div className="flex gap-4 items-center bg-blue-500/10 rounded-full py-2 px-4 ">
        <div className="flex items-center gap-3 text-xs ">
          <p
            className={
              status
                ? "text-xs font-bold text-blue-500"
                : "text-xs font-bold text-rose-600"
            }
          >
            Current Local Time:
          </p>
        </div>
        <div className="text-neutral-600 dark:text-white font-bold text-xs ">
          {isMounted && status ? currentTime?.toLocaleTimeString() : "--:--:--"}
        </div>
      </div>
    </section>
  );
};

export default Navbar;
