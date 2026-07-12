"use client";

import Link from "next/link";

const MiddleLessonsGrid = () => {
  const lessons = [
    {
      id: 1,
      title: "القرآن الكريم",
      desc: "اقرأ واستمع إلى القرآن الكريم",
      href: "/lessons/middle/quran",
      icon: "📖",
    },
    {
      id: 2,
      title: "الصلاة",
      desc: "متابعة في تعلم الصلاة الصحيحه",
      href: "/lessons/middle/salah",
      icon: "🕌",
    },
    {
      id: 3,
      title: "الوضوء",
      desc: "متابعة في تعلم كيفية الوضوء الصحيح",
      href: "/lessons/middle/wudu",
      icon: "💧",
    },
    {
      id: 4,
      title: "الأذكار",
      desc: "تعلم المزيد من الأذكار",
      href: "/lessons/middle/azkar",
      icon: "📿",
    },
    {
      id: 5,
      title: "أركان الايمان",
      desc: "تعرف على أركان الإيمان الستة",
      href: "/lessons/middle/imanPillars",
      icon: "⭐",
    },
    {
      id: 7,
      title: "أحاديث نبوية",
      desc: "تعلم أحاديث نبوية مختارة",
      href: "/lessons/middle/hadith",
      icon: "📜",
    },
    {
      id: 8,
      title: "غزوات اسلامية",
      desc: "تعلم المزيد من الغزوات الإسلامية",
      href: "/lessons/middle/ghazawat",
      icon: "⚔️",
    },
    {
      id: 9,
      title: "تعاليم خاصة بمرحلة ما بعد المتوسطة",
      desc: "تعلم تعاليم خاصة بمرحلة ما بعد المتوسطة",
      href: "/lessons/middle/guidance",
      icon: "🎓",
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

export default MiddleLessonsGrid;
