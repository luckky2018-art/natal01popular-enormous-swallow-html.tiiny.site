export type HeroOverlayProps = {
  variant: string;
};

export const HeroOverlay = (props: HeroOverlayProps) => {
  return (
    <div
      className={`absolute box-border caret-transparent h-full w-full left-0 top-0 ${props.variant}`}
    ></div>
  );
};
