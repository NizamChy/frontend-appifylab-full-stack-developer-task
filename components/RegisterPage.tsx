/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useRegister } from "@/hooks/useRegister";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
// import GoogleSignIn from "./GoogleSignIn";

export default function RegisterPage() {
  const { mutate, isPending } = useRegister();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    repeatPassword: "",
  });

  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.repeatPassword) {
      toast.error("Passwords do not match");
      return;
    }

    mutate(
      {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        password: formData.password,
      },
      {
        onSuccess: (data) => {
          toast.success("Registration successful 🎉");
          router.push("/login");
        },
        onError: (error: any) => {
          try {
            const rawMessage = error?.response?.data?.message;
            const parsed = JSON.parse(rawMessage);

            if (Array.isArray(parsed)) {
              parsed.forEach((err: any) => {
                toast.error(err.message);
              });
            } else {
              toast.error(rawMessage);
            }
          } catch (e) {
            toast.error(
              error?.response?.data?.message || "Something went wrong",
            );
          }
        },
      },
    );
  };
  return (
    <>
      <div className="relative min-h-screen flex items-center justify-center p-4 bg-gray-200 overflow-hidden">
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
              src="/images/registration.png"
              alt="Registration visual"
              fill
              className="object-contain mix-blend-multiply"
              priority
            />
          </div>

          <div className="w-full md:w-1/3 px-10 py-12 sm:px-12 sm:py-14 bg-white">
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

            <div className="text-center mb-9">
              <h2 className="text-lg font-medium text-gray-800 mb-2">
                Get Started Now
              </h2>
              <p className="text-gray-800 text-xl font-semibold">
                Registration
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="firstName"
                    className="block text-gray-700 text-sm font-medium mb-2"
                  >
                    First Name
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent transition-all bg-white placeholder:text-gray-400 text-gray-800"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="lastName"
                    className="block text-gray-700 text-sm font-medium mb-2"
                  >
                    Last Name
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent transition-all bg-white placeholder:text-gray-400 text-gray-800"
                    required
                  />
                </div>
              </div>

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
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent transition-all bg-white placeholder:text-gray-400 text-gray-800"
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
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent transition-all bg-white placeholder:text-gray-400 text-gray-800"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="repeatPassword"
                  className="block text-gray-700 text-sm font-medium mb-2"
                >
                  Repeat Password
                </label>
                <input
                  type="password"
                  name="repeatPassword"
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent transition-all bg-white placeholder:text-gray-400 text-gray-800"
                  required
                />
              </div>

              <div className="pt-2">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <div className="relative">
                    <input
                      type="checkbox"
                      name="terms"
                      className="sr-only peer"
                      required
                    />
                    <div className="w-5 h-5 border-2 border-gray-300 rounded-full peer-checked:border-blue-600 peer-checked:bg-blue-600 transition-all duration-200"></div>
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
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
                  <span className="text-sm text-gray-600 group-hover:text-gray-800 transition-colors">
                    I agree to{" "}
                    <span className="text-blue-600 font-medium">
                      terms & conditions
                    </span>
                  </span>
                </label>
              </div>

              <button
                type="submit"
                disabled={isPending}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 rounded-xl transition-all duration-200 mt-4 shadow-md hover:shadow-lg transform hover:scale-[1.02] active:scale-[0.98]"
              >
                {isPending ? "Registering..." : "Register"}
              </button>
            </form>

            <p className="text-center text-gray-500 text-xs mt-8">
              Already have an account?{" "}
              <Link
                href="/login"
                className="text-blue-600 hover:text-blue-700 font-semibold hover:underline"
              >
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
