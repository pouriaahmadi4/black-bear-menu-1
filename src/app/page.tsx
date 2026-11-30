import Hero from "@/components/Hero";
import MenuNav from "@/components/MenuNav";
import MenuSection from "@/components/MenuSection";
import Footer from "@/components/Footer";
import { menu } from "@/data/menu";

export default function Home() {
  return (
    <main>
      <Hero />
      <MenuNav />
      {menu.map((section) => (
        <MenuSection key={section.id} section={section} />
      ))}
      <Footer />
    </main>
  );
}
