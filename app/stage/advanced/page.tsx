import AdvancedHeader from "./AdvancedHeader";
import AdvancedIntro from "./AdvancedIntro";
import AdvancedLessonGrid from "./AdvancedLessonGrid";

const page = () => {
  return (
    <div className="min-h-screen bg-gray-50" >
      <AdvancedHeader />
      <AdvancedIntro />
      <AdvancedLessonGrid />
    </div>
  );
};

export default page;
