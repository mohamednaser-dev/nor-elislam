import KidsHeader from "./KidsHeader";
import KidsIntro from "./KidsIntro";
import KidsLessonsGrid from "./KidsLessonsGrid";


const KidsPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* Header Section */}
      <KidsHeader />

      {/* Intro Section */}
      <KidsIntro />

      {/* Lessons Grid Section */}
      <KidsLessonsGrid />

    </div>
  );
};

export default KidsPage;