"use client";

import Image from "next/image";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { logoutUser } from "@/redux/authSlice";
import { RootState } from "@/redux/store";
import { useRouter } from "next/navigation";
import {
  Search,
  Home,
  Users,
  Bell,
  MessageCircle,
  ChevronDown,
} from "lucide-react";
import { axiosInstance } from "@/lib/axios";

const Navbar = () => {
  const user = useSelector((state: RootState) => state.auth.user);
  const dispatch = useDispatch();
  const [showDropdown, setShowDropdown] = useState(false);
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await axiosInstance.post("/auth/logout", {}, { withCredentials: true });
      dispatch(logoutUser());
      router.push("/login");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  return (
    <div className="sticky top-0 z-50 bg-white">
      <div className="flex items-center justify-between px-6 lg:px-32 py-3">
        <div className="relative w-40 h-10">
          <Image
            src="/images/logo.svg"
            alt="Logo"
            fill
            className="object-contain"
            priority
          />
        </div>

        <div className="hidden md:flex items-center bg-gray-100 rounded-full px-4 py-2 w-[400px]">
          <Search size={18} className="text-gray-400 mr-2" />
          <input
            type="text"
            placeholder="input search text"
            className="bg-transparent outline-none w-full text-sm"
          />
        </div>

        <div className="flex items-center gap-5 relative">
          <div className="flex items-center gap-4 text-gray-600">
            <Home className="cursor-pointer hover:text-blue-500" />

            <Users className="cursor-pointer hover:text-blue-500" />

            <div className="relative">
              <Bell className="cursor-pointer hover:text-blue-500" />
              <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-[10px] px-1.5 rounded-full">
                6
              </span>
            </div>

            <div className="relative">
              <MessageCircle className="cursor-pointer hover:text-blue-500" />
              <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-[10px] px-1.5 rounded-full">
                2
              </span>
            </div>
          </div>

          {user && (
            <div
              onClick={() => setShowDropdown(!showDropdown)}
              className="flex items-center gap-2 cursor-pointer"
            >
              <div className="w-8 h-8 rounded-full overflow-hidden">
                <Image
                  src="/images/user-default-img.webp"
                  alt="user"
                  width={32}
                  height={32}
                  className="w-full h-full object-cover"
                />
              </div>

              <span className="text-sm font-medium hidden md:flex">
                {user.firstName} {user.lastName}
              </span>

              <ChevronDown size={16} />
            </div>
          )}

          {showDropdown && (
            <div className="absolute top-12 right-0 bg-white shadow-lg rounded-lg w-40 p-2">
              <button
                onClick={handleLogout}
                className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 rounded"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
