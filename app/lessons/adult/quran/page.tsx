/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";

const surahs = [
  // ===== الجزء 25 =====
  { id: 41, name: "فصلت" },
  { id: 42, name: "الشورى" },
  { id: 43, name: "الزخرف" },
  { id: 44, name: "الدخان" },
  { id: 45, name: "الجاثية" },

  // ===== الجزء 24 =====
  { id: 39, name: "الزمر" },
  { id: 40, name: "غافر" },

  // ===== الجزء 23 =====
  { id: 36, name: "يس" },
  { id: 37, name: "الصافات" },
  { id: 38, name: "ص" },

  // ===== الجزء 22 =====
  { id: 33, name: "الأحزاب" },
  { id: 34, name: "سبأ" },
  { id: 35, name: "فاطر" },

  // ===== الجزء 21 =====
  { id: 29, name: "العنكبوت" },
  { id: 30, name: "الروم" },
  { id: 31, name: "لقمان" },
  { id: 32, name: "السجدة" },

  // ===== الجزء 20 =====
  { id: 27, name: "النمل" },
  { id: 28, name: "القصص" },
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
  // ================= LIST MODE =================

  if (!surahId) {
    return (
      <div className="p-6">
        <div className="flex justify-between items-center mb-8">
          <button
            onClick={() => router.push("/stage/advanced")}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
          >
            ← الرجوع للدروس
          </button>

          <h1 className="text-3xl font-bold">القرآن الكريم - مرحلة الكبار</h1>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-2xl p-6 mb-8 text-center">
          <p className="text-lg leading-8">
            اقرأ واستمع إلى سور القرآن الكريم من الأجزاء
            <span className="font-bold"> 20 إلى 25 </span>
            مع إمكانية القراءة والاستماع.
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
                    router.push(`/lessons/adult/quran?surah=${s.id}&mode=read`)
                  }
                  className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition"
                >
                  📖 قراءة
                </button>

                <button
                  onClick={() =>
                    router.push(
                      `/lessons/adult/quran?surah=${s.id}&mode=listen`,
                    )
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

  // ================= LOADING =================

  if (loading) {
    return <div className="p-6 text-center text-xl">جاري تحميل السورة...</div>;
  }

  const currentSurah = surahs.find((s) => s.id === Number(surahId));
  // ================= READ MODE =================

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* أزرار الرجوع */}
      <div className="flex gap-4 mb-8">
        <button
          onClick={() => router.push("/lessons/adult/quran")}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          ← الرجوع للسور
        </button>

        <button
          onClick={() => router.push("/stage/advanced")}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
        >
          ← الرجوع للدروس
        </button>
      </div>

      {/* عنوان السورة */}
      <div className="bg-amber-100 border-4 border-amber-300 rounded-2xl p-4 mb-8 text-center">
        <h1 className="text-4xl font-bold">سورة {currentSurah?.name}</h1>
      </div>

      {/* الاستماع */}
      {mode === "listen" && (
        <div className="text-center mb-8">
          <audio controls className="w-full">
            <source
              src={`https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/${surahId}.mp3`}
              type="audio/mpeg"
            />
            متصفحك لا يدعم تشغيل الصوت.
          </audio>
        </div>
      )}

      {/* المصحف */}
      <div className="bg-[#fdf8ee] border-4 border-amber-200 rounded-2xl p-8 shadow-xl">
        {currentSurah?.name !== "التوبة" && (
          <div className="text-center text-5xl mb-10 font-bold">﷽</div>
        )}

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
