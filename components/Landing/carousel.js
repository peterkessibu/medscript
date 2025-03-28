import Image from "next/image";
import { useEffect, useRef } from "react";

const Carousel = ({ images }) => {
  const scrollRef = useRef(null);

  useEffect(() => {
    const scrollWidth = scrollRef.current.scrollWidth;
    const animationDuration = scrollWidth / 50; // Slightly slower for better visibility

    scrollRef.current.style.setProperty("--scroll-width", `${scrollWidth}px`);
    scrollRef.current.style.setProperty(
      "--animation-duration",
      `${animationDuration}s`,
    );
  }, [images]);

  return (
    <div className="mt-8 w-full overflow-hidden py-8">
      <div
        ref={scrollRef}
        className="animate-scroll flex items-center justify-start gap-12"
      >
        {/* Only use the original images array, with proper spacing */}
        {images.map((src, index) => (
          <div key={index} className="flex-shrink-0 px-4">
            <Image
              src={src}
              alt={`Healthcare Partner ${index + 1}`}
              width={100}
              height={80}
              className="object-contain grayscale transition-all hover:grayscale-0"
            />
          </div>
        ))}

        {/* Add only the first few images again for continuous effect */}
        {images.slice(0, 5).map((src, index) => (
          <div key={`repeat-${index}`} className="flex-shrink-0 px-4">
            <Image
              src={src}
              alt={`Healthcare Partner ${index + 1}`}
              width={100}
              height={80}
              className="object-contain grayscale transition-all hover:grayscale-0"
            />
          </div>
        ))}
      </div>

      <style jsx>{`
        .animate-scroll {
          animation: scroll var(--animation-duration) linear infinite;
          transform: translateX(0);
        }
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-1 * var(--scroll-width) * 0.75));
          }
        }
      `}</style>
    </div>
  );
};

export default Carousel;
