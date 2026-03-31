import { EntryImage } from "./EntryImage";
import { MetaDetails } from "./MetaDetails";
import { ReadMoreLink } from "./ReadMoreLink";

interface EntryCardProps {
  imageSrc: string;
  title: string;
  category: string;
  date: string;
  author: string;
  description: string;
}

export function EntryCard({
  imageSrc,
  title,
  category,
  date,
  author,
  description,
}: EntryCardProps) {
  return (
    <div
      className="content-stretch flex flex-col gap-[24px] items-start overflow-clip relative shrink-0 w-[384px]"
      data-name="Entry card"
    >
      <EntryImage
        src={imageSrc}
        alt={title}
        heightClass="h-[280px]"
        roundedClass="rounded-[10px]"
      />
      <div
        className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full"
        data-name="Entry text"
      >
        <p className="font-['GFS_Neohellenic:Bold',sans-serif] leading-[1.2] min-w-full not-italic relative shrink-0 text-[#44525f] text-[31px] w-[min-content]">
          {title}
        </p>
        <MetaDetails category={category} date={date} author={author} />
        <p className="font-['GFS_Neohellenic:Regular',sans-serif] leading-[1.6] min-w-full not-italic relative shrink-0 text-[#44525f] text-[18px] w-[min-content]">
          {description}
        </p>
        <div className="content-stretch flex flex-col items-center pt-[16px] relative shrink-0">
          <ReadMoreLink />
        </div>
      </div>
    </div>
  );
}
