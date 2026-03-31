import imgFrame15 from "../assets/River.png";
import imgFrame16 from "../assets/Man.png";
import imgFrame17 from "../assets/Ballon.png";
import { EntryCard } from "../components/EntryCard";
import { SectionHeading } from "../components/SectionHeading";

const cards = [
  {
    imageSrc: imgFrame15,
    title: "Discover hidden gems in southeast asia",
    category: "Travel",
    date: "Jan 28, 2024",
    author: "J. Anderson",
    description:
      "Lorem ipsum dolor sit amet consectetur. Non egestas a quisque odio in. Sed sit lacus in nisi proin eu ut. Quis nunc eget aliquam eros at. Nisl convallis ultricies morbi auctor at etiam.",
  },
  {
    imageSrc: imgFrame16,
    title:
      "Escape to paradise: your ultimate guide to planning a tropical island getaway!",
    category: "Travel",
    date: "Jan 30, 2024",
    author: "J. Anderson",
    description:
      "Plan your perfect tropical escape with tips on choosing the best island destination and activities to enjoy.",
  },
  {
    imageSrc: imgFrame17,
    title: "Top 10 must-visit destinations in europe",
    category: "Travel",
    date: "Jan 12, 2024",
    author: "J. Anderson",
    description:
      "Plan Your Dream European Adventure! Explore the enchanting cities and picturesque landscapes of Europe with our travel guide.",
  },
];

export function MoreFromCategory() {
  return (
    <div
      className="relative shrink-0 w-full"
      data-name="Entry more from the category"
    >
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start pb-[120px] pt-[60px] px-[200px] relative w-full">
          <SectionHeading text="More from the category" />
          <div
            className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full"
            data-name="Entry cards list"
          >
            {cards.map((card) => (
              <EntryCard key={card.title} {...card} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
