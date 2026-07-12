"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function GuidancePage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const id = searchParams.get("id");

  const guidance = [
    {
      id: 1,
      title: "المحافظة على الصلاة",
      text: "الصلاة هي الركن الثاني من أركان الإسلام، وهي أول ما يُحاسب عليه العبد يوم القيامة. احرص على أدائها في وقتها بخشوع، ولا تؤخرها دون عذر، فهي صلتك بالله تعالى وسبب لطمأنينة القلب.",
    },
    {
      id: 2,
      title: "بر الوالدين",
      text: "بر الوالدين من أعظم الأعمال التي يحبها الله تعالى، ويكون بطاعتهما في المعروف، واحترامهما، والتحدث إليهما بأدب، ومساعدتهما، والدعاء لهما دائمًا.",
    },
    {
      id: 3,
      title: "الصدق",
      text: "الصدق من صفات المؤمن، وهو سبب لمحبة الله والناس. احرص دائمًا على قول الحق، ولا تكذب حتى لو كان الأمر بسيطًا، فالكذب يهدي إلى الفجور.",
    },
    {
      id: 4,
      title: "الأمانة",
      text: "المسلم أمين في كلامه وأفعاله، ويحافظ على حقوق الآخرين وأغراضهم، ولا يخون الأمانة مهما كانت صغيرة، لأن الله يحب الأمناء.",
    },
    {
      id: 5,
      title: "اختيار الصديق الصالح",
      text: "الصديق الصالح يعينك على الخير ويذكرك بالله، أما صديق السوء فقد يبعدك عن الطاعة. لذلك اختر أصحابك بعناية، وابتعد عن كل من يدعوك إلى الخطأ.",
    },
    {
      id: 6,
      title: "احترام المعلم",
      text: "المعلم له فضل كبير بعد الله سبحانه وتعالى، فهو يعلمنا ما ينفعنا. احرص على احترامه، والاستماع إليه، والالتزام بتعليماته، وشكره على جهوده.",
    },
    {
      id: 7,
      title: "آداب استخدام الهاتف والإنترنت",
      text: "استخدم الهاتف والإنترنت فيما ينفع، وابتعد عن مشاهدة ما يغضب الله أو إضاعة الوقت فيما لا يفيد. لا تشارك معلوماتك الشخصية مع الغرباء، واستأذن والديك عند استخدام التطبيقات والمواقع.",
    },
    {
      id: 8,
      title: "غض البصر",
      text: "أمرنا الله تعالى بغض البصر عما حرم، فهو سبب لطهارة القلب وحفظ الأخلاق. احرص على مشاهدة كل ما هو نافع ومباح، وابتعد عن كل ما لا يرضي الله.",
    },
    {
      id: 9,
      title: "حفظ اللسان",
      text: "المسلم يحفظ لسانه من الكذب، والغيبة، والنميمة، والسب، ويحرص على الكلام الطيب. تذكر أن الكلمة قد ترفع صاحبها أو تهوي به.",
    },
    {
      id: 10,
      title: "التوبة والاستغفار",
      text: "كل إنسان يخطئ، وخير الخطائين التوابون. إذا أخطأت فبادر بالتوبة إلى الله، وأكثر من قول: أستغفر الله، واعزم على عدم العودة إلى الذنب.",
    },
  ];

  const selectedGuidance = guidance.find((item) => item.id === Number(id));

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

          <h1 className="text-3xl font-bold">تعاليم مهمة بعد سن العاشرة</h1>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-2xl p-6 mb-10 text-center">
          <p className="text-lg leading-8">
            في هذه المرحلة يبدأ المسلم في تحمل مسؤولية أكبر، لذلك من المهم أن
            يتحلى بالأخلاق الحسنة، ويحافظ على عباداته، ويتعلم السلوك الصحيح في
            حياته اليومية.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {guidance.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition"
            >
              <h2 className="text-2xl font-bold text-center mb-6">
                {item.title}
              </h2>

              <div className="flex justify-center">
                <button
                  onClick={() =>
                    router.push(`/lessons/middle/guidance?id=${item.id}`)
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
        onClick={() => router.push("/lessons/middle/guidance")}
        className="mb-6 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
      >
        ← الرجوع للتعاليم
      </button>

      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-4xl font-bold text-center mb-10">
          {selectedGuidance?.title}
        </h1>

        <div className="bg-green-50 border border-green-200 rounded-2xl p-8">
          <p className="text-2xl leading-loose text-center">
            {selectedGuidance?.text}
          </p>
        </div>
      </div>
    </div>
  );
}
