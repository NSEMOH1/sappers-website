import { createFileRoute, Link } from "@tanstack/react-router";
import site from "@/data/site.json";
import { img } from "@/lib/asset";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sappers Cooperative — Collective Effort, Shared Success" },
      { name: "description", content: "A trusted cooperative fintech for Nigerian Army Engineers personnel — savings, loans, welfare, and financial discipline since 2018." },
      { property: "og:title", content: "Sappers Cooperative — Collective Effort, Shared Success" },
      { property: "og:description", content: "Savings, loans, and welfare for HQ NAE personnel." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-secondary/40 to-background">
        <div className="container-x pt-20 pb-24 md:pt-28 md:pb-32 grid md:grid-cols-[1.2fr_1fr] gap-16 items-center">
          <div>
            <div className="eyebrow"><span className="rule" />{site.hero.eyebrow}</div>
            <h1 className="mt-5 text-5xl md:text-7xl leading-[0.98] whitespace-pre-line">{site.hero.headline}</h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed">{site.hero.subhead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={site.hero.primaryCta.href} className="btn-primary">{site.hero.primaryCta.label} →</a>
              <Link to={site.hero.secondaryCta.href} className="btn-outline">{site.hero.secondaryCta.label}</Link>
            </div>
            <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-border pt-8">
              {site.stats.map((s) => (
                <div key={s.label}>
                  <div className="font-serif text-3xl text-primary">{s.value}</div>
                  <div className="text-[11px] uppercase tracking-wider text-muted-foreground mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -top-6 -left-6 w-32 h-32 border-l-2 border-t-2 border-gold" />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-r-2 border-b-2 border-emerald" />
            <img src={img(site.leadership.president.image)} alt={site.leadership.president.name} className="relative w-full aspect-[4/5] object-cover" />
            <div className="absolute bottom-4 left-4 right-4 bg-background/95 backdrop-blur px-5 py-3 border-l-2 border-gold">
              <div className="text-[10px] uppercase tracking-wider text-emerald font-semibold">President</div>
              <div className="font-serif text-lg">{site.leadership.president.name}</div>
            </div>
          </div>
        </div>
      </section>

      {/* IMPACT */}
      <section className="container-x py-24 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <div className="eyebrow"><span className="rule" />Our Impact</div>
          <h2 className="mt-4 text-4xl md:text-5xl">{site.impact.subhead}</h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">{site.impact.body}</p>
          <Link to="/about" className="btn-outline mt-8">Read our story</Link>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <img src={img(site.boardGallery[0])} alt="Cooperative meeting" className="w-full aspect-square object-cover row-span-2" />
          <img src={img(site.boardGallery[1])} alt="Member address" className="w-full aspect-square object-cover" />
          <img src={img(site.leadership.operationsManager.image)} alt="Operations Manager" className="w-full aspect-square object-cover" />
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="bg-secondary/30 border-y border-border">
        <div className="container-x py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="eyebrow"><span className="rule" />What We Do</div>
              <h2 className="mt-4 text-4xl md:text-5xl max-w-2xl">Six pillars of cooperative practice.</h2>
            </div>
            <Link to="/what-we-do" className="btn-outline">All services →</Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
            {site.pillars.map((p, i) => (
              <div key={p.title} className="bg-background p-8 hover:bg-secondary/40 transition-colors">
                <div className="font-serif text-2xl text-emerald">0{i + 1}</div>
                <h3 className="mt-4 font-serif text-2xl">{p.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section className="container-x py-24">
        <div className="eyebrow"><span className="rule" />Command & Leadership</div>
        <h2 className="mt-4 text-4xl md:text-5xl max-w-3xl">Guided by experience, accountable to members.</h2>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {[site.leadership.commander, site.leadership.president, site.leadership.operationsManager].map((p) => (
            <article key={p.name} className="group">
              <div className="overflow-hidden">
                <img src={img(p.image)} alt={p.name} className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="mt-5 border-l-2 border-gold pl-4">
                <div className="text-[10px] uppercase tracking-[0.2em] text-emerald font-semibold">{p.role}</div>
                <div className="font-serif text-2xl mt-1">{p.name}</div>
                {"credentials" in p && p.credentials && <div className="text-xs text-muted-foreground mt-1">{p.credentials}</div>}
                {"tenure" in p && p.tenure && <div className="text-xs text-muted-foreground mt-1">{p.tenure}</div>}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
