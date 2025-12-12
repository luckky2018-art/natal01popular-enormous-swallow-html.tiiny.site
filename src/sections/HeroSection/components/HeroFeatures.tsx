import { FeatureItem } from "@/sections/HeroSection/components/FeatureItem";

export const HeroFeatures = () => {
  return (
    <div className="absolute box-border caret-transparent flex justify-start w-full z-10 pb-[60px] px-[140px] left-0 bottom-0">
      <FeatureItem
        title="Entrega Expressa"
        description="Garantia para o Natal"
      />
      <FeatureItem
        title="Embalagem Premium"
        description="Toque de sofisticação"
      />
      <FeatureItem title="Suporte 24/7" description="Estamos aqui por você" />
    </div>
  );
};
