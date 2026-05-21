import { Reveal, RevealText } from "./Reveal";

export function Contact() {
  return (
    <section id="contact" className="py-32 md:py-48 bg-foreground text-background">
      <div className="mx-auto max-w-5xl px-6 lg:px-12 text-center">
        <Reveal>
          <span className="text-xs tracking-[0.4em] uppercase text-background/60">Réservation</span>
        </Reveal>
        <h2 className="mt-6 font-display text-5xl md:text-7xl">
          <RevealText text="Une table" />
          <br />
          <RevealText text="vous attend." delay={0.2} className="italic text-gold" />
        </h2>
        <Reveal delay={0.3}>
          <p className="mt-8 max-w-md mx-auto text-background/70 leading-relaxed">
            Réservez par téléphone ou par courriel. Nous vous répondrons dans la journée.
          </p>
        </Reveal>
        <Reveal delay={0.4}>
          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+33123456789"
              className="text-sm tracking-[0.3em] uppercase border border-background/40 px-8 py-4 hover:bg-background hover:text-foreground transition-colors duration-500"
            >
              +33 1 23 45 67 89
            </a>
            <a
              href="mailto:bonjour@maison.fr"
              className="text-sm tracking-[0.3em] uppercase border border-background/40 px-8 py-4 hover:bg-background hover:text-foreground transition-colors duration-500"
            >
              bonjour@maison.fr
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
