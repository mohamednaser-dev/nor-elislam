"use client";

import Link from "next/link";

const AdvancedLessonsGrid = () => {
  const lessons = [
    {
      id: 1,
      title: "القرآن الكريم",
      desc: "اقرأ واستمع إلى القرآن الكريم",
      href: "/lessons/adult/quran",
      icon: "📖",
    },
    {
      id: 2,
      title: "الصلاة",
      desc: "تعلم الصلاة بانضبط و اتقان",
      href: "/lessons/adult/salah",
      icon: "🕌",
    },
    {
      id: 3,
      title: "أركان الصلاة",
      desc: "تعلم أركان الصلاة بالتفصيل",
      href: "/lessons/adult/salah-pillars",
      icon: "🧱",
    },
    {
      id: 4,
      title:"أذكار بعد الصلاة",
      desc: "تعلم الأذكار بعد الصلاة",
      href: "/lessons/adult/post-salah-azkar",
      icon: "📿",
    },
    {
      id: 5,
      title: "الوضوء",
      desc: "تعلم الوضوء باتقان",
      href: "/lessons/adult/wudu",
      icon: "💧",
    },
    {
      id: 6,
      title:"أركان الوضوء",
      desc: "تعلم أركان الوضوء بالتفصيل",
      href: "/lessons/adult/wudu-pillars",
      icon: "🪣",
    },
    {
      id: 7,
      title: "الأذكار",
      desc: "تعلم الأذكار الطويله نسبيا",
      href: "/lessons/adult/azkar",
      icon: "📿",
    },
    {
      id: 8,
      title: "أحاديث نبوية",
      desc: "تعلم أحاديث نبوية مختارة ",
      href: "/lessons/adult/hadith",
      icon: "📜",
    },
    {
      id: 9,
      title: "غزوات اسلامية",
      desc: "تعلم أهم الغزوات في الإسلام",
      href: "/lessons/adult/ghazawat",
      icon: "⚔️",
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

export default AdvancedLessonsGrid;
