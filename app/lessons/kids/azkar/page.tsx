"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function AzkarPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const id = searchParams.get("id");

  const azkar = [
    {
      id: 1,
      title: "ذكر الاستيقاظ",
      text: "الحمد لله الذي أحيانا بعدما أماتنا وإليه النشور",
    },
    {
      id: 2,
      title: "ذكر النوم",
      text: "باسمك اللهم أموت وأحيا",
    },
    {
      id: 3,
      title: "ذكر قبل الطعام",
      text: "بسم الله",
    },
    {
      id: 4,
      title: "ذكر بعد الطعام",
      text: "الحمد لله الذي أطعمني هذا ورزقنيه من غير حول مني ولا قوة",
    },
    {
      id: 5,
      title: "ذكر دخول المنزل",
      text: "بسم الله ولجنا وبسم الله خرجنا وعلى ربنا توكلنا",
    },
    {
      id: 6,
      title: "ذكر الخروج من المنزل",
      text: "بسم الله توكلت على الله ولا حول ولا قوة إلا بالله",
    },
    {
      id: 7,
      title: "ذكر ركوب السيارة",
      text: "سبحان الذي سخر لنا هذا وما كنا له مقرنين وإنا إلى ربنا لمنقلبون",
    },
    {
      id: 8,
      title: "الاستغفار",
      text: "أستغفر الله",
    },
    {
      id: 9,
      title: "التسبيح",
      text: "سبحان الله",
    },
    {
      id: 10,
      title: "الحمد",
      text: "الحمد لله",
    },
    {
      id: 11,
      title: "الشهادة",
      text: "أشهد أن لا إله إلا الله وأن محمداً رسول الله",
    },
    {
      id: 12,
      title: "التكبير",
      text: "الله أكبر",
    },
    {
      id: 13,
      title: "الحوقلة",
      text: "لا حول ولا قوة إلا بالله",
    },
  ];

  const selectedZekr = azkar.find((zekr) => zekr.id === Number(id));

  // ===== LIST MODE =====
  if (!id) {
    return (
      <div className="p-6 max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <button
            onClick={() => router.push("/stage/kids")}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
          >
            ← الرجوع للدروس
          </button>

          <h1 className="text-3xl font-bold">الأذكار - مرحلة الصغار</h1>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-2xl p-6 mb-10 text-center">
          <p className="text-lg leading-8">
            تعلم الأذكار اليومية التي تساعدنا على تذكر الله في كل وقت.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {azkar.map((zekr) => (
            <div
              key={zekr.id}
              className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition"
            >
              <h2 className="text-xl font-bold text-center mb-6">
                {zekr.title}
              </h2>

              <div className="flex justify-center">
                <button
                  onClick={() => router.push(`/lessons/kids/azkar?id=${zekr.id}`)}
                  className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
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

  // ===== READ MODE =====
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <button
        onClick={() => router.push("/lessons/kids/azkar")}
        className="mb-6 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
      >
        ← الرجوع للأذكار
      </button>

      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-center mb-8">
          {selectedZekr?.title}
        </h1>

        <div className="bg-green-50 border border-green-200 rounded-2xl p-8">
          <p className="text-3xl leading-loose text-center font-medium">
            {selectedZekr?.text}
          </p>
        </div>
      </div>
    </div>
  );
}
