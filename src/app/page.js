"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [data, setData] = useState([]);
  useEffect(() => {
    fetch("/api/users")
      .then((res) => res.json())
      .then((data) => {
        console.log("Users:", data.users);
        setData(data.users);
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
      });
  }, []);
  return (
    <div className="bg-gradient-to-b from-blue-800 flex justify-center items-center via-blue-600 to-blue-400 w-full min-h-screen">
      <div className="bg-sky-200 w-[400px] p-8 rounded-2xl shadow-2xl space-y-4">
      <div className="p-3 bg-gray-100 rounded-lg text-center font-semibold">
        Name:
      </div>

      <div className="p-3 bg-gray-100 rounded-lg text-center font-semibold">
        Email:
      </div>

      <div className="p-3 bg-gray-100 rounded-lg text-center font-semibold">
        Age:
      </div>


      </div>
      {data?.map((item) => (
        <div className="" key={item.id}>
          {item.name} - {item.password}
        </div>
      ))}
    </div>
  );
}
