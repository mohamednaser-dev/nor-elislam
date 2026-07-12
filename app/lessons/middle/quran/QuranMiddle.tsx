/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";

const quranParts = [
  {
    part: "الجزء 29 - تبارك",
    surahs: [
      { id: 67, name: "الملك" },
      { id: 68, name: "القلم" },
      { id: 69, name: "الحاقة" },
      { id: 70, name: "المعارج" },
      { id: 71, name: "نوح" },
      { id: 72, name: "الجن" },
      { id: 73, name: "المزمل" },
      { id: 74, name: "المدثر" },
      { id: 75, name: "القيامة" },
      { id: 76, name: "الإنسان" },
      { id: 77, name: "المرسلات" },
    ],
  },

  {
    part: "الجزء 28 - قد سمع",
    surahs: [
      { id: 58, name: "المجادلة" },
      { id: 59, name: "الحشر" },
      { id: 60, name: "الممتحنة" },
      { id: 61, name: "الصف" },
      { id: 62, name: "الجمعة" },
      { id: 63, name: "المنافقون" },
      { id: 64, name: "التغابن" },
      { id: 65, name: "الطلاق" },
      { id: 66, name: "التحريم" },
    ],
  },

  {
    part: "الجزء 27",
    surahs: [
      { id: 51, name: "الذاريات" },
      { id: 52, name: "الطور" },
      { id: 53, name: "النجم" },
      { id: 54, name: "القمر" },
      { id: 55, name: "الرحمن" },
      { id: 56, name: "الواقعة" },
      { id: 57, name: "الحديد" },
    ],
  },

  {
    part: "الجزء 26",
    surahs: [
      { id: 46, name: "الأحقاف" },
      { id: 47, name: "محمد" },
      { id: 48, name: "الفتح" },
      { id: 49, name: "الحجرات" },
      { id: 50, name: "ق" },
    ],
  },
];

const allSurahs = quranParts.flatMap((part) => part.surahs);

export default function QuranMiddlePage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const surahId = searchParams.get("surah");
  const mode = searchParams.get("mode");

  const [ayahs, setAyahs] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchSurah = async () => {
      if (!surahId) return;

      try {
        setLoading(true);

        const res = await fetch(
          `https://api.alquran.cloud/v1/surah/${surahId}`,
        );

        const data = await res.json();

        setAyahs(data.data.ayahs);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchSurah();
  }, [surahId]);
  // =================== قائمة السور ===================
  if (!surahId) {
    return (
      <div className="p-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <button
            onClick={() => router.push("/stage/middle")}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
          >
            ← الرجوع للدروس
          </button>

          <h1 className="text-3xl font-bold">القرآن الكريم - مرحلة المتوسط</h1>
        </div>

        {/* Intro */}
        <div className="bg-green-50 border border-green-200 rounded-2xl p-6 mb-10 text-center">
          <p className="text-lg leading-8">
            في هذه المرحلة ستتعلم سور الأجزاء 29 و28 و27 و26 من القرآن الكريم،
            ويمكنك قراءة السور أو الاستماع إليها.
          </p>
        </div>

        {quranParts.map((part) => (
          <div
            key={part.part}
            className="mb-10 bg-white rounded-2xl shadow-lg p-6"
          >
            <h2 className="text-2xl font-bold text-green-700 border-b pb-3 mb-6">
              📚 {part.part}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {part.surahs.map((surah) => (
                <div
                  key={surah.id}
                  className="bg-gray-50 rounded-xl shadow-sm p-4 flex justify-between items-center"
                >
                  <span className="font-bold text-lg">سورة {surah.name}</span>

                  <div className="flex gap-2">
                    <button
                      onClick={() =>
                        router.push(
                          `/lessons/middle/quran?surah=${surah.id}&mode=read`,
                        )
                      }
                      className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded transition"
                    >
                      📖 قراءة
                    </button>

                    <button
                      onClick={() =>
                        router.push(
                          `/lessons/middle/quran?surah=${surah.id}&mode=listen`,
                        )
                      }
                      className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded transition"
                    >
                      🔊 استماع
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  // =================== Loading ===================
  if (loading) {
    return <div className="p-6 text-center text-xl">جاري تحميل السورة...</div>;
  }

  const currentSurah = allSurahs.find((s) => s.id === Number(surahId));
  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* أزرار الرجوع */}
      <div className="flex gap-4 mb-8">
        <button
          onClick={() => router.push("/lessons/middle/quran")}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          ← الرجوع للسور
        </button>

        <button
          onClick={() => router.push("/stage/middle")}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
        >
          ← الرجوع للدروس
        </button>
      </div>

      {/* عنوان السورة */}
      <div className="bg-amber-100 border-4 border-amber-300 rounded-2xl p-4 mb-8 text-center">
        <h1 className="text-4xl font-bold">سورة {currentSurah?.name}</h1>
      </div>

      {/* الصوت */}
      {mode === "listen" && (
        <div className="text-center mb-8">
          <audio controls className="w-full">
            <source
              src={`https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/${surahId}.mp3`}
              type="audio/mpeg"
            />
          </audio>
        </div>
      )}

      {/* شكل المصحف */}
      <div className="bg-[#fdf8ee] border-4 border-amber-200 rounded-2xl p-8 shadow-xl">
        <div className="quran-font text-center text-[42px] leading-[2.6]">
          {ayahs.map((ayah: any) => (
            <span key={ayah.number}>
              {ayah.text}
              <span className="inline-flex items-center justify-center mx-2 w-10 h-10 border-2 border-amber-700 rounded-full text-base font-bold">
                {ayah.numberInSurah}
              </span>{" "}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
