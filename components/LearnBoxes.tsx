const LearnBoxes = () => {
  const learnItems = [
    { id: 1, title: "قران كريم" },
    { id: 2, title: "الصلاه" },
    { id: 3, title: "الوضوء" },
    { id: 4, title: "أذكار" },
    { id: 5, title: "أسماء الله الحسنى" },
    { id: 6, title: "احاديث نبوية" },
    { id: 7, title: "اركان الاسلام" },
    { id: 8, title: "اركان الايمان" },
    { id: 9, title: "العشرة المبشرين بالجنة" },
    { id: 10, title: "زوجات النبي صلى الله عليه وسلم" },
    { id: 11, title: "غزوات اسلامية" },
    { id: 12, title: "أركان الصلاة و الوضوء" },
  ];
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4">
      {learnItems.map((item) => (
        <div
          key={item.id}
          className="p-6 bg-white rounded-2xl shadow-md text-center cursor-pointer transition hover:shadow-xl hover:scale-105"
        >
          <h2 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h2>
        </div>
      ))}
    </div>
  );
};

export default LearnBoxes;
