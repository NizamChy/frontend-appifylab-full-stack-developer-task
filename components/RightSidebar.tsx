"use client";

import Image from "next/image";

const suggestions = [
  {
    id: 1,
    name: "Radovan Skill",
    role: "Dog Trainer",
    image:
      "https://img.freepik.com/free-photo/cheerful-young-man-posing-isolated-grey_171337-10579.jpg",
  },
];

const friends = [
  {
    id: 1,
    name: "Wade Warren",
    role: "Dog Trainer",
    time: "5 min ago",
    image:
      "https://img.freepik.com/free-photo/cheerful-young-man-posing-isolated-grey_171337-10579.jpg",
  },
  {
    id: 2,
    name: "Robert Fox",
    role: "President of Sales",
    online: true,
    image:
      "https://img.freepik.com/free-photo/bearded-man-listening-music-through-earphones_53876-129947.jpg",
  },
  {
    id: 3,
    name: "Jane Cooper",
    role: "Nursing Assistant",
    online: true,
    image:
      "https://img.freepik.com/free-photo/porait-cute-boy-cafe_23-2148436119.jpg",
  },
];

const RightSidebar = () => {
  return (
    <div className="col-span-3 space-y-4 hidden lg:block">
      <div className="bg-white p-4 rounded-xl shadow">
        <h2 className="font-semibold mb-3">You Might Like</h2>

        {suggestions.map((item) => (
          <div key={item.id} className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden">
              <Image
                src={item.image}
                alt={item.name}
                width={40}
                height={40}
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <h3 className="text-sm leading-none">{item.name}</h3>
              <span className="text-xs text-gray-500">{item.role}</span>
            </div>

            <button className="text-blue-500 text-sm font-medium hover:underline">
              Follow
            </button>
          </div>
        ))}
      </div>

      <div className="bg-white p-4 rounded-xl shadow">
        <h2 className="font-semibold mb-3">Your Friends</h2>

        <div className="space-y-2">
          {friends.map((friend) => (
            <div
              key={friend.id}
              className="flex items-center justify-between py-2 px-2 hover:bg-gray-100 rounded-lg"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden">
                  <Image
                    src={friend.image}
                    alt={friend.name}
                    width={40}
                    height={40}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div>
                  <h3 className="text-sm font-semibold leading-none">
                    {friend.name}
                  </h3>
                  <span className="text-xs text-gray-500">{friend.role}</span>
                </div>
              </div>

              {friend.time ? (
                <span className="text-xs text-gray-400">{friend.time}</span>
              ) : (
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RightSidebar;
