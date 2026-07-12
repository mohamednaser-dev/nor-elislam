import Link from "next/link";
import { FaMoon } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="w-full h-16 bg-[#2E8B57] text-white flex items-center justify-between px-4">
      <div className="flex items-center gap-1">
        <div className="text-white text-lg font-bold">نور الإسلام </div>
        <FaMoon className="text-yellow-500 text-xl " />
      </div>
      <ul className="flex space-x-4">
        <a href="#choose" className="text-white  cursor-pointer">اختر مرحلتك</a>
        <a href="#learning" className="text-white  cursor-pointer">ماذا ستتعلم؟</a>
        <a href="#contact" className="text-white  cursor-pointer">اتصل بنا</a>
      </ul>
    </nav>
  );
};

export default Navbar;
