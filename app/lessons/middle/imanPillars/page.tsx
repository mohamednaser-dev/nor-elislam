"use client";

import { useRouter } from "next/navigation";

export default function ImanPillarsPage() {
  const router = useRouter();

  const imanPillars = [
    {
      id: 1,
      title: "الإيمان بالله",
    },
    {
      id: 2,
      title: "الإيمان بالملائكة",
    },
    {
      id: 3,
      title: "الإيمان بالكتب السماوية",
    },
    {
      id: 4,
      title: "الإيمان بالرسل",
    },
    {
      id: 5,
      title: "الإيمان باليوم الآخر",
    },
    {
      id: 6,
      title: "الإيمان بالقدر خيره وشره",
    },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <button
          onClick={() => router.push("/stage/middle")}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
        >
          ← الرجوع للدروس
        </button>
        <h1 className="text-3xl font-bold">أركان الإيمان</h1>
      </div>
      {/* Intro */}
      <p className="text-2xl text-gray-800 mb-8">
        أركان الإيمان هي ستة أشياء يجب على المسلم الإيمان بها لكي يُعتبر المؤمن
        مؤمناً حسناً.
      </p>
      {/* cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 mt-8">
        {imanPillars.map((pillar) => (
          <div
            key={pillar.id}
            className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl hover:bg-green-500 hover:text-white transition"
          >
            <h2 className="text-2xl font-bold text-center mb-4">
              {pillar.title}
            </h2>
          </div>
        ))}
      </div>
    </div>
  );
}
