import { COVER } from "../config";

interface BookMockupProps {
  /** Tailwind classes setting the --w custom property, e.g. "[--w:220px] md:[--w:300px]" */
  sizeClass?: string;
  float?: boolean;
  priority?: boolean;
  className?: string;
}

/** Pure-CSS 3D book built from the cover image (no extra image assets required). */
export function BookMockup({
  sizeClass = "[--w:240px]",
  float = false,
  priority = false,
  className = "",
}: BookMockupProps) {
  return (
    <div className={`relative ${float ? "animate-float" : ""} ${className}`}>
      <div className={`book-scene ${sizeClass}`}>
        <div className="book">
          <div className="book-back" aria-hidden="true" />
          <div className="book-pages" aria-hidden="true" />
          <div className="book-face shadow-book">
            <img
              src={COVER.src}
              width={COVER.width}
              height={COVER.height}
              alt={COVER.alt}
              loading={priority ? "eager" : "lazy"}
              decoding={priority ? "sync" : "async"}
              {...(priority ? { fetchpriority: "high" } : {})}
            />
          </div>
        </div>
        <div className="book-shadow" aria-hidden="true" />
      </div>
    </div>
  );
}
