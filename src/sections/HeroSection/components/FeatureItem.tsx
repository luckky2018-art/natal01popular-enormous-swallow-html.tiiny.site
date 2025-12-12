export type FeatureItemProps = {
  title: string;
  description: string;
};

export const FeatureItem = (props: FeatureItemProps) => {
  return (
    <div className="items-center box-border caret-transparent gap-x-[15px] flex gap-y-[15px] mr-[60px]">
      <div className="text-amber-400 text-xl items-center bg-white/10 box-border caret-transparent flex h-[45px] justify-center w-[45px] rounded-[50%]">
        <i className="box-border caret-transparent block font-remixicon before:accent-auto before:caret-transparent before:text-amber-400 before:text-xl before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-[normal] before:list-outside before:list-disc before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-remixicon"></i>
      </div>
      <div className="box-border caret-transparent flex flex-col">
        <span className="text-sm box-border caret-transparent block tracking-[1px] uppercase font-alibabasans_bold">
          {props.title}
        </span>
        <span className="text-white/60 text-xs box-border caret-transparent block mt-1">
          {props.description}
        </span>
      </div>
    </div>
  );
};
