import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Menu } from "@/components/site/Menu";
import { Gallery } from "@/components/site/Gallery";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Maison — Restaurant gastronomique à Paris" },
      {
        name: "description",
        content:
          "Maison · cuisine d'auteur, produits de saison, hospitalité discrète. Réservez votre table à Paris.",
      },
      { property: "og:title", content: "Maison — Restaurant gastronomique" },
      { property: "og:description", content: "Cuisine d'auteur, produits de saison, hospitalité discrète." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="bg-background text-foreground">
      <Header />
      <Hero />
      <About />
      <Menu />
      <Gallery />
      <Contact />
      <Footer />
    </main>
  );
}
