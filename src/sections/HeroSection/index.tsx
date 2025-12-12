import { HeroOverlay } from "@/sections/HeroSection/components/HeroOverlay";
import { HeroContent } from "@/sections/HeroSection/components/HeroContent";
import { HeroFeatures } from "@/sections/HeroSection/components/HeroFeatures";
import { SocialLinks } from "@/components/SocialLinks";

export const HeroSection = () => {
  return (
    <section className="relative box-border caret-transparent h-[1000px] w-full overflow-hidden">
      <HeroOverlay variant="bg-[url('https://a.lovart.ai/artifacts/agent/UVWF71ANWTbGUAHD.png')] bg-cover z-[1] bg-center" />
      <HeroOverlay variant="bg-[linear-gradient(90deg,rgba(12,18,26,0.95)_0%,rgba(12,18,26,0.8)_25%,rgba(12,18,26,0.4)_50%,rgba(12,18,26,0)_80%)] z-[2]" />
      <HeroOverlay variant="bg-[radial-gradient(2px_2px_at_10%_20%,rgb(255,255,255)_50%,rgba(0,0,0,0)_100%),radial-gradient(2px_2px_at_90%_80%,rgb(255,255,255)_50%,rgba(0,0,0,0)_100%),radial-gradient(2px_2px_at_40%_40%,rgba(212,175,55,0.8)_50%,rgba(0,0,0,0)_100%),radial-gradient(3px_3px_at_70%_10%,rgba(212,175,55,0.6)_50%,rgba(0,0,0,0)_100%)] bg-size-[auto,auto,auto,auto] opacity-60 pointer-events-none z-[5] bg-[position:0%,0%,0%,0%_0%,0%,0%,0%]" />
      <HeroContent />
      <HeroFeatures />
      <SocialLinks />
    </section>
  );
};
