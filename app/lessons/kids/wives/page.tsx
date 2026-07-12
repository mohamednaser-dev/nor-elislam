"use client";

import { useRouter } from "next/navigation";

export default function WivesPage() {
  const router = useRouter();

  const wives = [
    {
      id: 1,
      title: "خديجة بنت خويلد",
    },
    {
      id: 2,
      title: "سودة بنت زمعة",
    },
    {
      id: 3,
      title: "عائشة بنت أبي بكر",
    },
    {
      id: 4,
      title: "حفصة بنت عمر بن الخطاب",
    },
    {
      id: 5,
      title: "زينب بنت خزيمة",
    },
    {
      id: 6,
      title: "أم سلمة (هند بنت أبي أمية)",
    },
    {
      id: 7,
      title: "زينب بنت جحش",
    },
    {
      id: 8,
      title: "جويرية بنت الحارث",
    },
    {
      id: 9,
      title: "أم حبيبة (رملة بنت أبي سفيان)",
    },
    {
      id: 10,
      title: "صفية بنت حيي بن أخطب",
    },
    {
      id: 11,
      title: "ميمونة بنت الحارث",
    },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <button
          onClick={() => router.push("/stage/kids")}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
        >
          ← الرجوع للدروس
        </button>
        <h1 className="text-3xl font-bold">زوجات النبي ﷺ</h1>
      </div>
      {/* cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 mt-8">
        {wives.map((wife) => (
          <div
            key={wife.id}
            className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl hover:bg-green-500 hover:text-white transition"
          >
            <h2 className="text-2xl font-bold text-center mb-4">
              {wife.title}
              <br />
              <p className="text-2xl font-normal text-gray-600 mt-2">
                رضي الله عنها
              </p>
            </h2>
          </div>
        ))}
      </div>
    </div>
  );
}
