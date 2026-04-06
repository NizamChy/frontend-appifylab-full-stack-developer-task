"use client";

import Image from "next/image";
import {
  PlayCircle,
  BarChart3,
  UserPlus,
  Bookmark,
  Users,
  Gamepad2,
  Settings,
  Save,
} from "lucide-react";

const menuItems = [
  { name: "Learning", icon: PlayCircle, isNew: true },
  { name: "Insights", icon: BarChart3 },
  { name: "Find friends", icon: UserPlus },
  { name: "Bookmarks", icon: Bookmark },
  { name: "Group", icon: Users },
  { name: "Gaming", icon: Gamepad2, isNew: true },
  { name: "Settings", icon: Settings },
  { name: "Save post", icon: Save },
];

const suggestedPeople = [
  {
    id: 1,
    name: "Steve Jobs",
    image: "https://i.pravatar.cc/100?img=1",
  },
  {
    id: 2,
    name: "Ryan Roslansky",
    image: "https://i.pravatar.cc/100?img=2",
  },
];

const LeftSidebar = () => {
  return (
    <div className="col-span-3 space-y-4 hidden lg:block">
      <div className="bg-white p-4 rounded-xl shadow">
        <h2 className="font-semibold mb-4">Explore</h2>

        <ul className="space-y-3">
          {menuItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <li
                key={index}
                className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-100 cursor-pointer"
              >
                <div className="flex items-center gap-3 text-gray-600">
                  <Icon size={18} />
                  <span className="text-sm">{item.name}</span>
                </div>

                {item.isNew && (
                  <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded-full">
                    New
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      <div className="bg-white p-4 rounded-xl shadow">
        <h2 className="font-semibold mb-4">Suggested People</h2>

        <div className="space-y-3">
          {suggestedPeople.map((person) => (
            <div
              key={person.id}
              className="flex items-center justify-between p-2 hover:bg-gray-100 rounded-lg"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full overflow-hidden">
                  <Image
                    src={person.image}
                    alt={person.name}
                    width={32}
                    height={32}
                    className="w-full h-full object-cover"
                  />
                </div>

                <span className="text-sm font-medium">{person.name}</span>
              </div>

              <button className="text-blue-500 text-sm font-medium hover:underline">
                Connect
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LeftSidebar;
