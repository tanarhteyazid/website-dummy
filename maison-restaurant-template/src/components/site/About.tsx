import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Reveal, RevealText } from "./Reveal";
import dish from "@/assets/dish-2.jpg";

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.15, 0.95]);

  return (
    <section id="about" className="py-32 md:py-48 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-12 grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
        <div ref={ref} className="overflow-hidden">
          <motion.img
            style={{ scale }}
            src={dish}
            alt="Chef au travail"
            width={1024}
            height={1280}
            loading="lazy"
            className="w-full h-[60vh] object-cover"
          />
        </div>
        <div>
          <Reveal>
            <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground">La maison</span>
          </Reveal>
          <h2 className="mt-6 font-display text-5xl md:text-6xl leading-tight">
            <RevealText text="Trente ans de" />
            <br />
            <RevealText text="passion sincère." delay={0.2} className="italic" />
          </h2>
          <Reveal delay={0.3}>
            <p className="mt-8 text-foreground/75 leading-relaxed">
              Maison est née d'un geste simple : cuisiner ce que l'on aime, pour ceux que l'on aime. Trois générations plus tard, l'esprit demeure — produits du marché, gestes précis, hospitalité discrète.
            </p>
          </Reveal>
          <Reveal delay={0.4}>
            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-8">
              <Stat n="38" label="Ans d'histoire" />
              <Stat n="1*" label="Guide Michelin" />
              <Stat n="40" label="Couverts" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <div className="font-display text-4xl text-gold">{n}</div>
      <div className="mt-2 text-xs tracking-wider uppercase text-muted-foreground">{label}</div>
    </div>
  );
}
