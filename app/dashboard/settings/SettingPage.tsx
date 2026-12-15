"use client";

import axios from "axios";
import { EyeIcon, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ClipLoader } from "react-spinners";

interface userLogs {
  first_name: string;
  last_name: string;
  email: string;
  state_of_origin: string;
  phone_number: string;
  d_o_b: string;
}

const SettingPage = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    confirm_password: "",
    state_of_origin: "",
    phone_number: "",
    d_o_b: "",
  });
  const [userDets, setUserDets] = useState<userLogs[]>([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const isPasswordShort =
    formData.password.length > 0 && formData.password.length < 8;

  const doPasswordMatch = formData.password === formData.confirm_password;

  const isRefreshing = useRef(false);

  const submitForm = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    setSuccess("");
    setError("");
    setIsLoading(true);

    if (!doPasswordMatch) {
      setError("Passwords do not match");
      setIsLoading(false);
      return;
    }

    try {
      const response = await axios.post(`/api/update-record`, formData, {
        headers: {
          Accept: "application/json",
          //   Authorization: `Bearer ${access_token}`,
        },
      });

      const drop = response.data;

      if (drop.success) {
        localStorage.removeItem("first_name");
        localStorage.removeItem("last_name");

        localStorage.setItem("first_name", drop.data.first_name);
        localStorage.setItem("last_name", drop.data.last_name);

        window.dispatchEvent(new Event("user_updated"));

        setSuccess(drop.message);
        setTimeout(() => {
          setSuccess("");
        }, 2000);
      }
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        setError(error.response.data.message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section>
      <div className=" bg-white dark:bg-neutral-950 px-8 py-6 rounded-2xl w-full space-y-12 shadow-md">
        <h2 className="flex flex-col gap-2">
          <span className="font-bold text-3xl tracking-wider flex gap-2">
            <span className="text-blue-900">User</span>
            <span>settings</span>
          </span>
          <span className="text-neutral-500 tracking-wide italic">
            Manage your profile, security options, and account preferences.
          </span>
        </h2>
        <form className="w-full space-y-6" onSubmit={submitForm}>
          <div className=" rounded-2xl p-4 flex flex-col gap-4 border border-neutral-500/40">
            <h3 className=" flex flex-col gap-0.5">
              <span className=" font-semibold text-lg">About you</span>
              <span className="text-neutral-500 dark:text-neutral-300 tracking-wide italic">
                Enter your basic identity details to personalize your account.
              </span>
            </h3>
            <div className="flex gap-6 items-center w-full">
              <div className="w-full">
                <label
                  htmlFor="first_name"
                  className="block tracking-wide mb-2"
                >
                  First name <span className=" text-red-600">*</span>
                </label>
                <input
                  type="text"
                  className="w-full border-2 bg-neutral-100 dark:bg-neutral-800 border-neutral-500/0 px-4 py-2 rounded-full focus:border-blue-500 focus:border focus-within:ring-2 focus-within:ring-blue-500/20 outline-none duration-200 ease-in-out"
                  name="first_name"
                  id="first_name"
                  required
                  value={formData.first_name}
                  onChange={handleChange}
                />
              </div>
              <div className="w-full">
                <label
                  htmlFor="last_name"
                  className="block tracking-wide text-lg mb-2"
                >
                  Last name <span className=" text-red-600">*</span>
                </label>
                <input
                  type="text"
                  name="last_name"
                  id="last_name"
                  className="w-full border-2 bg-neutral-100 dark:bg-neutral-800 border-neutral-500/0 px-4 py-2 rounded-full focus:border-blue-500 focus:border focus-within:ring-2 focus-within:ring-blue-500/20 outline-none duration-200 ease-in-out"
                  required
                  value={formData.last_name}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>
          <div className=" rounded-2xl p-4 flex flex-col gap-4 border border-neutral-500/40">
            <h3 className=" flex flex-col gap-0.5">
              <span className=" font-semibold text-lg">Email</span>
              <span className="text-neutral-500 dark:text-neutral-300 tracking-wide italic">
                Manage your primary email address for account notifications and
                sign-in.
              </span>
            </h3>
            <div className="flex gap-6 items-center w-full">
              <div className="w-full">
                <label htmlFor="email" className="block tracking-wide mb-2">
                  Email <span className=" text-red-600">*</span>
                </label>
                <input
                  type="email"
                  className="w-full border-2 bg-neutral-100 dark:bg-neutral-800 border-neutral-500/0 px-4 py-2 rounded-full focus:border-blue-500 focus:border focus-within:ring-2 focus-within:ring-blue-500/20 outline-none duration-200 ease-in-out"
                  name="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>
          <div className="rounded-2xl p-4 flex flex-col gap-4 border border-neutral-500/40">
            <h3 className="flex flex-col gap-0.5">
              <span className="font-semibold text-lg">Password</span>
              <span className="text-neutral-500 dark:text-neutral-400 tracking-wide italic">
                Update your password regularly to keep your account safe and
                secure.
              </span>
            </h3>
            <div className="flex gap-6 items-center w-full">
              <div className="w-full">
                <label htmlFor="password" className="block tracking-wide mb-2">
                  Password
                </label>
                <div className="w-full h-fit relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    id="password"
                    className={`w-full border pr-14 bg-neutral-100 dark:bg-neutral-800 border-neutral-500/0 pl-4 py-2 rounded-full duration-200 ease-in-out relative outline-none ${!isPasswordShort ? "focus:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20" : "focus:border-red-600"}`}
                    value={formData.password}
                    onChange={handleChange}
                  />
                  <button
                    className=" absolute top-1/2 -translate-y-1/2 right-4 z-20 w-fit bg-neutral-200/80 hover:bg-neutral-300/80 dark:bg-neutral-600/80 dark:hover:bg-neutral-500/80 duration-300 ease-in-out cursor-pointer p-1.5 rounded-lg"
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <EyeIcon className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>
              <div className="w-full">
                <label
                  htmlFor="confirm_password"
                  className="block tracking-wide mb-2"
                >
                  Confirm password
                </label>
                <div className="w-full h-fit relative">
                  <input
                    type={confirmPassword ? "text" : "password"}
                    name="confirm_password"
                    id="confirm_password"
                    className={`w-full border pr-14 bg-neutral-100 dark:bg-neutral-800 border-neutral-500/0 pl-4 py-2 rounded-full duration-200 ease-in-out relative outline-none ${!isPasswordShort ? "focus:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20" : "focus:border-red-600"}`}
                    value={formData.confirm_password}
                    onChange={handleChange}
                  />
                  <button
                    className=" absolute top-1/2 -translate-y-1/2 right-4 z-20 w-fit bg-neutral-200/80 hover:bg-neutral-300/80 dark:bg-neutral-600/80 dark:hover:bg-neutral-500/80 duration-300 ease-in-out cursor-pointer p-1.5 rounded-lg"
                    type="button"
                    onClick={() => setConfirmPassword(!confirmPassword)}
                  >
                    {confirmPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <EyeIcon className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>
            </div>
            {isPasswordShort && (
              <span className=" text-red-600">Minimum of 8 Characters</span>
            )}
            {formData.confirm_password.trim().length > 0 && !doPasswordMatch ? (
              <span className=" text-red-600">Passwords do not match</span>
            ) : (
              ""
            )}
          </div>
          <div className="rounded-2xl p-4 flex flex-col gap-4 border border-neutral-500/40">
            <h3 className="flex flex-col gap-0.5">
              <span className="font-semibold text-lg">Additional Details</span>
              <span className="text-neutral-500 dark:text-neutral-400 tracking-wide italic">
                Provide your personal and contact details to complete your
                profile.
              </span>
            </h3>
            <div className="flex gap-6 items-center w-full">
              <div className="w-full">
                <label
                  htmlFor="state_of_origin"
                  className="block tracking-wide mb-2"
                >
                  State of Origin <span className=" text-red-600">*</span>
                </label>
                <input
                  type="text"
                  name="state_of_origin"
                  id="state_of_origin"
                  className="w-full border-2 bg-neutral-100 dark:bg-neutral-800 border-neutral-500/0 px-4 py-2 rounded-full focus:border-blue-500 focus:border focus-within:ring-2 focus-within:ring-blue-500/20 outline-none duration-200 ease-in-out"
                  value={formData.state_of_origin}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="w-full">
                <label
                  htmlFor="phone_number"
                  className="block tracking-wide mb-2"
                >
                  Phone Number <span className=" text-red-600">*</span>
                </label>
                <input
                  type="number"
                  name="phone_number"
                  id="phone_number"
                  className="w-full border-2 bg-neutral-100 dark:bg-neutral-800 border-neutral-500/0 px-4 py-2 rounded-full focus:border-blue-500 focus:border focus-within:ring-2 focus-within:ring-blue-500/20 outline-none duration-200 ease-in-out"
                  value={formData.phone_number}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="w-full">
              <label htmlFor="d_o_b" className="block tracking-wide mb-2">
                Date of Birth <span className=" text-red-600">*</span>
              </label>
              <input
                type="date"
                name="d_o_b"
                id="d_o_b"
                className="w-full border-2 bg-neutral-100 dark:bg-neutral-800 border-neutral-500/0 px-4 py-2 rounded-full focus:border-blue-500 focus:border focus-within:ring-2 focus-within:ring-blue-500/20 outline-none duration-200 ease-in-out"
                value={formData.d_o_b}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="w-full flex items-center flex-col gap-0.5">
            <button
              disabled={isLoading}
              className={`w-full rounded-full py-3 bg-blue-900 hover:scale-95 ease-in-out duration-300 text-neutral-100 font-bold justify-center flex items-center gap-4 ${isLoading ? "cursor-not-allowed opacity-50 " : "cursor-pointer hover:scale-95 hover:bg-blue-900/80"}`}
            >
              <span>
                {isLoading ? "Updating Profile..." : "Update Profile"}
              </span>
              <ClipLoader
                color="text-[#1b5d81] dark:text-[#023f4b]"
                size={25}
                loading={isLoading}
              />
            </button>
            {error && (
              <div className="w-full flex items-center justify-center text-red-600 dark:text-red-400 rounded-md p-3 text-sm">
                {error}
              </div>
            )}
            {success && (
              <div className="w-full flex items-center justify-center text-emerald-600 dark:text-emerald-400 rounded-md p-3 text-sm">
                {success}
              </div>
            )}
          </div>
        </form>
      </div>
    </section>
  );
};

export default SettingPage;
