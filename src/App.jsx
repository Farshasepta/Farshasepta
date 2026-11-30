import { useState } from "react";
import Header from "./components/Header";
import MobileNav from "./components/MobileNav";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { useTheme } from "./hooks/useTheme";
import { useScrollState } from "./hooks/useScrollState";
import { NAV_LINKS } from "./data/site";

const SECTION_IDS = NAV_LINKS.map((link) => link.href.slice(1));

export default function App() {
  const { isDark, toggle } = useTheme();
  const { scrolled, activeId } = useScrollState(SECTION_IDS);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <Header
        scrolled={scrolled}
        activeId={activeId}
        isDark={isDark}
        onToggleTheme={toggle}
        onOpenMenu={() => setMenuOpen(true)}
      />
      <MobileNav open={menuOpen} onClose={() => setMenuOpen(false)} />

      <main>
        <Hero />
        <Stats />
        <Projects />
        <Skills />
        <About />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
