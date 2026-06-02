import { createFileRoute } from "@tanstack/react-router";
import { Target, Eye, X, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import site from "@/data/site.json";
import { img } from "@/lib/asset";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Sappers Cooperative" },
      { name: "description", content: "Our story, mission, vision, and the leadership that has shaped Sappers Cooperative since 2018." },
      { property: "og:title", content: "About — Sappers Cooperative" },
      { property: "og:description", content: "Mission, vision, and leadership of HQ NAE Sappers Cooperative." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

function About() {
  return (
    <>
      <section className="container-x pt-16 md:pt-24 pb-12">
        <div className="eyebrow"><span className="rule" />About Us</div>
        <h1 className="mt-4 text-5xl md:text-7xl max-w-4xl">{site.about.who.heading}.</h1>
        <p className="mt-6 font-display text-2xl md:text-3xl text-foreground/80 max-w-3xl">{site.about.who.vision}</p>
        <p className="mt-6 max-w-3xl text-muted-foreground leading-relaxed">{site.about.who.body}</p>
      </section>

      {/* Mission / Vision */}
      <section className="container-x pb-20 md:pb-28 grid md:grid-cols-2 gap-5">
        <div className="rounded-3xl bg-card border border-border p-10" style={{ boxShadow: "var(--shadow-soft)" }}>
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald/10 text-emerald">
            <Target className="h-5 w-5" />
          </div>
          <div className="eyebrow mt-5">Our Mission</div>
          <p className="mt-3 font-display text-2xl leading-snug">{site.about.mission}</p>
        </div>
        <div
          className="rounded-3xl p-10 text-primary-foreground relative overflow-hidden"
          style={{ background: "var(--gradient-emerald)", boxShadow: "var(--shadow-lift)" }}
        >
          <div aria-hidden className="absolute -top-20 -right-20 h-64 w-64 rounded-full opacity-20" style={{ background: "var(--color-gold)" }} />
          <div className="relative">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gold/20 text-gold">
              <Eye className="h-5 w-5" />
            </div>
            <div className="eyebrow text-gold! mt-5"><span className="rule" />Our Vision</div>
            <p className="mt-3 font-display text-2xl leading-snug text-primary-foreground">{site.about.vision}</p>
          </div>
        </div>
      </section>

      {/* Commander */}
      <section className="bg-secondary/50 border-y border-border">
        <div className="container-x py-20 md:py-24 grid lg:grid-cols-[1fr_1.3fr] gap-10 lg:gap-14 items-center">
          <div className="relative">
            <img
              src={img(site.leadership.commander.image)}
              alt={site.leadership.commander.name}
              className="w-full max-w-md aspect-4/5 object-cover mx-auto rounded-3xl border border-border"
              style={{ boxShadow: "var(--shadow-lift)" }}
            />
          </div>
          <div>
            <div className="eyebrow"><span className="rule" />Commander</div>
            <h2 className="mt-4 font-display text-4xl md:text-5xl">{site.leadership.commander.name}</h2>
            <div className="mt-2 text-emerald font-medium">{site.leadership.commander.role}</div>
            <p className="mt-3 text-sm text-muted-foreground">{site.leadership.commander.credentials}</p>
            <p className="mt-6 text-muted-foreground leading-relaxed max-w-xl">
              As Commander of the Corps of Engineers, leadership sets the standard of discipline, integrity, and service
              that underpins every transaction across the cooperative.
            </p>
          </div>
        </div>
      </section>

      {/* Past Presidents */}
      <section className="container-x py-20 md:py-28">
        <div className="eyebrow"><span className="rule" />Past Presidents</div>
        <h2 className="mt-4 text-4xl md:text-5xl">A lineage of stewardship.</h2>
        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {site.pastPresidents.map((p) => (
            <article key={p.name} className="group">
              <div className="overflow-hidden rounded-2xl bg-secondary border border-border">
                <img src={img(p.image)} alt={p.name} className="w-full aspect-4/5 object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="mt-3">
                <div className="font-display text-base font-semibold leading-tight">{p.name}</div>
                <div className="text-xs text-emerald mt-1">{p.tenure}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-secondary/40 border-t border-border">
        <div className="container-x py-20 md:py-28">
          <div className="eyebrow"><span className="rule" />Board & Enrollment</div>
          <h2 className="mt-4 text-4xl md:text-5xl">Moments from the cooperative.</h2>

          <ZoomGrid
            items={site.boardGallery.map((src, i) => ({ src, alt: `Cooperative event ${i + 1}`, caption: "Board & Enrollment" }))}
            className="mt-12 md:grid-cols-2!"
          />

          <div className="mt-20 md:mt-28">
            <div className="eyebrow"><span className="rule" />{site.firstAGM.label}</div>
            <h3 className="mt-4 font-display text-3xl md:text-4xl">{site.firstAGM.heading}</h3>
            <p className="mt-4 max-w-3xl text-muted-foreground leading-relaxed">{site.firstAGM.description}</p>
            <ZoomGrid
              items={site.firstAGM.images.map((src, i) => ({
                src,
                alt: `${site.firstAGM.heading} — photo ${i + 1}`,
                caption: "First AGM — First Annual General Meeting",
              }))}
              className="mt-10"
            />
          </div>
        </div>
      </section>
    </>
  );
}

type ZoomItem = { src: string; alt: string; caption?: string };

function ZoomGrid({ items, className = "" }: { items: ZoomItem[]; className?: string }) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const close = useCallback(() => setOpenIdx(null), []);
  const prev = useCallback(
    () => setOpenIdx((i) => (i === null ? i : (i - 1 + items.length) % items.length)),
    [items.length],
  );
  const next = useCallback(
    () => setOpenIdx((i) => (i === null ? i : (i + 1) % items.length)),
    [items.length],
  );

  useEffect(() => {
    if (openIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [openIdx, close, prev, next]);

  const active = openIdx !== null ? items[openIdx] : null;

  return (
    <>
      <div className={`grid grid-cols-2 md:grid-cols-4 gap-3 ${className}`}>
        {items.map((it, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setOpenIdx(i)}
            className="group relative overflow-hidden rounded-2xl border border-border bg-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald"
            aria-label={`Open image: ${it.alt}`}
          >
            <img
              src={img(it.src)}
              alt={it.alt}
              loading="lazy"
              className="w-full aspect-square object-cover transition-transform duration-500 ease-out group-hover:scale-110"
            />
            <span className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-60 flex items-center justify-center p-4 md:p-8 bg-black/85 backdrop-blur-sm animate-in fade-in-0 duration-200"
          onClick={close}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={close}
            className="absolute top-4 right-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 transition"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); prev(); }}
                className="absolute left-3 md:left-6 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 transition"
                aria-label="Previous"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); next(); }}
                className="absolute right-3 md:right-6 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 transition"
                aria-label="Next"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
          <figure
            key={openIdx}
            className="relative max-w-6xl w-full animate-in fade-in-0 zoom-in-95 duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={img(active.src)}
              alt={active.alt}
              className="w-full max-h-[82vh] object-contain rounded-xl shadow-2xl"
            />
            {active.caption && (
              <figcaption className="mt-4 text-center text-sm text-white/80">
                {active.caption}
              </figcaption>
            )}
          </figure>
        </div>
      )}
    </>
  );
}
