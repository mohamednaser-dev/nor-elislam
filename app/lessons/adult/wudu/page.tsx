"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

export default function WuduPage() {
  const router = useRouter();

  const steps = [
    {
      id: 1,
      title: "غسل الكفين",
      image: "/images/wudu/1.jfif",
      description: "نغسل الكفين ثلاث مرات و نخلل ما بين الاصابع.",
    },
    {
      id: 2,
      title: "المضمضة",
      image: "/images/wudu/2.jfif",
      description: "نضع الماء في الفم ثم نخرجه.",
    },
    {
      id: 3,
      title: "الاستنشاق",
      image: "/images/wudu/3.jfif",
      description: "ندخل الماء إلى الأنف بلطف ثم نخرجه.",
    },
    {
      id: 4,
      title: "غسل الوجه",
      image: "/images/wudu/4.jfif",
      description: "نغسل الوجه كاملاً ثلاث مرات.",
    },
    {
      id: 5,
      title: "غسل اليدين إلى المرفقين",
      image: "/images/wudu/5.jfif",
      description: "نغسل اليد اليمنى ثم اليسرى  من بدايه الاصابع الي المرافق.",
    },
    {
      id: 6,
      title: "مسح الرأس ",
      image: "/images/wudu/6.jfif",
      description: "نمسح الرأس من مقدمة الرأس إلى مؤخرة الرأس.",
    },
    {
      id: 7,
      title: "غسل الأذنين",
      image: "/images/wudu/7.jfif",
      description: "نغسل الأذنين من الداخل والخارج.",
    },
    {
      id: 8,
      title: "غسل القدمين",
      image: "/images/wudu/8.jfif",
      description: "نغسل القدم اليمنى ثم اليسرى إلى الكعبين.",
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

        <h1 className="text-3xl font-bold">تعلم الوضوء - مرحلة الكبار</h1>
      </div>

      {/* Intro */}
      <div className="bg-green-50 border border-green-200 rounded-2xl p-6 mb-8 text-center">
        <p className="text-lg leading-8">
          الوضوء يجعل المسلم طاهراً ومستعداً للصلاة.
          <br />
          لكن قبل الوضوء هناك آداب نتعلمها عند دخول الحمام والخروج منه.
        </p>
      </div>

      {/* Bathroom Etiquette */}
      <div className="bg-white rounded-2xl shadow-md p-6 mb-10">
        <h2 className="text-2xl font-bold mb-6 text-center">
          🚪 آداب دخول الحمام
        </h2>

        <div className="space-y-6">
          <div className="bg-green-50 p-4 rounded-xl border border-green-200">
            <h3 className="font-bold mb-2">دعاء الدخول</h3>

            <p className="text-lg leading-8">
              اللهم إني أعوذ بك من الخبث والخبائث
            </p>
          </div>

          <div className="bg-green-50 p-4 rounded-xl border border-green-200">
            <h3 className="font-bold mb-2">داخل الحمام</h3>

            <ul className="list-disc pr-6 leading-8">
              <li>ندخل بالقدم اليسرى.</li>
              <li>نحافظ على النظافة.</li>
              <li>لا نذكر اسم الله داخل الحمام.</li>
            </ul>
          </div>

          <div className="bg-green-50 p-4 rounded-xl border border-green-200">
            <h3 className="font-bold mb-2">دعاء الخروج</h3>

            <p className="text-lg leading-8">
              غفرانك
              <br />
              غفرانك
              <br />
              غفرانك
            </p>
          </div>
        </div>
      </div>

      {/* النيه و دعاء الوضوء */}

      <div className="bg-white rounded-2xl shadow-md p-6 mb-10">
        <h2 className="text-2xl font-bold text-center mb-6">قبل الوضوء</h2>

        <div className="space-y-4">
          <div>
            <h3 className="font-bold text-lg mb-2">النية</h3>

            <p>ننوي في قلوبنا الطهارة والاستعداد للصلاة.</p>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-2">بداية الوضوء</h3>

            <p className="text-lg font-bold text-green-700">بسم الله</p>
          </div>
        </div>
      </div>

      {/* Wudu Steps */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {steps.map((step) => (
          <div
            key={step.id}
            className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300"
          >
            <div className="relative h-64 w-full bg-gray-50">
              <Image
                src={step.image}
                alt={step.title}
                fill
                className="object-contain p-2"
              />
            </div>

            <div className="p-5">
              <h2 className="text-xl font-bold mb-3 text-center">
                {step.id}. {step.title}
              </h2>

              <p className="text-gray-700 leading-7 mb-4">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
      {/* دعاء ما بعد الوضوء */}
      <div className="bg-green-50 border border-green-200 rounded-2xl p-6 mt-10">
        <h2 className="text-2xl font-bold mb-4 text-center">
          الدعاء بعد الوضوء
        </h2>

        <p className="text-lg leading-8 text-center">
          أشهد أن لا إله إلا الله وحده لا شريك له، وأشهد أن محمداً عبده ورسوله.
        </p>
      </div>
    </div>
  );
}
