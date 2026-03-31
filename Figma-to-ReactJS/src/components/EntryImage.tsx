interface EntryImageProps {
  src: string;
  alt?: string;
  heightClass: string;
  roundedClass: string;
  dataName?: string;
}

export function EntryImage({
  src,
  alt = "",
  heightClass,
  roundedClass,
  dataName = "Entry img",
}: EntryImageProps) {
  return (
    <div
      className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full"
      data-name={dataName}
    >
      <div
        className={`${heightClass} relative ${roundedClass} shrink-0 w-full`}
      >
        <img
          alt={alt}
          className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
          src={src}
        />
      </div>
    </div>
  );
}
