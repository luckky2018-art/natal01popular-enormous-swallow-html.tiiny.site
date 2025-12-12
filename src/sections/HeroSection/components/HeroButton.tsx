export type HeroButtonProps = {
  href: string;
  text: string;
  variant: string;
  showIcon?: boolean;
};

export const HeroButton = (props: HeroButtonProps) => {
  return (
    <a
      href={props.href}
      className={`items-center box-border caret-transparent gap-x-2.5 flex tracking-[2px] gap-y-2.5 uppercase rounded-[50px] ${props.variant}`}
    >
      {props.text}{" "}
      {props.showIcon && (
        <i className="box-border caret-transparent block font-remixicon before:accent-auto before:caret-transparent before:text-white before:text-lg before:not-italic before:normal-nums before:font-normal before:tracking-[2px] before:leading-[normal] before:list-outside before:list-disc before:pointer-events-auto before:text-left before:indent-[0px] before:uppercase before:visible before:border-separate before:font-remixicon"></i>
      )}
    </a>
  );
};
