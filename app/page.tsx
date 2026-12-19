"use client";

import {
  Mail,
  Lock,
  AlertCircle,
  ShieldCheck,
  EyeOff,
  Eye,
  ArrowRight,
} from "lucide-react";
import { useState } from "react";
import { ClipLoader } from "react-spinners";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/AuthContext";

export default function Home() {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const router = useRouter();
  const { access_token, setAccessToken } = useAuth();
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const passCheck =
    formData.password.trim().length > 0 && formData.password.trim().length < 8;
  const submitForm = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    setSuccess("");
    setError("");

    if (formData.email.trim() === "" || formData.password.trim() === "") {
      setError("Fill all fields.");
      return;
    }

    if (passCheck) {
      setError("Password must be 8 characters long");
      return;
    }

    setIsLoading(true);

    try {
      const response = await axios.post(`/api/login`, formData, {
        headers: { Accept: "application/json" },
      });

      const drop = response.data;

      if (drop.success) {
        if (drop.access_token) {
          setAccessToken(drop.access_token);
        }

        setSuccess(drop.message);
        setTimeout(() => {
          router.push("/dashboard/");
          setSuccess("");
        }, 1500);
      }
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        setError(error.response.data.message);
        console.warn(error.response.data.message);
      }
    } finally {
      setIsLoading(false);
    }
  };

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
            <form
              onSubmit={submitForm}
              className="w-full flex flex-col items-center gap-4 px-12"
            >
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
              {error && (
                <div className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl text-rose-700 bg-rose-50 border border-rose-200 w-full">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {error}
                </div>
              )}
              {success && (
                <div className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl text-emerald-700 bg-emerald-50 border border-emerald-200 w-full">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  {success}
                </div>
              )}

              <div className="w-full flex flex-col gap-1">
                <label htmlFor="email" className=" flex items-center gap-2">
                  <Mail className="w-4 h-4" /> Email
                </label>
                <input
                  type="email"
                  placeholder="youremail@email.com"
                  name="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-xl outline-none border border-neutral-400 focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500"
                />
              </div>
              <div className="w-full flex flex-col gap-1">
                <label htmlFor="password" className=" flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  Password
                </label>
                <div className="w-full relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    id="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="********"
                    className={`w-full pl-4 pr-16 py-2 rounded-xl outline-none border border-neutral-400 focus-within:ring-2 ${passCheck ? "focus-within:ring-rose-500/20 focus-within:border-rose-500" : "focus-within:ring-blue-500/20 focus-within:border-blue-500"}`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="w-fit h-fit absolute top-1/2 -translate-y-1/2 right-6 cursor-pointer flex items-center justify-center"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
                {passCheck && (
                  <span className="text-xs text-rose-600">
                    Password must be 8 characters long
                  </span>
                )}
              </div>

              <div className="flex w-full items-center justify-between">
                <div className=" inline-flex gap-2">
                  <input type="checkbox" /> Remember me
                </div>
                <a className="text-blue-600 cursor-pointer">Forgot password?</a>
              </div>
              <button
                disabled={isLoading || passCheck}
                className={`w-full duration-300 ease-in-out py-2 rounded-xl text-neutral-50 font-bold flex items-center gap-2 justify-center ${isLoading || passCheck ? " cursor-not-allowed bg-neutral-400/50" : "bg-blue-500 cursor-pointer hover:bg-blue-400"}`}
              >
                <span>{isLoading ? "Checking credentials..." : "Log in"}</span>
                {isLoading ? (
                  <ClipLoader
                    color="currentColor"
                    loading={isLoading}
                    size={16}
                  />
                ) : (
                  <ArrowRight className="w-4 h-4" />
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
