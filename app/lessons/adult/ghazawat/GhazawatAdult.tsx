"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function GhazawatPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const id = searchParams.get("id");

  const ghazawat = [
    {
      id: 1,
      title: "غزوة بني المصطلق",
      brief:
        "وقعت غزوة بني المصطلق في شهر شعبان من السنة الخامسة للهجرة، بعدما بلغ النبي ﷺ أن قبيلة بني المصطلق تستعد لمهاجمة المسلمين، فبادر بالخروج إليهم قبل أن يبدأوا القتال، وانتهت الغزوة بانتصار المسلمين ودخول عدد كبير من القبيلة في الإسلام.",
      reason:
        "استعداد بني المصطلق للهجوم على المسلمين وتحريضهم القبائل ضد الدولة الإسلامية.",
      place: "منطقة المريسيع بالقرب من ديار بني المصطلق.",
      year: "5 هـ",
      result:
        "انتصار المسلمين، وأُسر عدد من بني المصطلق، وكان زواج النبي ﷺ من جويرية بنت الحارث سببًا في عتق الأسرى وإسلام الكثير منهم.",
      events: [
        "وصلت الأخبار إلى النبي ﷺ بأن بني المصطلق يستعدون للقتال.",
        "خرج النبي ﷺ بجيش المسلمين لملاقاتهم.",
        "وقعت المعركة عند ماء المريسيع.",
        "انتصر المسلمون بسرعة.",
        "أُسر عدد من رجال ونساء بني المصطلق.",
        "تزوج النبي ﷺ من جويرية بنت الحارث رضي الله عنها.",
        "أعتق المسلمون كثيرًا من الأسرى بعد هذا الزواج.",
      ],
      lessons: [
        "أهمية المبادرة لحماية المسلمين.",
        "الرحمة سبب في دخول الناس في الإسلام.",
        "حسن معاملة الأسرى من أخلاق الإسلام.",
        "التخطيط الجيد يمنع وقوع الأخطار.",
      ],
    },

    {
      id: 2,
      title: "صلح الحديبية",
      brief:
        "في السنة السادسة للهجرة خرج النبي ﷺ مع أصحابه لأداء العمرة، فمنعتهم قريش من دخول مكة، وبعد مفاوضات طويلة تم عقد صلح الحديبية الذي كان فتحًا عظيمًا للمسلمين ومقدمة لفتح مكة.",
      reason: "رغبة المسلمين في أداء العمرة دون قتال، ورفض قريش دخولهم مكة.",
      place: "منطقة الحديبية بالقرب من مكة.",
      year: "6 هـ",
      result:
        "إبرام هدنة لمدة عشر سنوات بين المسلمين وقريش، وانتشار الإسلام بصورة كبيرة بعد الصلح.",
      events: [
        "خرج المسلمون بنية العمرة فقط.",
        "منعت قريش المسلمين من دخول مكة.",
        "أرسل النبي ﷺ عثمان بن عفان رضي الله عنه للتفاوض.",
        "انتشرت شائعة مقتل عثمان فكانت بيعة الرضوان.",
        "تم توقيع صلح الحديبية بين المسلمين وقريش.",
        "عاد المسلمون إلى المدينة على أن يعتمروا في العام التالي.",
      ],
      lessons: [
        "الحكمة في اتخاذ القرارات.",
        "السلام قد يكون أفضل من الحرب.",
        "الوفاء بالعهد من صفات المؤمنين.",
        "الصبر يؤدي إلى نتائج عظيمة.",
      ],
    },

    {
      id: 3,
      title: "غزوة خيبر",
      brief:
        "وقعت غزوة خيبر في السنة السابعة للهجرة، وكانت خيبر تضم حصونًا قوية اتخذها اليهود مركزًا للتحريض على المسلمين، فانتهت الغزوة بفتح خيبر وانتصار المسلمين.",
      reason: "تحالف يهود خيبر مع أعداء المسلمين وتحريضهم على قتال المسلمين.",
      place: "خيبر شمال المدينة المنورة.",
      year: "7 هـ",
      result:
        "فتح حصون خيبر، وتأمين الدولة الإسلامية من خطر كبير، وعقد اتفاق مع أهل خيبر.",
      events: [
        "توجه المسلمون إلى خيبر.",
        "حاصر المسلمون الحصون.",
        "فُتحت الحصون تباعًا.",
        "أعطى النبي ﷺ الراية لعلي بن أبي طالب رضي الله عنه.",
        "فتح الله حصن خيبر على يد المسلمين.",
        "تم الاتفاق مع أهل خيبر على البقاء مقابل جزء من الثمار.",
      ],
      lessons: [
        "الشجاعة والإيمان طريق النصر.",
        "أهمية القيادة الصالحة.",
        "الصبر في مواجهة الصعوبات.",
        "العدل حتى مع الأعداء.",
      ],
    },

    {
      id: 4,
      title: "غزوة مؤتة",
      brief:
        "وقعت غزوة مؤتة في السنة الثامنة للهجرة، وكانت أول مواجهة بين المسلمين والروم، وأظهرت قوة المسلمين وثباتهم رغم تفوق جيش الروم في العدد.",
      reason:
        "قتل رسول النبي ﷺ الذي أرسله إلى حاكم بصرى، وهو مخالف للأعراف والمواثيق.",
      place: "مؤتة في بلاد الشام.",
      year: "8 هـ",
      result:
        "استشهاد قادة الجيش الثلاثة، وتولي خالد بن الوليد القيادة وإنقاذ الجيش والعودة به سالمًا.",
      events: [
        "جهز النبي ﷺ جيشًا قوامه ثلاثة آلاف مقاتل.",
        "عيّن زيد بن حارثة قائدًا للجيش.",
        "استشهد زيد ثم جعفر بن أبي طالب ثم عبد الله بن رواحة رضي الله عنهم.",
        "تولى خالد بن الوليد قيادة الجيش.",
        "نجح خالد في إعادة تنظيم الجيش.",
        "عاد الجيش الإسلامي إلى المدينة بعد الحفاظ عليه.",
      ],
      lessons: [
        "الثبات عند الشدائد.",
        "مكانة الشهادة في الإسلام.",
        "أهمية القيادة الحكيمة.",
        "الانسحاب المنظم قد يكون قرارًا صحيحًا للحفاظ على الجيش.",
      ],
    },
    {
      id: 5,
      title: "فتح مكة",
      brief:"كان فتح مكة في الثامنة من الهجره بعد ان نقضت قريش عهدها مع رسول الله ﷺ، فخرج النبي ﷺ ومعه جيش المسلمين إلى مكة، ودخلها بسلام دون قتال، وأعلن العفو عن أهلها، مما أدى إلى انتشار الإسلام في الجزيرة العربية.",
      reason: "كان فتح مكه بسبب نقض قريش العهد مع رسول الله ﷺ .",
      place: "مكة المكرمة.",
      year: "8 هـ",
      result: "فتح مكة، وانتهاء الحرب، وتوحيد الأمة الإسلامية.",
      events: [
        "توجه المسلمون إلى مكة.",
        "استسلام أهل مكة.",
        "فتح مكة بسلام.",
        "الإقرار بالإسلام من قبل أهل مكة.",
      ],
      lessons: [
        "السلام والتسامح في الإسلام.",
        "أهمية الهدى والرحمة.",
        "القوة والعدالة في التعامل مع الأعداء.",
        "الوحدة والأمان في المجتمع الإسلامي.",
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
            onClick={() => router.push("/stage/advanced")}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
          >
            ← الرجوع للدروس
          </button>

          <h1 className="text-3xl font-bold">
            الغزوات الإسلامية - المرحلة المتقدمة
          </h1>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-2xl p-6 mb-10 text-center">
          <p className="text-lg leading-8">
            في هذا القسم نتعرف على عدد من أهم الغزوات والأحداث العسكرية في
            السيرة النبوية، مع بيان أسبابها وأحداثها ونتائجها والدروس المستفادة
            منها.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ghazawat.map((ghazwa) => (
            <div
              key={ghazwa.id}
              className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition"
            >
              <h2 className="text-2xl font-bold text-center mb-4">
                {ghazwa.title}
              </h2>

              <p className="text-gray-600 text-center mb-6">{ghazwa.year}</p>

              <div className="flex justify-center">
                <button
                  onClick={() =>
                    router.push(`/lessons/adult/ghazawat?id=${ghazwa.id}`)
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
        onClick={() => router.push("/lessons/adult/ghazawat")}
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

        {/* السبب */}
        <div className="bg-red-50 border border-red-200 rounded-2xl p-6 mb-8">
          <h2 className="text-2xl font-bold text-red-700 mb-4">
            ⚔️ سبب الغزوة
          </h2>

          <p className="text-lg leading-8">{selectedGhazwa?.reason}</p>
        </div>

        {/* المكان والسنة */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
            <h2 className="text-2xl font-bold text-blue-700 mb-3">
              📍 مكان الغزوة
            </h2>

            <p className="text-lg">{selectedGhazwa?.place}</p>
          </div>

          <div className="bg-purple-50 border border-purple-200 rounded-2xl p-6">
            <h2 className="text-2xl font-bold text-purple-700 mb-3">
              📅 السنة
            </h2>

            <p className="text-lg">{selectedGhazwa?.year}</p>
          </div>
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
        {/* النتيجة */}
        <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-6 mb-8">
          <h2 className="text-2xl font-bold text-indigo-700 mb-4">
            🏆 نتيجة الغزوة
          </h2>

          <p className="text-lg leading-8">{selectedGhazwa?.result}</p>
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
