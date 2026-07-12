/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";

const surahs = [
  { id: 78, name: "النبأ" },
  { id: 79, name: "النازعات" },
  { id: 80, name: "عبس" },
  { id: 81, name: "التكوير" },
  { id: 82, name: "الانفطار" },
  { id: 83, name: "المطففين" },
  { id: 84, name: "الانشقاق" },
  { id: 85, name: "البروج" },
  { id: 86, name: "الطارق" },
  { id: 87, name: "الأعلى" },
  { id: 88, name: "الغاشية" },
  { id: 89, name: "الفجر" },
  { id: 90, name: "البلد" },
  { id: 91, name: "الشمس" },
  { id: 92, name: "الليل" },
  { id: 93, name: "الضحى" },
  { id: 94, name: "الشرح" },
  { id: 95, name: "التين" },
  { id: 96, name: "العلق" },
  { id: 97, name: "القدر" },
  { id: 98, name: "البينة" },
  { id: 99, name: "الزلزلة" },
  { id: 100, name: "العاديات" },
  { id: 101, name: "القارعة" },
  { id: 102, name: "التكاثر" },
  { id: 103, name: "العصر" },
  { id: 104, name: "الهمزة" },
  { id: 105, name: "الفيل" },
  { id: 106, name: "قريش" },
  { id: 107, name: "الماعون" },
  { id: 108, name: "الكوثر" },
  { id: 109, name: "الكافرون" },
  { id: 110, name: "النصر" },
  { id: 111, name: "المسد" },
  { id: 112, name: "الإخلاص" },
  { id: 113, name: "الفلق" },
  { id: 114, name: "الناس" },
];

export default function QuranPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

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

  // قائمة السور
  if (!surahId) {
    return (
      <div className="p-6">
        <div className="flex justify-between items-center mb-8">
          <button
            onClick={() => router.push("/stage/kids")}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
          >
            ← الرجوع للدروس
          </button>

          <h1 className="text-3xl font-bold">القرآن الكريم - مرحلة الصغار</h1>
        </div>
        {/* Intro */}
        <div className="bg-green-50 border border-green-200 rounded-2xl p-6 mb-10 text-center">
          <p className="text-lg leading-8">
            في هذه المرحله ستتعلم الجزء ال 30 من القران الكريم قراءة و استماع
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {surahs.map((s) => (
            <div
              key={s.id}
              className="bg-white p-4 rounded-xl shadow flex justify-between items-center"
            >
              <span className="font-bold text-lg">{s.name}</span>

              <div className="flex gap-2">
                <button
                  onClick={() =>
                    router.push(`/lessons/kids/quran?surah=${s.id}&mode=read`)
                  }
                  className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition"
                >
                  📖 قراءة
                </button>

                <button
                  onClick={() =>
                    router.push(`/lessons/kids/quran?surah=${s.id}&mode=listen`)
                  }
                  className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition"
                >
                  🔊 استماع
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (loading) {
    return <div className="p-6 text-center text-xl">جاري تحميل السورة...</div>;
  }

  const currentSurah = surahs.find((s) => s.id === Number(surahId));

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* أزرار الرجوع */}
      <div className="flex gap-4 mb-8">
        <button
          onClick={() => router.push("/lessons/kids/quran")}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          ← الرجوع للسور
        </button>

        <button
          onClick={() => router.push("/stage/kids")}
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
