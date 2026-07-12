"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function AzkarPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const id = searchParams.get("id");

  const azkar = [
    {
      id: 1,
      title: "دخول المسجد",
      text: "بسم الله، والصلاة والسلام على رسول الله، اللهم افتح لي أبواب رحمتك. الدخول يكون بالقدم اليمنى اولاً",
    },
    {
      id: 2,
      title: "الخروج من المسجد",
      text: "بسم الله، والصلاة والسلام على رسول الله، اللهم إني أسألك من فضلك. الخروج يكون بالقدم اليسرى اولاً",
    },
    {
      id: 3,
      title: "التسبيح و الحمد",
      text: "سبحان الله و بحمده سبحان الله العظيم. فقد قال عنهما رسول الله ﷺ انهما كلمتان خفيفتان على اللسان ثقيلتان في الميزان حبيبتان للرحمن",
    },
    {
      id: 4,
      title: "تاج الذكر",
      text: "لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير. من قالها في يومه 100 مره كانت له عدل عشر رقاب وكتبت له مئة حسنة ومحيت عنه مئة سيئة وكانت له حرزاً من الشيطان يومه ذلك حتى يمسي",
    },
  ];

  const selectedZekr = azkar.find((zekr) => zekr.id === Number(id));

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

          <h1 className="text-3xl font-bold">الأذكار - مرحلة الكبار</h1>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-2xl p-6 mb-10 text-center">
          <p className="text-lg leading-8">
            الأذكار من أفضل العبادات التي تقرب المسلم إلى الله، وتحفظه في يومه
            وتزيده إيمانًا وطمأنينة.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {azkar.map((zekr) => (
            <div
              key={zekr.id}
              className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition"
            >
              <h2 className="text-2xl font-bold text-center mb-6">
                {zekr.title}
              </h2>

              <div className="flex justify-center">
                <button
                  onClick={() =>
                    router.push(`/lessons/adult/azkar?id=${zekr.id}`)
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
        onClick={() => router.push("/lessons/adult/azkar")}
        className="mb-6 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
      >
        ← الرجوع للأذكار
      </button>

      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-4xl font-bold text-center mb-10">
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
