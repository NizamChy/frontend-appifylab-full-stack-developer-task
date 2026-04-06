/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useLogin } from "@/hooks/useLogin";
import { useRouter } from "next/navigation";
import { setUser } from "@/redux/authSlice";
import { useDispatch } from "react-redux";
// import GoogleSignIn from "./GoogleSignIn";
import { toast } from "sonner";

const LoginPage = () => {
  const { mutate, isPending } = useLogin();
  const router = useRouter();
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    mutate(
      {
        email: formData.email,
        password: formData.password,
      },
      {
        onSuccess: (data) => {
          dispatch(setUser(data.data.user));
          toast.success("Login successful 🎉");
          router.push("/feed");
        },

        onError: (error: any) => {
          const res = error?.response?.data;

          if (res?.errors?.length) {
            const combined = res.errors.map((e: any) => e.message).join("\n");

            toast.error("Login Failed", {
              description: combined,
            });
          } else {
            toast.error(res?.message || "Invalid credentials");
          }
        },
      },
    );
  };

  return (
    <>
      <div className="relative min-h-screen flex items-center justify-center py-20 bg-[#f0f2f5] overflow-hidden">
        <div className="absolute left-0 top-0 z-0">
          <Image
            src="/images/shape1.svg"
            alt="shape 1"
            width={150}
            height={150}
            className="object-cover opacity-60"
            priority
          />
        </div>

        <div className="absolute right-0 top-0 z-0">
          <Image
            src="/images/shape2.svg"
            alt="shape 2"
            width={400}
            height={400}
            className="object-cover opacity-60"
            priority
          />
        </div>

        <div className="absolute right-0 bottom-0 z-0">
          <Image
            src="/images/shape3.svg"
            alt="shape 3"
            width={400}
            height={400}
            className="object-cover opacity-60"
            priority
          />
        </div>

        <div className="flex w-full max-w-5xl gap-32 overflow-hidden z-10">
          <div className="hidden md:block md:w-2/3 relative">
            <Image
              src="/images/login.png"
              alt="Login visual"
              fill
              className="object-contain mix-blend-multiply"
              priority
            />
          </div>

          <div className="w-full md:w-1/3 px-10 py-12 sm:px-12 sm:py-14 bg-white rounded-lg">
            <div className="flex justify-center mb-6">
              <div className="relative w-40 h-12">
                <Image
                  src="/images/logo.svg"
                  alt="Logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>

            <div className="text-center mb-8">
              <h2 className="text-lg font-medium text-gray-800 mb-2">
                Welcome back
              </h2>
              <p className="text-gray-800 text-xl font-semibold">
                Login to your account
              </p>
            </div>

            {/* <GoogleSignIn /> */}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="email"
                  className="block text-gray-700 text-sm font-medium mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  onChange={handleChange}
                  id="email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-gray-400 text-gray-800"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block text-gray-700 text-sm font-medium mb-2"
                >
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  onChange={handleChange}
                  id="password"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-gray-400 text-gray-800"
                  required
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <div className="relative">
                    <input
                      type="checkbox"
                      name="remember"
                      className="sr-only peer"
                    />
                    <div className="w-5 h-5 border-2 border-gray-300 rounded-full peer-checked:border-blue-600 peer-checked:bg-blue-600 transition-all duration-200"></div>
                    <div className="absolute inset-0 flex items-center justify-between pointer-events-none">
                      <svg
                        className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity duration-200"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="3"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                  </div>
                  <span className="text-xs text-gray-600 group-hover:text-gray-800 transition-colors">
                    Remember me
                  </span>
                </label>
                <Link
                  href="/forgot-password"
                  className="text-xs text-blue-600 hover:text-blue-700 font-medium"
                >
                  Forgot password?
                </Link>
              </div>

              <button
                type="submit"
                disabled={isPending}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-colors duration-200 mt-2 shadow-md hover:shadow-lg"
              >
                {isPending ? "Logging in..." : "Login"}
              </button>
            </form>

            <p className="text-gray-500 text-xs mt-8">
              Don&apos;t have an account?{" "}
              <Link
                href="/registration"
                className="text-blue-600 hover:text-blue-700"
              >
                Create New Account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginPage;
