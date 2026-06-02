import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, TrendingUp, Users, Sparkles } from "lucide-react";
import site from "@/data/site.json";
import { img } from "@/lib/asset";
import { MobileAppSection } from "@/components/MobileAppSection";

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

const trustIcons = [ShieldCheck, TrendingUp, Users, Sparkles];

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-160 -z-10"
          style={{ background: "var(--gradient-soft)" }}
        />
        <div
          aria-hidden
          className="absolute -top-32 -right-32 h-96 w-96 rounded-full opacity-20 -z-10 blur-3xl"
          style={{ background: "var(--color-emerald)" }}
        />
        <div
          aria-hidden
          className="absolute top-40 -left-20 h-80 w-80 rounded-full opacity-10 -z-10 blur-3xl"
          style={{ background: "var(--color-gold)" }}
        />

        <div className="container-x pt-16 md:pt-24 pb-16 md:pb-24 grid lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-16 items-center">
          <div>
            <div className="chip">
              <span className="h-2 w-2 rounded-full bg-emerald" />
              {site.hero.eyebrow}
            </div>
            <h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl whitespace-pre-line text-foreground">
              {site.hero.headline}
            </h1>
            <p className="mt-6 text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed">
              {site.hero.subhead}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={site.hero.primaryCta.href} className="btn-primary">
                {site.hero.primaryCta.label} <ArrowRight className="h-4 w-4" />
              </a>
              <Link to={site.hero.secondaryCta.href} className="btn-outline">
                {site.hero.secondaryCta.label}
              </Link>
            </div>

            {/* Stats bar */}
            <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {site.stats.map((s, i) => {
                const Icon = trustIcons[i];
                return (
                  <div key={s.label} className="rounded-2xl border border-border/70 bg-background/80 backdrop-blur p-4">
                    <Icon className="h-4 w-4 text-emerald" />
                    <div className="font-display text-2xl mt-2 text-foreground">{s.value}</div>
                    <div className="text-[11px] uppercase tracking-wider text-muted-foreground mt-1">{s.label}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Hero card */}
          <div className="relative">
            <div
              aria-hidden
              className="absolute -inset-4 rounded-[2rem] opacity-30 blur-2xl -z-10"
              style={{ background: "var(--gradient-emerald)" }}
            />
            <div className="relative rounded-3xl overflow-hidden border border-border bg-card" style={{ boxShadow: "var(--shadow-lift)" }}>
              <img
                src={img(site.leadership.president.image)}
                alt={site.leadership.president.name}
                className="w-full aspect-4/5 object-cover"
              />
              <div className="absolute top-4 left-4 chip bg-background/90">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                President
              </div>
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-background/95 backdrop-blur px-5 py-4 border border-border">
                <div className="text-[10px] uppercase tracking-wider text-emerald font-semibold">Currently Serving</div>
                <div className="font-display text-lg font-semibold mt-0.5">{site.leadership.president.name}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* IMPACT */}
      <section className="container-x py-20 md:py-28 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div>
          <div className="eyebrow"><span className="rule" />Our Impact</div>
          <h2 className="mt-4 text-4xl md:text-5xl">{site.impact.subhead}</h2>
          <p className="mt-6 text-muted-foreground leading-relaxed max-w-lg">{site.impact.body}</p>
          <Link to="/about" className="btn-outline mt-8">Read our story <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="grid grid-cols-2 grid-rows-3 gap-3 aspect-square">
          <img src={img(site.boardGallery[0])} alt="Cooperative meeting" className="col-span-1 row-span-3 w-full h-full object-cover rounded-lg" />
          <img src={img(site.boardGallery[1])} alt="Member address" className="col-span-1 row-span-3 w-full h-full object-cover rounded-lg" />
          {/* <img src={img(site.leadership.operationsManager.image)} alt="Operations Manager" className="col-span-2 row-span-3 w-full h-full object-cover rounded-2xl" /> */}
          {/* <img src={img(site.boardGallery[2])} alt="Event" className="col-span-3 row-span-2 w-full h-full object-cover rounded-2xl" />
          <img src={img(site.boardGallery[3])} alt="Event" className="col-span-3 row-span-2 w-full h-full object-cover rounded-2xl" /> */}
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="bg-secondary/50 border-y border-border">
        <div className="container-x py-20 md:py-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="eyebrow"><span className="rule" />What We Do</div>
              <h2 className="mt-4 text-4xl md:text-5xl max-w-2xl">Six pillars of cooperative practice.</h2>
            </div>
            <Link to="/what-we-do" className="btn-outline">All services <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {site.pillars.map((p, i) => (
              <div key={p.title} className="card-soft group">
                <div className="flex items-center justify-between">
                  <span
                    className="grid h-11 w-11 place-items-center rounded-xl bg-emerald/10 text-emerald font-display text-lg font-semibold"
                  >
                    0{i + 1}
                  </span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-emerald group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section className="container-x py-20 md:py-28">
        <div className="eyebrow"><span className="rule" />Command & Leadership</div>
        <h2 className="mt-4 text-4xl md:text-5xl max-w-3xl">Guided by experience, accountable to members.</h2>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[site.leadership.commander, site.leadership.president, site.leadership.operationsManager].map((p) => (
            <article key={p.name} className="group rounded-3xl overflow-hidden bg-card border border-border" style={{ boxShadow: "var(--shadow-soft)" }}>
              <div className="overflow-hidden">
                <img src={img(p.image)} alt={p.name} className="w-full aspect-4/5 object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <div className="text-[10px] uppercase tracking-[0.2em] text-emerald font-semibold">{p.role}</div>
                <div className="font-display text-xl font-semibold mt-1.5">{p.name}</div>
                {"credentials" in p && p.credentials && <div className="text-xs text-muted-foreground mt-2 leading-relaxed">{p.credentials}</div>}
                {"tenure" in p && p.tenure && <div className="text-xs text-muted-foreground mt-2">{p.tenure}</div>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <MobileAppSection />
    </>
  );
}
