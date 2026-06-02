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
            <div className="eyebrow !text-gold mt-5"><span className="rule" />Our Vision</div>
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
              className="w-full max-w-md aspect-[4/5] object-cover mx-auto rounded-3xl border border-border"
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
                <img src={img(p.image)} alt={p.name} className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-105" />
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
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3">
            {site.boardGallery.map((src, i) => (
              <img key={i} src={img(src)} alt={`Cooperative event ${i + 1}`} className="w-full aspect-square object-cover rounded-2xl border border-border" />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
