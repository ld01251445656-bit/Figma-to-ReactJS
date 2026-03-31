export function ReadMoreLink() {
  return (
    <div
      className="content-stretch flex flex-col gap-[2px] items-start justify-center relative shrink-0"
      data-name="Links"
    >
      <p className="font-['GFS_Neohellenic:Regular',sans-serif] leading-[1.6] not-italic relative shrink-0 text-[#44525f] text-[18px] whitespace-nowrap">
        Read more
      </p>
      <div className="absolute inset-[91.67%_74.19%_8.33%_0]">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 19.3548 1"
          >
            <line
              id="Line 1"
              stroke="var(--stroke-0, #44525F)"
              x2="19.3548"
              y1="0.5"
              y2="0.5"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
