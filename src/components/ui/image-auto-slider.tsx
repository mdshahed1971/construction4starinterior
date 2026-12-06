import { motion, useReducedMotion } from "framer-motion";

import heroInterior from "@/assets/hero-interior.jpg.asset.json";
import interiorOne from "@/assets/interior-01.jpg.asset.json";
import interiorTwo from "@/assets/interior-02.jpg.asset.json";
import interiorThree from "@/assets/interior-03.jpg.asset.json";
import interiorFour from "@/assets/interior-04.jpg.asset.json";
import interiorFive from "@/assets/interior-05.jpg.asset.json";

const interiors = [
  {
    src: interiorOne.url,
    alt: "Open-plan living room with warm timber accents and a pale stone wall",
    label: "Open-plan living",
  },
  {
    src: interiorTwo.url,
    alt: "Dining room, staircase, and kitchen in a calm contemporary home",
    label: "Material & light",
  },
  {
    src: interiorThree.url,
    alt: "Soft neutral lounge with layered natural textures",
    label: "Quiet living",
  },
  {
    src: interiorFour.url,
    alt: "Bright living room with a timber stair and floor-to-ceiling windows",
    label: "Everyday spaces",
  },
  {
    src: interiorFive.url,
    alt: "Warm modern living room framed by garden-facing windows",
    label: "Natural warmth",
  },
  {
    src: heroInterior.url,
    alt: "Sunlit living room with considered furniture and soft neutral finishes",
    label: "Thoughtful details",
  },
];

export function ImageAutoSlider() {
  const reduceMotion = useReducedMotion();
  const repeatedInteriors = [...interiors, ...interiors];

  return (
    <div className="image-slider-viewport" role="region" aria-label="Interior design inspiration">
      <motion.div
        className="image-slider-track"
        animate={reduceMotion ? { x: 0 } : { x: ["0%", "-50%"] }}
        transition={{ duration: reduceMotion ? 0 : 48, ease: "linear", repeat: Infinity }}
      >
        {repeatedInteriors.map((interior, index) => {
          const isDuplicate = index >= interiors.length;
          const position = (index % interiors.length) + 1;

          return (
            <figure
              className="image-slider-item"
              key={`${interior.label}-${index}`}
              aria-hidden={isDuplicate}
            >
              <img
                src={interior.src}
                alt={isDuplicate ? "" : interior.alt}
                loading="lazy"
                draggable={false}
              />
              <figcaption className="image-slider-caption">
                <span>{interior.label}</span>
                <span>{String(position).padStart(2, "0")}</span>
              </figcaption>
            </figure>
          );
        })}
      </motion.div>
    </div>
  );
}