import { Logo } from "./Logo";
import { MenuItem } from "./MenuItem";

const leftMenuItems = ["Travel", "Food"];
const rightMenuItems = ["Gadgets", "DIY", "Lifehack"];

export function Navbar() {
  return (
    <div
      className="content-stretch flex items-center justify-between overflow-clip px-[200px] py-[24px] relative shrink-0 w-[1600px]"
      data-name="Navbar"
    >
      <div className="h-[40px] relative shrink-0 w-[1200px]">
        <div
          className="-translate-y-1/2 absolute content-stretch flex gap-[30px] items-start left-0 top-[calc(50%-0.5px)]"
          data-name="Menu left"
        >
          {leftMenuItems.map((item) => (
            <MenuItem key={item} label={item} />
          ))}
        </div>
        <Logo />
        <div
          className="-translate-y-1/2 absolute content-stretch flex gap-[30px] items-start left-[978px] top-[calc(50%-0.5px)]"
          data-name="Menu right"
        >
          {rightMenuItems.map((item) => (
            <MenuItem key={item} label={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
