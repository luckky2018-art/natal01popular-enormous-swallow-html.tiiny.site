import { Navbar } from "@/sections/Navbar";
import { HeroSection } from "@/sections/HeroSection";

export const MainContent = () => {
  return (
    <div className="relative bg-black box-border caret-transparent w-[1920px]">
      <Navbar />
      <HeroSection />
    </div>
  );
};
