import { FaMoon } from "react-icons/fa6";

const Hero = () => {
  return (
    <div className="bg-[#6BBC94]">
      <div className="flex items-center justify-center gap-1">
        <h1 className="text-white text-6xl font-bold">نور الإسلام</h1>

        <FaMoon className="text-yellow-500" size={50} />
      </div>
      <p className="text-white text-3xl text-center p-4 m-4">
        تعلم بطريقة ممتعة وسهلة
      </p>
      <p className="text-white text-xl text-center p-4">
        تعلم دينك بكل فرحة و بهجة{" "}
      </p>
    </div>
  );
};

export default Hero;
