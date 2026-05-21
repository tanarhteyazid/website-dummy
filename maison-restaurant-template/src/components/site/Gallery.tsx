import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Reveal, RevealText } from "./Reveal";
import d1 from "@/assets/dish-1.jpg";
import d2 from "@/assets/dish-2.jpg";
import d3 from "@/assets/dish-3.jpg";
import d4 from "@/assets/dish-4.jpg";
import d5 from "@/assets/dish-5.jpg";
import d6 from "@/assets/dish-6.jpg";

const images = [
  { src: d1, alt: "Plat signature" },
  { src: d5, alt: "Salle du restaurant", span: "md:col-span-2 md:row-span-2" },
  { src: d3, alt: "Vin du soir" },
  { src: d4, alt: "Saint-Jacques" },
  { src: d6, alt: "Dessert chocolat" },
  { src: d2, alt: "Chef au travail" },
];

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="gallery" className="py-32 md:py-48 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="text-center mb-20">
          <Reveal>
            <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground">Galerie</span>
          </Reveal>
          <h2 className="mt-6 font-display text-5xl md:text-6xl">
            <RevealText text="Instants" />{" "}
            <RevealText text="choisis" delay={0.2} className="italic text-gold" />
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-3 md:gap-4">
          {images.map((img, i) => (
            <motion.button
              key={i}
              onClick={() => setActive(i)}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: (i % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`relative overflow-hidden group ${img.span ?? ""}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-sm flex items-center justify-center p-6 cursor-zoom-out"
          >
            <motion.img
              key={active}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              src={images[active].src}
              alt={images[active].alt}
              className="max-h-[90vh] max-w-[90vw] object-contain"
            />
            <button
              onClick={(e) => {
                e.stopPropagation();
                setActive(null);
              }}
              className="absolute top-6 right-6 text-white/80 hover:text-white text-xs tracking-[0.3em] uppercase"
            >
              Fermer
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
