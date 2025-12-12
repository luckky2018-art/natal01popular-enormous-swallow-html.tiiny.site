import { HeroButton } from "@/sections/HeroSection/components/HeroButton";

export const HeroContent = () => {
  return (
    <div className="absolute box-border caret-transparent text-left translate-y-[-50.0%] w-[750px] z-10 left-[140px] top-[45%]">
      <div className="text-amber-400 text-sm backdrop-blur-[5px] bg-amber-400/20 box-border caret-transparent inline-block tracking-[2px] uppercase border border-amber-400/40 mb-[30px] px-4 py-2 rounded-[30px] border-solid font-alibabasans_bold">
        Temporada de Festas
      </div>
      <h1 className="text-[110px] font-bold box-border caret-transparent leading-[115.5px] mb-[25px] font-notoserifcjksc_bold">
        Mágica do
        <span className="text-amber-400 italic box-border caret-transparent block font-notoserifcjksc_regular">
          Natal
        </span>
      </h1>
      <div className="text-neutral-200 text-[26px] font-light border-b-neutral-200 border-l-amber-400 border-r-neutral-200 border-t-neutral-200 box-border caret-transparent leading-[41.6px] max-w-[600px] mb-[50px] pl-[25px] border-l-[3px]">
        Momentos que aquecem o coração. Descubra a beleza de celebrar com quem
        você ama em uma atmosfera de puro encanto e tradição.
      </div>
      <div className="items-center box-border caret-transparent gap-x-[25px] flex gap-y-[25px]">
        <HeroButton
          href="#"
          text="Comprar Agora"
          variant="relative text-lg bg-[linear-gradient(135deg,rgb(196,30,58)_0%,rgb(138,18,37)_100%)] shadow-[rgba(196,30,58,0.3)_0px_20px_40px_0px] overflow-hidden px-[55px] py-[22px] font-alibabasans_bold hover:shadow-[rgba(196,30,58,0.4)_0px_25px_50px_0px]"
          showIcon={true}
        />
        <HeroButton
          href="#"
          text="Ver Catálogo"
          variant="border px-10 py-5 rounded-[50px] border-solid border-white/30 font-alibabasans_medium hover:bg-white/10 hover:border-white"
        />
      </div>
    </div>
  );
};
