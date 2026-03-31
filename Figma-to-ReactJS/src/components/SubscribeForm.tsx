export function SubscribeForm() {
  return (
    <div
      className="bg-[#f8f8f5] content-stretch flex flex-col gap-[16px] items-start overflow-clip p-[24px] relative rounded-[10px] shrink-0"
      data-name="Subscribe form"
    >
      <p className="font-['GFS_Neohellenic:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[#44525f] text-[22px] whitespace-nowrap">
        Subscribe to our newsletter
      </p>
      <div className="bg-[#f8f8f5] relative shrink-0 w-full" data-name="Input">
        <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center px-[16px] py-[8px] relative w-full">
            <p className="font-['GFS_Neohellenic:Regular',sans-serif] leading-[1.6] not-italic relative shrink-0 text-[#69757f] text-[15px] whitespace-nowrap">
              Your e-mail
            </p>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="absolute border border-[#69757f] border-solid inset-0 pointer-events-none"
        />
      </div>
      <div
        className="bg-[#f8f8f5] relative shrink-0 w-full"
        data-name="Buttons"
      >
        <div className="content-stretch flex items-center justify-center overflow-clip py-[8px] relative rounded-[inherit] w-full">
          <p className="font-['GFS_Neohellenic:Regular',sans-serif] leading-[1.6] not-italic relative shrink-0 text-[#44525f] text-[18px] whitespace-nowrap">
            Subscribe
          </p>
        </div>
        <div
          aria-hidden="true"
          className="absolute border border-[#44525f] border-solid inset-0 pointer-events-none"
        />
      </div>
      <p className="font-['GFS_Neohellenic:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#44525f] text-[15px] w-[320px]">
        <span className="leading-[1.6]">
          Subscribing to our newsletter you cagree to the terms of the
        </span>
        <span className="leading-[1.6] text-[#558c8c]">Privacy Policy</span>
      </p>
    </div>
  );
}
