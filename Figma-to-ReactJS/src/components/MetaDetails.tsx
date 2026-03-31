import type { CSSProperties } from "react";
import imgFrame5 from "../assets/Human.png";
import svgPaths from "../imports/svg-bdl1l3bp8t";

interface MetaDetailsProps {
  category: string;
  date: string;
  author: string;
}

function CalendarIcon() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 16 16"
      >
        <g clipPath="url(#clip0_1_157)" id="Icons">
          <path
            d={svgPaths.p2a3b2980}
            id="Vector"
            stroke="var(--stroke-0, #69757F)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
          />
        </g>
        <defs>
          <clipPath id="clip0_1_157">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function AuthorBadge({ author }: { author: string }) {
  return (
    <div
      className="content-stretch flex gap-[8px] items-center relative shrink-0"
      data-name="Author"
    >
      <div className="relative rounded-[16px] shrink-0 size-[32px]">
        <img
          alt=""
          className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[16px] size-full"
          src={imgFrame5}
        />
      </div>
      <p className="font-['GFS_Neohellenic:Italic',sans-serif] italic leading-[1.6] relative shrink-0 text-[#44525f] text-[15px] whitespace-nowrap">
        {author}
      </p>
    </div>
  );
}

function Divider() {
  return (
    <div
      className="flex h-[20px] items-center justify-center relative shrink-0 w-0"
      style={
        {
          "--transform-inner-width": "1185",
          "--transform-inner-height": "21",
        } as CSSProperties
      }
    >
      <div className="flex-none rotate-90">
        <div className="h-0 relative w-[20px]">
          <div className="absolute inset-[-1px_0_0_0]">
            <svg
              className="block size-full"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 20 1"
            >
              <line
                id="Line 2"
                stroke="var(--stroke-0, #69757F)"
                x2="20"
                y1="0.5"
                y2="0.5"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MetaDetails({ category, date, author }: MetaDetailsProps) {
  return (
    <div
      className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full"
      data-name="Meta"
    >
      <p className="font-['GFS_Neohellenic:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[#ce796b] text-[16px] tracking-[1.5px] uppercase whitespace-nowrap">
        {category}
      </p>
      <div
        className="content-stretch flex gap-[16px] items-center relative shrink-0"
        data-name="Meta details"
      >
        <div
          className="content-stretch flex gap-[8px] items-center relative shrink-0"
          data-name="Date"
        >
          <CalendarIcon />
          <p className="font-['GFS_Neohellenic:Regular',sans-serif] leading-[1.6] not-italic relative shrink-0 text-[#44525f] text-[15px] whitespace-nowrap">
            {date}
          </p>
        </div>
        <Divider />
        <AuthorBadge author={author} />
      </div>
    </div>
  );
}
