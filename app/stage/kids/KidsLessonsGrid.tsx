"use client";

import Link from "next/link";

const KidsLessonsGrid = () => {
  const lessons = [
    {
      id: 1,
      title: "القرآن الكريم",
      desc: "اقرأ واستمع إلى القرآن الكريم",
      href: "/lessons/kids/quran",
      icon: "📖",
    },
    {
      id: 2,
      title: "الصلاة",
      desc: "تعلم الصلاة خطوة بخطوة",
      href: "/lessons/kids/salah",
      icon: "🕌",
    },
    {
      id: 3,
      title: "الوضوء",
      desc: "تعلم كيفية الوضوء الصحيح",
      href: "/lessons/kids/wudu",
      icon: "💧",
    },
    {
      id: 4,
      title: "الأذكار",
      desc: "تعلم بعض الأذكار القصيرة والمهمة",
      href: "/lessons/kids/azkar",
      icon: "📿",
    },
    {
      id: 5,
      title: "أركان الإسلام",
      desc: "تعرف على أركان الإسلام الخمسة",
      href: "/lessons/kids/islampillars",
      icon: "⭐",
    },
    {
      id: 6,
      title: "اسم النبي بالكامل",
      desc: "تعلم اسم النبي محمد ﷺ بالكامل",
      href: "/lessons/kids/prophetname",
      icon: "ﷺ",
    },
    {
      id: 7,
      title: "أسماء الله الحسنى",
      desc: "تعلم أسماء الله الحسنى",
      href: "/lessons/kids/names",
      icon: "🌟",
    },
    {
      id: 8,
      title: "أسماء زوجات النبي ﷺ",
      desc: "تعلم أسماء زوجات النبي ﷺ",
      href: "/lessons/kids/wives",
    },
    {
      id: 9,
      title: "العشرة المبشرين بالجنة",
      desc: "تعلم أسماء العشرة المشرين بالجنه",
      href: "/lessons/kids/tenPromised",
      icon: "👑",
    },
  ];

  return (
    <section className="px-4 md:px-10 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {lessons.map((lesson) => (
          <Link
            key={lesson.id}
            href={lesson.href}
            className="bg-white rounded-2xl shadow-md p-6 text-center cursor-pointer transition hover:shadow-xl hover:scale-105"
          >
            <div className="text-4xl mb-3">{lesson.icon}</div>

            <h3 className="text-xl font-bold text-gray-800 mb-2">
              {lesson.title}
            </h3>

            <p className="text-gray-600 text-sm">{lesson.desc}</p>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default KidsLessonsGrid;
