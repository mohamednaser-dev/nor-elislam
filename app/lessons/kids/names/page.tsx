"use client";

import { useRouter } from "next/navigation";

export default function AllahNamesPage() {
  const router = useRouter();

  const names = [
    { id: 1, name: "الله" },
    { id: 2, name: "الرحمن" },
    { id: 3, name: "الرحيم" },
    { id: 4, name: "الملك" },
    { id: 5, name: "القدوس" },
    { id: 6, name: "السلام" },
    { id: 7, name: "المؤمن" },
    { id: 8, name: "المهيمن" },
    { id: 9, name: "العزيز" },
    { id: 10, name: "الجبار" },
    { id: 11, name: "المتكبر" },
    { id: 12, name: "الخالق" },
    { id: 13, name: "البارئ" },
    { id: 14, name: "المصور" },
    { id: 15, name: "الغفار" },
    { id: 16, name: "القهار" },
    { id: 17, name: "الوهاب" },
    { id: 18, name: "الرزاق" },
    { id: 19, name: "الفتاح" },
    { id: 20, name: "العليم" },
    { id: 21, name: "القابض" },
    { id: 22, name: "الباسط" },
    { id: 23, name: "الخافض" },
    { id: 24, name: "الرافع" },
    { id: 25, name: "المعز" },
    { id: 26, name: "المذل" },
    { id: 27, name: "السميع" },
    { id: 28, name: "البصير" },
    { id: 29, name: "الحكم" },
    { id: 30, name: "العدل" },
    { id: 31, name: "اللطيف" },
    { id: 32, name: "الخبير" },
    { id: 33, name: "الحليم" },
    { id: 34, name: "العظيم" },
    { id: 35, name: "الغفور" },
    { id: 36, name: "الشكور" },
    { id: 37, name: "العلي" },
    { id: 38, name: "الكبير" },
    { id: 39, name: "الحفيظ" },
    { id: 40, name: "المقيت" },
    { id: 41, name: "الحسيب" },
    { id: 42, name: "الجليل" },
    { id: 43, name: "الكريم" },
    { id: 44, name: "الرقيب" },
    { id: 45, name: "المجيب" },
    { id: 46, name: "الواسع" },
    { id: 47, name: "الحكيم" },
    { id: 48, name: "الودود" },
    { id: 49, name: "المجيد" },
    { id: 50, name: "الباعث" },
    { id: 51, name: "الشهيد" },
    { id: 52, name: "الحق" },
    { id: 53, name: "الوكيل" },
    { id: 54, name: "القوي" },
    { id: 55, name: "المتين" },
    { id: 56, name: "الولي" },
    { id: 57, name: "الحميد" },
    { id: 58, name: "المحصي" },
    { id: 59, name: "المبدئ" },
    { id: 60, name: "المعيد" },
    { id: 61, name: "المحيي" },
    { id: 62, name: "المميت" },
    { id: 63, name: "الحي" },
    { id: 64, name: "القيوم" },
    { id: 65, name: "الواجد" },
    { id: 66, name: "الماجد" },
    { id: 67, name: "الواحد" },
    { id: 68, name: "الصمد" },
    { id: 69, name: "القادر" },
    { id: 70, name: "المقتدر" },
    { id: 71, name: "المقدم" },
    { id: 72, name: "المؤخر" },
    { id: 73, name: "الأول" },
    { id: 74, name: "الآخر" },
    { id: 75, name: "الظاهر" },
    { id: 76, name: "الباطن" },
    { id: 77, name: "الوالي" },
    { id: 78, name: "المتعالي" },
    { id: 79, name: "البر" },
    { id: 80, name: "التواب" },
    { id: 81, name: "المنتقم" },
    { id: 82, name: "العفو" },
    { id: 83, name: "الرؤوف" },
    { id: 84, name: "مالك الملك" },
    { id: 85, name: "ذو الجلال والإكرام" },
    { id: 86, name: "المقسط" },
    { id: 87, name: "الجامع" },
    { id: 88, name: "الغني" },
    { id: 89, name: "المغني" },
    { id: 90, name: "المانع" },
    { id: 91, name: "الضار" },
    { id: 92, name: "النافع" },
    { id: 93, name: "النور" },
    { id: 94, name: "الهادي" },
    { id: 95, name: "البديع" },
    { id: 96, name: "الباقي" },
    { id: 97, name: "الوارث" },
    { id: 98, name: "الرشيد" },
    { id: 99, name: "الصبور" },
  ];
  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* زر الرجوع */}
      <div className="flex justify-between items-center mb-8">
        <button
          onClick={() => router.push("/stage/kids")}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
        >
          ← الرجوع للدروس
        </button>

        <h1 className="text-3xl font-bold">أسماء الله الحسنى</h1>
      </div>

      {/* الآية */}
      <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-8 mb-10 text-center shadow-sm">
        <h2 className="text-3xl font-bold text-emerald-700 mb-6">﷽</h2>

        <p className="text-2xl leading-loose font-medium">
          ﴿ وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَىٰ فَادْعُوهُ بِهَا وَذَرُوا
          الَّذِينَ يُلْحِدُونَ فِي أَسْمَائِهِ ۚ سَيُجْزَوْنَ مَا كَانُوا
          يَعْمَلُونَ ﴾
        </p>

        <p className="mt-5 text-lg font-semibold text-gray-700">
          صدق الله العظيم
        </p>

        <p className="mt-2 text-gray-500">سورة الأعراف - الآية 180</p>
      </div>

      {/* بطاقات أسماء الله الحسنى */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
        {names.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition hover:-translate-y-1 p-6 text-center border border-gray-100"
          >
            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-green-600 text-white flex items-center justify-center font-bold text-lg">
              {item.id}
            </div>

            <h2 className="text-2xl font-bold text-green-700">{item.name}</h2>
          </div>
        ))}
      </div>
    </div>
  );
}
