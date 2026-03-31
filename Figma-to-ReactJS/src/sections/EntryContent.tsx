import imgFrame11 from "../assets/Flow.png";
import imgFrame12 from "../assets/Flower.png";
import imgFrame13 from "../assets/Home.png";
import { EntryImage } from "../components/EntryImage";

const contentBlocks = [
  {
    type: "text",
    paragraphs: [
      "Spring is a wonderful time of year to travel, as the weather begins to warm up and nature bursts into bloom. With the changing of seasons, many destinations around the world come alive with vibrant colors and new life, making it a perfect time to explore and immerse yourself in the beauty of the season.",
      "One of the best places to travel to in the spring is Japan. Known for its stunning cherry blossoms, Japan is a must-visit destination during this time of year. The cherry blossoms, or sakura as they are known in Japanese, typically bloom in late March to early April, creating a magical and fleeting display of pink and white petals across the country. The cherry blossom season is celebrated with hanami, or flower viewing parties, where locals and tourists alike gather under the blossoming trees to admire their beauty and enjoy picnics and festivities.",
    ],
  },
  {
    type: "image",
    src: imgFrame11,
    alt: "Flow image",
    heightClass: "h-[480px]",
    roundedClass: "rounded-[10px]",
  },
  {
    type: "text",
    paragraphs: [
      "Aside from the cherry blossoms, Japan has a lot to offer in the spring. The weather is mild and pleasant, making it a great time to explore the country's historic temples and lush gardens. You can also experience traditional tea ceremonies, visit vibrant markets, and indulge in delicious Japanese cuisine. Don't forget to visit Kyoto, home to some of Japan's most beautiful temples and gardens, and Tokyo, a bustling metropolis with a mix of modern and traditional attractions.",
      "Another fantastic spring destination is the Netherlands. Known for its iconic tulip fields, the Netherlands is a colorful and picturesque country to visit in the spring. The famous Keukenhof Gardens, located just outside of Amsterdam, are a must-see attraction during the spring months. These sprawling gardens boast over seven million tulips, daffodils, and hyacinths in vibrant hues, creating a breathtaking display of color and beauty.",
    ],
  },
  {
    type: "image",
    src: imgFrame12,
    alt: "Flower image",
    heightClass: "h-[480px]",
    roundedClass: "rounded-[10px]",
  },
  {
    type: "text",
    paragraphs: [
      "Aside from the tulip fields, the Netherlands offers charming cities and towns to explore, such as Amsterdam, with its picturesque canals and world-class museums, and Utrecht, with its historic old town and lively cafe culture. You can also rent a bike and cycle through the scenic countryside, visit traditional windmills, and sample delicious Dutch treats like stroopwafels and cheese.",
      "If you're looking for a more exotic spring destination, consider visiting Morocco. While most people associate Morocco with its famous deserts and bustling markets, the country is also a great place to visit in the spring. With temperatures warming up but not yet unbearable, spring is an ideal time to explore Morocco's diverse landscapes and vibrant cities.",
    ],
  },
  {
    type: "image",
    src: imgFrame13,
    alt: "Home image",
    heightClass: "h-[480px]",
    roundedClass: "rounded-[10px]",
  },
  {
    type: "text",
    paragraphs: [
      "One of the highlights of visiting Morocco in the spring is the opportunity to witness the blooming of the country's almond and cherry blossoms. In the Atlas Mountains, the valleys become covered in pink and white blossoms, creating a stunning contrast against the rugged terrain. You can also visit the coastal city of Essaouira, known for its picturesque white-washed buildings and vibrant art scene, or explore the historic medinas of Marrakech and Fez.",
      "No matter where you choose to travel in the spring, be sure to take advantage of the season's mild weather and new life around you. Whether you're admiring cherry blossoms in Japan, strolling through tulip fields in the Netherlands, or exploring Morocco's diverse landscapes, spring is a wonderful time to travel and experience the beauty of the world around you.",
    ],
  },
];

function TextBlock({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="relative shrink-0 w-full" data-name="Entry text">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col font-['GFS_Neohellenic:Regular',sans-serif] gap-[16px] items-center leading-[1.6] not-italic px-[204px] relative text-[#44525f] text-[18px] w-full">
          {paragraphs.map((paragraph, index) => (
            <p className="relative shrink-0 w-full" key={index}>
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

export function EntryContent() {
  return (
    <div className="relative shrink-0 w-full" data-name="Entry content">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[48px] items-start pb-[60px] px-[200px] relative w-full">
          {contentBlocks.map((block, index) =>
            block.type === "text" ? (
              <TextBlock key={index} paragraphs={block.paragraphs!} />
            ) : (
              <EntryImage
                key={index}
                src={block.src!}
                alt={block.alt}
                heightClass={block.heightClass!}
                roundedClass={block.roundedClass!}
              />
            ),
          )}
        </div>
      </div>
    </div>
  );
}
