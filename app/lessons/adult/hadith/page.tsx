"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function HadithPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const id = searchParams.get("id");

  const hadiths = [
    {
      id: 1,
      title: "البخيل.",
      text: "قال رسول اللهﷺ : البخيل من ذكرت عنده فلم يصل علي.",
      narrator: "الحسين بن علي بن أبي طالب.",
      source: "فتح الباري لابن حجر",
    },
    {
      id: 2,
      title: " خيركم من تعلم القران و علمه .",
      text: "قال رسول اللهﷺ : خيركم من تعلم القران و علمه .",
      narrator: "عثمان بن عفان",
      source: "صحيح البخاري",
    },
    {
      id: 3,
      title: "من يرد الله به خيراً.",
      text: "قال رسول اللهﷺ : من يرد الله به خيراً يفقهه في الدين.",
      narrator: "معاوية بن أبي سفيان",
      source: "صحيح البخاري",
    },
    {
      id: 4,
      title:"لا يؤمن أحدكم حتى يحب لأخيه ما يحب لنفسه.",
      text:"قال رسول اللهﷺ : لا يؤمن أحدكم حتى يحب لأخيه ما يحب لنفسه.",
      narrator:"أنس بن مالك",
      source:"صحيح البخاري"
    },
    {
      id: 5,
      title:"من غشنا فليس منا ",
      text:"قال رسول اللهﷺ : من حمل علينا السلاح فليس منا و من غشنا فليس منا.",
      narrator:"أبو هريرة",
      source:"صحيح مسلم"
    },
    {
      id: 6,
      title:"أحب الأعمال الى الله",
      text:"قال رسول اللهﷺ : أحب الأعمال الى الله أدومها وإن قل",
      narrator:"عائشة ام المؤمنين",
      source:"صحيح مسلم"
    },
  ];

  const selectedHadith = hadiths.find((hadith) => hadith.id === Number(id));

  // ================= LIST MODE =================

  if (!id) {
    return (
      <div className="p-6 max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <button
            onClick={() => router.push("/stage/advanced")}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
          >
            ← الرجوع للدروس
          </button>

          <h1 className="text-3xl font-bold">
            الأحاديث النبوية - مرحلة المتوسط
          </h1>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-2xl p-6 mb-10 text-center">
          <p className="text-lg leading-8">
            قال رسول الله ﷺ: «خيركم من تعلم القرآن وعلمه»، والسنة النبوية هي
            المصدر الثاني للتشريع بعد القرآن الكريم، فاحرص على تعلم أحاديث النبي
            ﷺ والعمل بها.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {hadiths.map((hadith) => (
            <div
              key={hadith.id}
              className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition"
            >
              <h2 className="text-2xl font-bold text-center mb-6">
                {hadith.title}
              </h2>

              <div className="flex justify-center">
                <button
                  onClick={() =>
                    router.push(`/lessons/adult/hadith?id=${hadith.id}`)
                  }
                  className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition"
                >
                  📖 قراءة
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  // ================= READ MODE =================

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <button
        onClick={() => router.push("/lessons/adult/hadith")}
        className="mb-6 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
      >
        ← الرجوع للأحاديث
      </button>

      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-4xl font-bold text-center mb-10">
          {selectedHadith?.title}
        </h1>

        <div className="bg-green-50 border border-green-200 rounded-2xl p-8 mb-8">
          <p className="text-3xl leading-loose text-center font-medium">
            {selectedHadith?.text}
          </p>
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 space-y-4">
          <div>
            <h2 className="text-xl font-bold text-green-700 mb-2">الراوي</h2>

            <p className="text-lg">{selectedHadith?.narrator}</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-green-700 mb-2">المصدر</h2>

            <p className="text-lg leading-8">{selectedHadith?.source}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
