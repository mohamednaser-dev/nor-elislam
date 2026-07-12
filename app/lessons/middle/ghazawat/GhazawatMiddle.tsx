"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function GhazawatPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const id = searchParams.get("id");

  const ghazawat = [
    {
      id: 1,
      title: "غزوة بدر الكبرى",
      brief:
        "أول معركة فاصلة بين المسلمين وقريش، وقعت في السابع عشر من رمضان سنة 2 هـ، وانتصر فيها المسلمون رغم قلة عددهم وعدتهم.",
      events: [
        "خرج المسلمون لاعتراض قافلة لقريش.",
        "استعد جيش قريش للقتال.",
        "وقعت المعركة عند منطقة بدر.",
        "نصر الله المسلمين على المشركين.",
        "أُسر عدد من قادة قريش وقتل عدد منهم.",
      ],
      lessons: [
        "التوكل على الله مع الأخذ بالأسباب.",
        "الصبر والثبات سبب للنصر.",
        "طاعة القائد من أسباب النجاح.",
        "الإيمان أقوى من كثرة العدد والعدة.",
      ],
    },

    {
      id: 2,
      title: "غزوة أحد",
      brief:
        "وقعت في السنة الثالثة للهجرة عند جبل أحد، وكانت درسًا عظيمًا للمسلمين بعد مخالفة بعض الرماة لأمر النبي ﷺ.",
      events: [
        "بدأ المسلمون المعركة متفوقين.",
        "ترك بعض الرماة أماكنهم لجمع الغنائم.",
        "استغل خالد بن الوليد ذلك قبل إسلامه والتف بفرسانه.",
        "أصيب المسلمون بخسائر واستشهد عدد من الصحابة.",
        "أصيب النبي ﷺ أثناء المعركة.",
      ],
      lessons: [
        "طاعة أوامر الرسول ﷺ واجبة.",
        "مخالفة التعليمات تؤدي إلى نتائج خطيرة.",
        "الصبر عند الابتلاء.",
        "عدم الاغترار بالنصر.",
      ],
    },
    {
      id: 3,
      title: "غزوة بني النضير",
      brief:
        "وقعت في السنة الرابعة للهجرة بعد أن نقض بنو النضير عهدهم مع المسلمين وحاولوا الغدر بالنبي ﷺ.",
      events: [
        "ذهب النبي ﷺ إلى بني النضير يطلب منهم المشاركة في دفع دية.",
        "خطط بنو النضير لقتل النبي ﷺ بإلقاء صخرة عليه.",
        "أخبر الله نبيه بالمؤامرة فغادر المكان.",
        "حاصر المسلمون بني النضير عدة أيام.",
        "خرج بنو النضير من المدينة بعد استسلامهم.",
      ],
      lessons: [
        "الله يحفظ رسوله ﷺ.",
        "الغدر والخيانة من الأخلاق المذمومة.",
        "الوفاء بالعهد من صفات المؤمنين.",
        "الثقة بالله في مواجهة الأعداء.",
      ],
    },

    {
      id: 4,
      title: "غزوة الخندق (الأحزاب)",
      brief:
        "وقعت في السنة الخامسة للهجرة عندما اجتمعت قبائل كثيرة لمحاربة المسلمين، فأشار سلمان الفارسي رضي الله عنه بحفر الخندق حول المدينة.",
      events: [
        "اجتمع الأحزاب لمحاربة المسلمين.",
        "حفر المسلمون الخندق دفاعًا عن المدينة.",
        "فشل المشركون في عبور الخندق.",
        "أرسل الله ريحًا شديدة فرقت جموع الأحزاب.",
        "عاد الأحزاب دون تحقيق أهدافهم.",
      ],
      lessons: [
        "أهمية التخطيط والأخذ بالأسباب.",
        "الشورى سبب للنجاح.",
        "الصبر والثبات في الشدائد.",
        "نصر الله يأتي للمؤمنين عند الصبر.",
      ],
    },

    {
      id: 5,
      title: "غزوة بني قريظة",
      brief:
        "وقعت بعد غزوة الخندق في السنة الخامسة للهجرة، بعدما نقض بنو قريظة عهدهم مع المسلمين وتحالفوا مع الأحزاب.",
      events: [
        "نقض بنو قريظة عهدهم مع المسلمين.",
        "توجه المسلمون إليهم بعد انتهاء غزوة الخندق.",
        "حاصرهم المسلمون حتى استسلموا.",
        "حُكم فيهم بما وافق حكم الله.",
      ],
      lessons: [
        "الوفاء بالعهد من أعظم الأخلاق.",
        "الخيانة لها عواقب وخيمة.",
        "العدل أساس الحكم.",
        "التمسك بالحق سبب للعزة.",
      ],
    },
  ];

  const selectedGhazwa = ghazawat.find((ghazwa) => ghazwa.id === Number(id));

  // ================= LIST MODE =================

  if (!id) {
    return (
      <div className="p-6 max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <button
            onClick={() => router.push("/stage/middle")}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
          >
            ← الرجوع للدروس
          </button>

          <h1 className="text-3xl font-bold">
            الغزوات الإسلامية - مرحلة المتوسط
          </h1>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-2xl p-6 mb-10 text-center">
          <p className="text-lg leading-8">
            نتعرف في هذا القسم على بعض الغزوات المهمة في السيرة النبوية، ونتعلم
            منها الدروس والعبر التي تنفعنا في حياتنا.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ghazawat.map((ghazwa) => (
            <div
              key={ghazwa.id}
              className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition"
            >
              <h2 className="text-2xl font-bold text-center mb-6">
                {ghazwa.title}
              </h2>

              <div className="flex justify-center">
                <button
                  onClick={() =>
                    router.push(`/lessons/middle/ghazawat?id=${ghazwa.id}`)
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
        onClick={() => router.push("/lessons/middle/ghazawat")}
        className="mb-6 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
      >
        ← الرجوع للغزوات
      </button>

      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-4xl font-bold text-center mb-10">
          {selectedGhazwa?.title}
        </h1>

        {/* نبذة */}
        <div className="bg-green-50 border border-green-200 rounded-2xl p-6 mb-8">
          <h2 className="text-2xl font-bold text-green-700 mb-4">
            📖 نبذة عن الغزوة
          </h2>

          <p className="text-xl leading-loose">{selectedGhazwa?.brief}</p>
        </div>

        {/* أهم الأحداث */}
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 mb-8">
          <h2 className="text-2xl font-bold text-blue-700 mb-4">
            ⭐ أهم الأحداث
          </h2>

          <ul className="list-disc pr-6 space-y-3 text-lg leading-8">
            {selectedGhazwa?.events.map((event, index) => (
              <li key={index}>{event}</li>
            ))}
          </ul>
        </div>

        {/* الدروس المستفادة */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6">
          <h2 className="text-2xl font-bold text-yellow-700 mb-4">
            📚 الدروس المستفادة
          </h2>

          <ul className="list-disc pr-6 space-y-3 text-lg leading-8">
            {selectedGhazwa?.lessons.map((lesson, index) => (
              <li key={index}>{lesson}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
