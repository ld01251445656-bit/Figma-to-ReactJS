interface SectionHeadingProps {
  text: string;
}

export function SectionHeading({ text }: SectionHeadingProps) {
  return (
    <div
      className="content-stretch flex flex-col items-start overflow-clip pb-[48px] relative shrink-0 w-full"
      data-name="Section heading"
    >
      <p className="font-['GFS_Neohellenic:Regular',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[#44525f] text-[45px] whitespace-nowrap">
        {text}
      </p>
    </div>
  );
}
