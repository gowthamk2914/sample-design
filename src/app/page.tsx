import Hero from "@/src/components/Hero";
import Services from "@/src/components/Services";
import TechnologySlider from "@/src/components/TechnologySlider";
import About from "@/src/components/About";
import SuccessAchievement from "@/src/components/SuccessAchievement";
import Clients from "@/src/components/Clients";
import Portfolio from "@/src/components/Portfolio";
import Blogs from "@/src/components/Blogs";
import GetInTouch from "@/src/components/GetInTouch";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <TechnologySlider />
      <About />
      <SuccessAchievement />
      <Clients />
      <Portfolio />
      <Blogs />
      <GetInTouch />
    </>
  );
}