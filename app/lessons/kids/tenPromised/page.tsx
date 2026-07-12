"use client";

import { useRouter } from "next/navigation";

export default function TenPromisedPage() {
  const router = useRouter();

  const tenPromised = [
    {
      id: 1,
      title: "أبو بكر الصديق",
    },
    {
      id: 2,
      title: "عمر بن الخطاب",
    },
    {
      id: 3,
      title: "عثمان بن عفان",
    },
    {
      id: 4,
      title: "علي بن أبي طالب",
    },
    {
      id: 5,
      title: "طلحه بن عبيد الله",
    },
    {
      id: 6,
      title: "الزبير بن العوام",
    },
    {
      id: 7,
      title: "عبد الرحمن بن عوف",
    },
    {
      id: 8,
      title: "سعد بن أبي وقاص",
    },
    {
      id: 9,
      title: "سعيد بن زيد",
    },
    {
      id: 10,
      title: "ابو عبيده بن الجراح",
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

        <h1 className="text-3xl font-bold">العشرة المبشرين بالجنة</h1>
      </div>
      {/* cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 mt-8">
        {tenPromised.map((person) => (
          <div
            key={person.id}
            className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl hover:bg-green-500 hover:text-white transition"
          >
            <h2 className="text-2xl font-bold text-center mb-4">
              {person.title}
              <br />
              <p className="text-2xl font-normal text-gray-600 mt-2">
                رضي الله عنه
              </p>
            </h2>
          </div>
        ))}
      </div>
    </div>
  );
}
