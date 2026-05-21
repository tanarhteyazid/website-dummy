import { Reveal, RevealText } from "./Reveal";

const dishes = [
  { name: "Velouté de potimarron", desc: "Châtaignes rôties, huile de noisette", price: "18" },
  { name: "Saint-Jacques nacrées", desc: "Beurre noisette, agrumes confits", price: "32" },
  { name: "Pigeon des Costières", desc: "Betterave, jus court au cassis", price: "44" },
  { name: "Turbot de petit bateau", desc: "Poireaux brûlés, sauce champagne", price: "48" },
  { name: "Soufflé Grand Marnier", desc: "Glace vanille de Tahiti", price: "16" },
  { name: "Chocolat noir 72%", desc: "Praliné maison, feuille d'or", price: "18" },
];

export function Menu() {
  return (
    <section id="menu" className="py-32 md:py-48 bg-secondary/40">
      <div className="mx-auto max-w-5xl px-6 lg:px-12">
        <div className="text-center mb-20">
          <Reveal>
            <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground">La carte</span>
          </Reveal>
          <h2 className="mt-6 font-display text-5xl md:text-6xl">
            <RevealText text="Au gré des" />{" "}
            <RevealText text="saisons" delay={0.2} className="italic text-gold" />
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-x-16 gap-y-2">
          {dishes.map((d, i) => (
            <Reveal key={d.name} delay={(i % 2) * 0.1}>
              <div className="group flex items-baseline gap-4 py-6 border-b border-border">
                <div className="flex-1">
                  <h3 className="font-display text-2xl group-hover:text-gold transition-colors duration-500">
                    {d.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{d.desc}</p>
                </div>
                <span className="font-display text-xl text-foreground/80">{d.price}€</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
