import svgPaths from "../imports/svg-bdl1l3bp8t";

interface LogoProps {
  fillColor?: string;
  className?: string;
}

export function Logo({
  fillColor = "#44525F",
  className = "absolute block size-full",
}: LogoProps) {
  return (
    <div className="h-[40px] relative shrink-0 w-[234px]" data-name="Logo">
      <svg
        className={className}
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 234 40"
      >
        <g id="Logo">
          <g id="Vector">
            <path d={svgPaths.p160d880} fill={fillColor} />
            <path d={svgPaths.p22a15380} fill={fillColor} />
            <path d={svgPaths.p2b39c80} fill={fillColor} />
            <path d={svgPaths.p22cf400} fill={fillColor} />
            <path d={svgPaths.p16a31b80} fill={fillColor} />
            <path d={svgPaths.p2b31f900} fill={fillColor} />
            <path d={svgPaths.p11c60500} fill={fillColor} />
            <path d={svgPaths.p164c6200} fill={fillColor} />
            <path d={svgPaths.p16a04f00} fill={fillColor} />
            <path d={svgPaths.p1a91c000} fill={fillColor} />
            <path d={svgPaths.p2826b200} fill={fillColor} />
            <path d={svgPaths.p2d85bf00} fill={fillColor} />
            <path d={svgPaths.p3128280} fill={fillColor} />
            <path d={svgPaths.p3f391a00} fill={fillColor} />
            <path d={svgPaths.pe2d4f30} fill={fillColor} />
          </g>
        </g>
      </svg>
    </div>
  );
}
