import { BottomBar } from "@/sections/BottomBar";
import { MainContent } from "@/sections/MainContent";

export const App = () => {
  return (
    <body className="text-white text-base not-italic normal-nums font-normal accent-auto bg-zinc-950 box-border caret-transparent block tracking-[normal] leading-[normal] list-outside list-disc overflow-x-hidden overflow-y-auto pointer-events-auto text-start indent-[0px] normal-case visible w-[1920px] border-separate font-alibabasans_regular">
      <BottomBar />
      <MainContent />
    </body>
  );
};
