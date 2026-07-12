"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

export default function SalahPage() {
  const router = useRouter();

  const steps = [
    {
      id: 1,
      title: "تكبيرة الإحرام",
      image: "/images/salah/1.png",
      description: "نرفع أيدينا ونقول الله أكبر.",
      zikr: "الله أكبر",
    },
    {
      id: 2,
      title: "قراءة الفاتحة",
      image: "/images/salah/2.png",
      description: "نقف بخشوع ونقرأ سورة الفاتحة.",
      zikr: "سورة الفاتحة",
    },
    {
      id: 3,
      title: "الركوع",
      image: "/images/salah/3.png",
      description: "ننحني ونضع أيدينا على الركبتين.",
      zikr: "سبحان ربي العظيم ×3",
    },
    {
      id: 4,
      title: "الرفع من الركوع",
      image: "/images/salah/2.png",
      description: "نرفع ظهورنا ونقف مستقيمين.",
      zikr: "سمع الله لمن حمده - ربنا ولك الحمد",
    },
    {
      id: 5,
      title: "السجدة الأولى",
      image: "/images/salah/4.png",
      description: "نسجد لله ونضع الجبهة على الأرض.",
      zikr: "سبحان ربي الأعلى ×3",
    },
    {
      id: 6,
      title: "الجلوس بين السجدتين",
      image: "/images/salah/5.png",
      description: "نجلس جلسة قصيرة بين السجدتين.",
      zikr: "رب اغفر لي",
    },
    {
      id: 7,
      title: "السجدة الثانية",
      image: "/images/salah/4.png",
      description: "نسجد مرة أخرى لله سبحانه وتعالى.",
      zikr: "سبحان ربي الأعلى ×3",
    },
    {
      id: 8,
      title: "التشهد",
      image: "/images/salah/5.png",
      description: "بعد الانتهاء من السجدة الثانية نجلس للتشهد.",
      zikr: "التشهد الأول :التحيات لله والصلوات والطيبات، السلام عليك أيها النبي ورحمة الله وبركاته، السلام علينا وعلى عباد الله الصالحين، أشهد أن لا إله إلا الله، وأشهد أن محمداً عبده ورسوله , التشهد الثاني :التحيات لله والصلوات والطيبات، السلام عليك أيها النبي ورحمة الله وبركاته، السلام علينا وعلى عباد الله الصالحين، أشهد أن لا إله إلا الله، وأشهد أن محمداً عبده ورسوله، اللهم صل على محمد وعلى آل محمد كما صليت على إبراهيم وعلى آل إبراهيم إنك حميد مجيد، اللهم بارك على محمد وعلى آل محمد كما باركت على إبراهيم وعلى آل إبراهيم إنك حميد مجيد",
    },
    {
      id: 9,
      title: "السلام",
      image: "/images/salah/6.png",
      description: "نلتفت يميناً ثم يساراً لإنهاء الصلاة.",
      zikr: "السلام عليكم ورحمة الله - السلام عليكم ورحمة الله",
    },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <button
          onClick={() => router.push("/stage/advanced")}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
        >
          ← الرجوع للدروس
        </button>

        <h1 className="text-3xl font-bold">تعلم الصلاة - مرحلة الكبار</h1>
      </div>

      {/* Intro */}
      <div className="bg-green-50 border border-green-200 rounded-2xl p-6 mb-10 text-center">
        <p className="text-lg leading-8">
          تعلمنا أن الصلاه اول ما يحسب عليه المسلم يوم القيامة .في هذه المرحلة
          ننبه الأبناء لقول رسول الله صلى الله عليه و سلم مٌروا أولادكم بالصلاة
          و هم ابناء سبع سنين و اضربوهم عليها و هم ابناء عشر سنين و فرقوا بينهم
          في المضاجع .
          <br />
          هيا نتعلم ركعة واحدة خطوة بخطوة.
        </p>
      </div>

      {/* Steps Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {steps.map((step) => (
          <div
            key={step.id}
            className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300"
          >
            {/* Image */}
            <div className="relative h-64 w-full bg-gray-50">
              <Image
                src={step.image}
                alt={step.title}
                fill
                className="object-contain p-2"
              />
            </div>

            {/* Content */}
            <div className="p-5">
              <h2 className="text-xl font-bold mb-3 text-center">
                {step.id}. {step.title}
              </h2>

              <p className="text-gray-700 leading-7 mb-4">{step.description}</p>

              <div className="bg-green-50 border border-green-200 rounded-xl p-3">
                <h3 className="font-bold mb-2 text-green-700">ماذا نقول؟</h3>

                <p className="leading-8 text-gray-800">{step.zikr}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-green-50 border border-green-200 rounded-2xl p-6 mb-10 text-center mt-10">
        <p className="text-lg leading-8">
          يتعلم الطفل في هذه المرحلة سنن الصلاه و لكل صلاة سنة عن رسول الله صلى
          الله عليه و سلم.
          <br />
          سنة الفجر :ركعتان قبل الفريضة
          <br />
          سنة الظهر :أربع ركعات قبل الفريضة مقسمة ركعتان وركعتان و ركعتين بعد
          الفريضة
          <br />
          سنة العصر : لا سنة قبلها و لا بعدها
          <br />
          سنة المغرب : ركعتان بعد الفريضة
          <br />
          سنة العشاء : ركعتان بعد الفريضة
        </p>
      </div>
    </div>
  );
}
