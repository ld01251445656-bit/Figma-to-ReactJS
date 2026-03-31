import { MetaDetails } from "./MetaDetails";

interface EntryTitleProps {
  title: string;
  category: string;
  date: string;
  author: string;
}

export function EntryTitle({ title, category, date, author }: EntryTitleProps) {
  return (
    <div className="relative shrink-0 w-full" data-name="Entry title">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start px-[200px] py-[48px] relative w-full">
          <div
            className="content-stretch flex flex-col gap-[16px] items-center overflow-clip relative shrink-0 w-full"
            data-name="Content"
          >
            <p className="font-['GFS_Neohellenic:Regular',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[#44525f] text-[54px] text-center whitespace-nowrap">
              {title}
            </p>
            <MetaDetails category={category} date={date} author={author} />
          </div>
        </div>
      </div>
    </div>
  );
}
