import { Mail, Lock } from "lucide-react";

export default function Home() {
  return (
    <>
      <div className="w-full h-dvh flex justify-center items-center">
        <div className="w-[90vw] h-[90dvh] overflow-hidden rounded-2xl flex shadow-xl">
          <div className="h-full w-1/2 flex items-center justify-center">
            <img
              src="/assets/img/david_underland-building-4884852.jpg"
              alt="img_1"
            />
          </div>
          <div className="h-full w-1/2 p-6 flex items-start justify-center">
            <form className="w-full flex flex-col items-center gap-4 px-12">
              <div className="w-full flex flex-col items-center gap-1">
                <div className="mb-2 flex items-center justify-center overflow-hidden w-20 h-20">
                  <img
                    src="/assets/img/Nexus ERP Growth Emblem-logo.png"
                    alt="logo"
                    className="w-full h-full object-contain"
                  />
                </div>
                <h1 className="text-3xl font-bold ">Welcome Back</h1>
                <p className="font-medium">
                  Sign in to your ERP account to continue
                </p>
              </div>
              <div className="w-full flex flex-col gap-1">
                <label htmlFor="email" className=" flex items-center gap-2">
                  <Mail className="w-4 h-4" /> Email
                </label>
                <input
                  type="text"
                  placeholder="youremail@email.com"
                  className="w-full px-4 py-2 rounded-xl outline-none fouc border border-neutral-400 focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500"
                />
              </div>
              <div className="w-full flex flex-col gap-1">
                <label htmlFor="password" className=" flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  Password
                </label>
                <input
                  type="text"
                  name="password"
                  id="password"
                  placeholder="********"
                  className="w-full px-4 py-2 rounded-xl outline-none fouc border border-neutral-400 focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500"
                />
              </div>
              <div className="flex w-full items-center justify-between">
                <div className=" inline-flex gap-2">
                  <input type="checkbox" /> Remember me
                </div>
                <a className="text-blue-600 cursor-pointer">Forgot password?</a>
              </div>
              <button className="w-full bg-blue-500 cursor-pointer hover:bg-blue-400 duration-300 ease-in-out py-2 rounded-xl text-neutral-50 font-bold">
                Log in
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
