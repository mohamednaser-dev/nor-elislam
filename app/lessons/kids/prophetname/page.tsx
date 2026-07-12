"use client";

import { useRouter } from "next/navigation";
export default function ProphetNamePage() {
  const router = useRouter();
  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <button
          onClick={() => router.push("/stage/kids")}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
        >
          ← الرجوع للدروس
        </button>
        <h1 className="text-3xl font-bold">
          اسم النبي محمد صلى الله عليه وسلم
        </h1>
      </div>
      {/* Intro */}
      <div className="bg-green-50 border border-green-200 rounded-2xl p-6 mb-10">
        <p className="text-3xl leading-9 text-center">
          نبينا الكريم هو محمد ﷺ، وهو خاتم الأنبياء والمرسلين.
        </p>
      </div>
      {/* Card */}
      <div className="bg-green-50 border border-green-200 rounded-2xl p-6 mb-10">
        <p className="text-2xl leading-9 text-center">
          اسمه محمد بن عبد الله بن عبد المطلب بن هاشم بن عبد مناف بن قصي بن كلاب
          بن مرة بن كعب بن لؤي بن غالب بن فهر بن مالك بن النضر بن كنانة بن خزيمة
          بن مدركة بن إلياس بن مضر بن نزار بن معد بن عدنان.
        </p>
      </div>
      <div className="">
        <p className="text-2xl leading-9 text-center">
          و يرجع نسبه الشريف الى نبي الله اسماعيل بن ابراهيم عليهما السلام.
        </p>
      </div>
    </div>
  );
}
