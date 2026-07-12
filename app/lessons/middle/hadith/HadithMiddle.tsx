"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function HadithPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const id = searchParams.get("id");

  const hadiths = [
    {
      id: 1,
      title: "إنما الأعمال بالنيات",
      text: "قال رسول الله ﷺ: «إنما الأعمال بالنيات، وإنما لكل امرئ ما نوى، فمن كانت هجرته إلى الله ورسوله فهجرته إلى الله ورسوله، ومن كانت هجرته لدنيا يصيبها أو امرأة ينكحها فهجرته إلى ما هاجر إليه».",
      narrator: "عمر بن الخطاب رضي الله عنه",
      source: "متفق عليه: صحيح البخاري (1)، وصحيح مسلم (1907).",
    },
    {
      id: 2,
      title: "من كان يؤمن بالله واليوم الآخر فليقل خيرًا أو ليصمت",
      text: "قال رسول الله ﷺ: «من كان يؤمن بالله واليوم الآخر فليقل خيرًا أو ليصمت».",
      narrator: "أبو هريرة رضي الله عنه",
      source: "متفق عليه: صحيح البخاري (6018)، وصحيح مسلم (47).",
    },
    {
      id: 3,
      title: "المسلم من سلم المسلمون من لسانه ويده",
      text: "قال رسول الله ﷺ: «المسلم من سلم المسلمون من لسانه ويده، والمهاجر من هجر ما نهى الله عنه».",
      narrator: "عبد الله بن عمرو رضي الله عنهما",
      source: "متفق عليه: صحيح البخاري (10)، وصحيح مسلم (40).",
    },
    {
      id: 4,
      title: "تبسمك في وجه أخيك صدقة",
      text: "قال رسول الله ﷺ: «تبسمك في وجه أخيك لك صدقة».",
      narrator: "أبو ذر الغفاري رضي الله عنه",
      source: "رواه الترمذي (1956)، وقال: حديث حسن.",
    },
    {
      id: 5,
      title: "الكلمة الطيبة صدقة",
      text: "قال رسول الله ﷺ: «كل سلامى من الناس عليه صدقة كل يوم تطلع فيه الشمس، تعدل بين الاثنين صدقة، وتعين الرجل في دابته فتحمله عليها أو ترفع له عليها متاعه صدقة، والكلمة الطيبة صدقة، وبكل خطوة تمشيها إلى الصلاة صدقة، وتميط الأذى عن الطريق صدقة».",
      narrator: "أبو هريرة رضي الله عنه",
      source: "متفق عليه: صحيح البخاري (2989)، وصحيح مسلم (1009).",
    },
    {
      id: 6,
      title: "أحب الأعمال إلى الله أدومها وإن قل",
      text: "قال رسول الله ﷺ: «أحب الأعمال إلى الله أدومها وإن قل».",
      narrator: "عائشة رضي الله عنها",
      source: "متفق عليه: صحيح البخاري (6464)، وصحيح مسلم (783).",
    },
    {
      id: 7,
      title: "يا غلام سم الله وكل بيمينك وكل مما يليك",
      text: "قال رسول الله ﷺ: «يا غلام، سمِّ الله، وكل بيمينك، وكل مما يليك».",
      narrator: "عمر بن أبي سلمة رضي الله عنه",
      source: "متفق عليه: صحيح البخاري (5376)، وصحيح مسلم (2022).",
    },
    {
      id: 8,
      title: "الراحمون يرحمهم الرحمن",
      text: "قال رسول الله ﷺ: «الراحمون يرحمهم الرحمن، ارحموا من في الأرض يرحمكم من في السماء».",
      narrator: "عبد الله بن عمرو بن العاص رضي الله عنهما",
      source: "رواه الترمذي (1924)، وقال: حديث حسن صحيح.",
    },
  ];

  const selectedHadith = hadiths.find((hadith) => hadith.id === Number(id));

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
                    router.push(`/lessons/middle/hadith?id=${hadith.id}`)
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
        onClick={() => router.push("/lessons/middle/hadith")}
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
