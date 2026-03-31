interface MenuItemProps {
  label: string;
}

export function MenuItem({ label }: MenuItemProps) {
  return (
    <div
      className="content-stretch flex flex-col items-start justify-center relative shrink-0"
      data-name="Menu items"
    >
      <p className="font-['GFS_Neohellenic:Regular',sans-serif] leading-[1.6] not-italic relative shrink-0 text-[#44525f] text-[22px] whitespace-nowrap">
        {label}
      </p>
    </div>
  );
}
