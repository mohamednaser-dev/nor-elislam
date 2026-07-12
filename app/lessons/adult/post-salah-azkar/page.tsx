"use client";

import { useRouter } from "next/navigation";

export default function PostSalahAzkarPage() {
  const router = useRouter();

  const lessons = [
    {
      id: 1,
      text: "أستغفر الله أستغفر الله أستغفر الله أستغفر الله. اللهم أنت السلام ومنك السلام تباركت يا ذا الجلال والإكرام.",
    },
    {
      id: 2,
      text: "لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير الهم لا مانع لما أعطيت ولا معطي لما منعت ولا ينفع ذا الجد منك الجد.",
    },
    {
      id: 3,
      text: "سبحان الله 33 مرة و الحمد لله 33 مرة و الله اكبر 33 مرة و أكملها بقول: لا  اله إلا الله و حده لا شريك له له لبملك وله الحمد و هو على كل شئ قدير.",
    },
    {
      id: 4,
      text: "ايه الكرسي",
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
        <h1 className="text-3xl font-bold">أذكار بعد الصلاة</h1>
      </div>
      <div className="bg-green-50 border border-green-200 rounded-2xl p-6 mb-8 text-center">
        <p className="text-lg leading-8">
          للصلاة أذكار تقال بعدها سنتعلم البعض منها
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {lessons.map((lesson) => (
          <div
            key={lesson.id}
            className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition"
          >
            <h2 className="text-2xl font-bold text-center mb-4">
              {lesson.text}
            </h2>
          </div>
        ))}
      </div>
    </div>
  );
}
