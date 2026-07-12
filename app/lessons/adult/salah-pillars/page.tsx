"use client";

import { useRouter } from "next/navigation";

export default function SalahStepsPage() {
  const router = useRouter();

  const steps = [
    {
      id: 1,
      step: "القيام مع القدره",
      desc: "أن تصلي واقفا إذا كنت قادر على ذلك وإن لم تستطع فأجلس.",
    },
    {
      id: 2,
      step: "تكبيره الأحرام",
      desc: "أن تقول الله أكبر عند بدء الصلاة.",
    },
    {
      id: 3,
      step: "قراءة الفاتحه",
      desc: "أن تقرأ سورة الفاتحة في كل ركعة.",
    },
    {
      id: 4,
      step: "الركوع",
      desc: "أن تنحني وتضع يديك على ركبتيك .",
    },
    {
      id: 5,
      step: "الأعتدال بعد الركوع",
      desc: "أن تبقى قيماً حتى تطمئن إلى أنك قمت بالركوع بشكل صحيح.",
    },
    {
      id: 6,
      step: "السجود",
      desc: "أن تضع جبهتك على الأرض و يكون السجود علي سبعة أعضاء : الجبهة و الأنف و الكفين و الركبتين و أطراف القدمين.",
    },
    {
      id: 7,
      step: "الرفع من السجود",
      desc: "أن ترفع رأسك من السجود.",
    },
    {
      id: 8,
      step: "الجلسة بين السجدتين",
      desc: "أن تجلس بين السجدتين.",
    },
    {
      id: 9,
      step: "الطمأنينة في جميع الفعال",
      desc: "أن تبقى مطمأناً في جميع أركان الصلاة.",
    },
    {
      id: 10,
      step: "الترتيب بين الأركان",
      desc: "أن ترتب أركان الصلاة بشكل صحيح.",
    },
    {
      id: 11,
      step: "التشهد الأخير",
      desc: "أن تجلس  بعد إتامام الركعة الأخيرة وتقرأ التشهد الأخير.",
    },
    {
      id: 12,
      step: "الجلوس للتشهد الأخير",
      desc: "أن تؤدي التشهد جالساً بعد الركعة الأخيرة.",
    },
    {
      id: 13,
      step: "الصلاة على النبي في التشهد الأخير",
      desc: "أن تصلي على النبي محمد ﷺ في التشهد الأخير.",
    },
    {
      id: 14,
      step: "التسليمتان",
      desc: "أن تسلم الصلاة بنهايتها لليمين واليسار.",
    },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <button
          onClick={() => router.push("/stage/advanced")}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
        >
          ← الرجوع للدروس
        </button>

        <h1 className="text-3xl font-bold">أركان الصلاة</h1>
      </div>
      <div className="bg-green-50 border border-green-200 rounded-2xl p-6 mb-8 text-center">
        <p className="text-lg leading-8">
          أركان الصلاة هي بعض الحركات و الأقوال التي لا تصح الصلاة بدونها و
          تتكون من 14 ركن
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {steps.map((step) => (
          <div
            key={step.id}
            className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition"
          >
            <h2 className="text-2xl font-bold text-center mb-4">{step.step}</h2>

            <p className="text-gray-700 text-center leading-8">{step.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
