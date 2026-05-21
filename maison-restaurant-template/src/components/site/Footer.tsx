export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-12 py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="font-display text-3xl">Maison<span className="text-gold">.</span></div>
          <p className="mt-4 text-sm text-muted-foreground max-w-sm leading-relaxed">
            Cuisine d'auteur, produits de saison, service attentif. Une adresse intime au cœur du quartier.
          </p>
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-widest text-foreground/60">Horaires</h4>
          <ul className="mt-4 space-y-2 text-sm text-foreground/80">
            <li>Mar — Sam · 19h–23h</li>
            <li>Dim · 12h–15h</li>
            <li>Fermé Lun</li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-widest text-foreground/60">Adresse</h4>
          <ul className="mt-4 space-y-2 text-sm text-foreground/80">
            <li>14 rue des Vignes</li>
            <li>75016 Paris</li>
            <li>+33 1 23 45 67 89</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 py-6 flex flex-col md:flex-row justify-between gap-3 text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} Maison. Tous droits réservés.</span>
          <span>Template conçu avec soin · Crédits photo : Maison</span>
        </div>
      </div>
    </footer>
  );
}
