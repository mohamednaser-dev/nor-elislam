import Choose from "@/components/Choose";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import WhatLearning from "@/components/WhatLearning";

const page = () => {
  return (
    <div className="bg-[#6BBC94]">
      <Navbar />

      <Hero />
      <section id="choose">
        <Choose />
      </section>
      <section id="learning">
        <WhatLearning />
      </section>
      <section id="contact">
        <Contact />
        <Footer />
      </section>
    </div>
  );
};

export default page;
