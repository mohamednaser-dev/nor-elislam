import MiddleHeader from "./MiddleHeader";
import MiddleIntro from "./MiddleIntro";
import MiddleLessonsGrid from "./MiddleLessonsGrid";

const page = () => {
  return(
    <div className="min-h-screen bg-gray-50">
      <MiddleHeader />
      <MiddleIntro />
      <MiddleLessonsGrid/>
    </div>
  );
};

export default page;
