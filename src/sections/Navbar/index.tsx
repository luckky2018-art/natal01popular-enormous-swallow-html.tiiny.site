import { NavbarLogo } from "@/sections/Navbar/components/NavbarLogo";
import { NavbarLinks } from "@/sections/Navbar/components/NavbarLinks";
import { NavbarIcons } from "@/sections/Navbar/components/NavbarIcons";

export const Navbar = () => {
  return (
    <nav className="absolute items-center bg-[linear-gradient(rgba(0,0,0,0.6)_0%,rgba(0,0,0,0)_100%)] box-border caret-transparent flex h-[100px] justify-between w-full z-[100] px-[100px] left-0 top-0">
      <NavbarLogo />
      <NavbarLinks />
      <NavbarIcons />
    </nav>
  );
};
