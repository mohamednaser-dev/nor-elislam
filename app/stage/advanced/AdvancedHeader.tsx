import Link from "next/link";

const AdvancedHeader = () => {
  return (
    <header className="bg-white shadow-sm py-6 px-4 md:px-10 flex items-center justify-between">
      
      {/* Title Section */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
          مرحلة المتقدم
        </h1>

        <p className="text-gray-500 mt-1 text-sm md:text-base">
            استمر في رحلتك وتعمق أكثر في فهم الدين
        </p>
      </div>

      {/* Back Button */}
      <Link
        href="/"
        className="bg-green-500 text-white px-4 py-2 rounded-xl hover:bg-green-600 transition"
      >
        رجوع
      </Link>

    </header>
  );
};

export default AdvancedHeader;