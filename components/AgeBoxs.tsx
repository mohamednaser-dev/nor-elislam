"use client";
import useGoToStage from "@/app/hooks/useGoToStage";
const AgeBox = () => {
  const { goToStage } = useGoToStage();

  const ages = [
    { id: 1, title: "مرحلة الصغار", from: 3, to: 6, type: "kids" },
    { id: 2, title: "مرحلة المتوسطة", from: 6, to: 10, type: "middle" },
    { id: 3, title: "مرحلة الكبار", from: 10, to: 14, type: "advanced" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4">
      {ages.map((age) => (
        <div
          key={age.id}
          onClick={() => goToStage(age.type as "kids" | "middle" | "advanced")}
          className="p-6 bg-white rounded-2xl shadow-md text-center cursor-pointer transition hover:shadow-xl hover:scale-105"
        >
          <h2 className="text-xl font-bold text-gray-800 mb-2">{age.title}</h2>

          <p className="text-gray-700">
            من {age.from} إلى {age.to} سنوات
          </p>
        </div>
      ))}
    </div>
  );
};

export default AgeBox;
