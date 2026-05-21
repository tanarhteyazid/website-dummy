import { motion, useScroll, useTransform } from "motion/react";
import hero from "@/assets/hero.jpg";
import { RevealText } from "./Reveal";

export function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 120]);
  const scale = useTransform(scrollY, [0, 600], [1, 1.15]);

  return (
    <section id="top" className="relative h-screen w-full overflow-hidden">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img
          src={hero}
          alt="Salle du restaurant Maison"
          width={1920}
          height={1280}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />
      </motion.div>

      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-xs tracking-[0.4em] uppercase text-white/70"
        >
          Depuis 1987 · Paris
        </motion.span>
        <h1 className="mt-6 font-display text-white text-6xl md:text-8xl lg:text-9xl leading-[0.95]">
          <RevealText text="L'art de" delay={0.3} />
          <br />
          <RevealText text="recevoir." delay={0.6} className="italic text-gold" />
        </h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.4 }}
          className="mt-8 max-w-md text-white/75 text-sm md:text-base leading-relaxed"
        >
          Une cuisine sincère, des produits choisis, une salle où le temps ralentit.
        </motion.p>
        <motion.a
          href="#contact"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.7 }}
          className="mt-10 inline-block text-xs tracking-[0.3em] uppercase border border-white/50 text-white px-8 py-4 hover:bg-white hover:text-foreground transition-colors duration-500"
        >
          Réserver une table
        </motion.a>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/60 text-[10px] tracking-[0.3em] uppercase"
      >
        Faites défiler
      </motion.div>
    </section>
  );
}
