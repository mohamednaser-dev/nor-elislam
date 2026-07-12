"use client";

import { useRouter } from "next/navigation";

export default function IslamPillarsPage() {
  const router = useRouter();

  const pillars = [
    {
      id: 1,
      title: "الشهادتان",
      description: "أشهد أن لا إله إلا الله وأن محمداً رسول الله.",
    },
    {
      id: 2,
      title: "الصلاة",
      description: "نصلي خمس صلوات كل يوم طاعة لله سبحانه وتعالى.",
    },
    {
      id: 3,
      title: "الزكاة",
      description: "نعطي جزءاً من المال للفقراء والمحتاجين عند القدرة.",
    },
    {
      id: 4,
      title: "الصيام",
      description: "نصوم شهر رمضان طاعة لله وتقرباً إليه.",
    },
    {
      id: 5,
      title: "الحج",
      description: "نزور بيت الله الحرام في مكة لمن استطاع إليه سبيلاً.",
    },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <button
          onClick={() => router.push("/stage/kids")}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
        >
          ← الرجوع للدروس
        </button>

        <h1 className="text-3xl font-bold">أركان الإسلام</h1>
      </div>

      {/* Intro */}
      <div className="bg-green-50 border border-green-200 rounded-2xl p-6 mb-10">
        <p className="text-lg leading-9 text-center">
          أركان الإسلام هي الأساس الذي يقوم عليه ديننا الإسلامي، وهي:
          <br />
          شهادة أن لا إله إلا الله وأن محمداً رسول الله،
          <br />
          وإقامة الصلاة،
          <br />
          وإيتاء الزكاة،
          <br />
          وصوم رمضان،
          <br />
          وحج البيت لمن استطاع إليه سبيلاً.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pillars.map((pillar) => (
          <div
            key={pillar.id}
            className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition"
          >
            <h2 className="text-2xl font-bold text-center mb-4">
              {pillar.title}
            </h2>

            <p className="text-gray-700 text-center leading-8">
              {pillar.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
