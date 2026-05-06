import Hero from "@/components/sections/Hero";

// Session 2 sections — imported once built
// import About from "@/components/sections/About";
// import Skills from "@/components/sections/Skills";
// import Experience from "@/components/sections/Experience";

// Session 3 sections
// import Projects from "@/components/sections/Projects";
// import Honors from "@/components/sections/Honors";
// import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main>
      <Hero />

      {/* ── placeholder sections (built in Sessions 2 & 3) ── */}
      {(["about", "skills", "experience", "projects", "honors", "contact"] as const).map(
        (id) => (
          <section
            key={id}
            id={id}
            className="min-h-screen flex items-center justify-center border-t border-[var(--color-border)]"
          >
            <p className="font-mono text-[var(--color-text-faint)] text-sm">
              {"// "}
              {id}
              {" — coming in session "}
              {id === "about" || id === "skills" || id === "experience" ? "2" : "3"}
            </p>
          </section>
        )
      )}
    </main>
  );
}
