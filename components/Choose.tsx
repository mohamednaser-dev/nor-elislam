import { FaGraduationCap } from "react-icons/fa6";
import AgeBoxes from "./AgeBoxs";

const Choose = () => {
  return (
    <div className="bg-[#6BBC94]">
      <div className="flex items-center justify-center gap-2 mt-8">
        <FaGraduationCap size={40} className="text-white" />

        <h1 className="text-white text-3xl font-bold">اختر مرحلتك</h1>
      </div>

      <p className="text-white text-xl text-center p-4">
        محتوي مخصص لكل مراحل الطفوله
      </p>
      <AgeBoxes />
    </div>
  );
};

export default Choose;
