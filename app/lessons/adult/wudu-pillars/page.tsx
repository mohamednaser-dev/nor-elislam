"use client";

import { useRouter } from "next/navigation";

export default function WuduPillarsPage() {
  const router = useRouter();

  const pillars = [
    {
      id: 1,
      pillar: "النية",
      desc: "أن تنوي الوضوء لله تعالى.",
    },
    {
      id: 2,
      pillar: "غسل الوجه",
      desc: "أن تغسل وجهك كاملاً من منبت الشعر إلى أسفل الذقن و من الأذن إلى الأذن.",
    },
    {
      id: 3,
      pillar: "غسل اليدين إلى المرفقين",
      desc: "أن تغسل يديك من أطراف الأصابع إلى المرفقين.",
    },
    {
      id: 4,
      pillar: "مسح الرأس",
      desc: "أن تمسح رأسك بيديك المبللتين.",
    },
    {
      id: 5,
      pillar: "غسل القدمين",
      desc: "أن تغسل قدميك كاملاً من أطراف الأصابع إلى المرفقين.",
    },
    {
      id: 6,
      pillar: "الترتيب",
      desc: "أن تقوم بالوضوء بالترتيب الصحيح.",
    },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <button
          onClick={() => router.push("/stage/advanced")}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
        >
          ← الرجوع للدروس
        </button>
        <h1 className="text-3xl font-bold">أركان الوضوء</h1>
      </div>
      <div className="bg-green-50 border border-green-200 rounded-2xl p-6 mb-8 text-center">
        <p className="text-lg leading-8">
          أركان الوضوء ستة أركان ولا يصح الوضوء من دونها
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pillars.map((pillar) => (
          <div
            key={pillar.id}
            className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition"
          >
            <h2 className="text-2xl font-bold text-center mb-4">
              {pillar.pillar}
            </h2>
            <p className="text-gray-700 text-center leading-8">{pillar.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
