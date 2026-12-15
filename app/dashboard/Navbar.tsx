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
    <section className="w-full flex items-center justify-between pr-4 pt-2">
      <div className="w-full flex items-center justify-between py-4 px-6 bg-blue-900 rounded-lg">
        <h1 className=" font-bold text-2xl capitalize text-white">{title}</h1>
        <div className="flex gap-4 items-center bg-neutral-100/30 rounded-full py-2 px-4 ">
          <div className="flex items-center gap-3 text-xs ">
            <p
              className={
                status
                  ? "text-xs font-bold text-blue-100"
                  : "text-xs font-bold text-rose-600"
              }
            >
              Current Local Time:
            </p>
          </div>
          <div className="text-white font-bold text-sm ">
            {isMounted && status
              ? currentTime?.toLocaleTimeString()
              : "--:--:--"}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Navbar;
