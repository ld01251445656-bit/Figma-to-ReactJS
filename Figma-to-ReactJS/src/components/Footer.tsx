import { Logo } from "./Logo";
import { SubscribeForm } from "./SubscribeForm";

export function Footer() {
  return (
    <div className="bg-[#558c8c] relative shrink-0 w-full" data-name="Footer">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-between px-[200px] py-[60px] relative w-full">
          <div className="content-stretch flex flex-col gap-[16px] h-[72px] items-start relative shrink-0">
            <Logo fillColor="#F8F8F5" />
            <p className="font-['GFS_Neohellenic:Regular',sans-serif] leading-[1.6] not-italic relative shrink-0 text-[#f8f8f5] text-[15px] whitespace-nowrap">
              © 2024, All rights reserved
            </p>
          </div>
          <SubscribeForm />
        </div>
      </div>
    </div>
  );
}
