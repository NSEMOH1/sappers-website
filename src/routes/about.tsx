import { createFileRoute } from "@tanstack/react-router";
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
      <section className="container-x pt-20 pb-12">
        <div className="eyebrow"><span className="rule" />About Us</div>
        <h1 className="mt-4 text-5xl md:text-7xl max-w-4xl leading-[1]">{site.about.who.heading}.</h1>
        <p className="mt-6 font-serif text-2xl md:text-3xl text-muted-foreground max-w-3xl leading-tight">{site.about.who.vision}</p>
        <p className="mt-6 max-w-3xl text-muted-foreground leading-relaxed">{site.about.who.body}</p>
      </section>

      {/* Mission / Vision */}
      <section className="container-x pb-24 grid md:grid-cols-2 gap-px bg-border border border-border">
        <div className="bg-background p-10">
          <div className="eyebrow">Our Mission</div>
          <p className="mt-4 font-serif text-2xl leading-snug">{site.about.mission}</p>
        </div>
        <div className="bg-primary text-primary-foreground p-10">
          <div className="eyebrow !text-gold">Our Vision</div>
          <p className="mt-4 font-serif text-2xl leading-snug">{site.about.vision}</p>
        </div>
      </section>

      {/* Commander */}
      <section className="bg-secondary/30 border-y border-border">
        <div className="container-x py-20 grid md:grid-cols-[1fr_1.3fr] gap-12 items-center">
          <img src={img(site.leadership.commander.image)} alt={site.leadership.commander.name} className="w-full max-w-md aspect-[4/5] object-cover mx-auto" />
          <div>
            <div className="eyebrow"><span className="rule" />Commander</div>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl">{site.leadership.commander.name}</h2>
            <div className="mt-2 text-muted-foreground">{site.leadership.commander.role}</div>
            <p className="mt-4 text-sm text-muted-foreground">{site.leadership.commander.credentials}</p>
            <p className="mt-6 text-muted-foreground leading-relaxed max-w-xl">As Commander of the Corps of Engineers, leadership sets the standard of discipline, integrity, and service that underpins every transaction across the cooperative.</p>
          </div>
        </div>
      </section>

      {/* Past Presidents */}
      <section className="container-x py-24">
        <div className="eyebrow"><span className="rule" />Past Presidents</div>
        <h2 className="mt-4 text-4xl md:text-5xl">A lineage of stewardship.</h2>
        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {site.pastPresidents.map((p) => (
            <article key={p.name} className="group">
              <div className="overflow-hidden bg-secondary">
                <img src={img(p.image)} alt={p.name} className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="mt-3 border-l-2 border-gold pl-3">
                <div className="font-serif text-lg leading-tight">{p.name}</div>
                <div className="text-xs text-muted-foreground mt-1">{p.tenure}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-secondary/30 border-t border-border">
        <div className="container-x py-24">
          <div className="eyebrow"><span className="rule" />Board & Enrollment</div>
          <h2 className="mt-4 text-4xl md:text-5xl">Moments from the cooperative.</h2>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3">
            {site.boardGallery.map((src, i) => (
              <img key={i} src={img(src)} alt={`Cooperative event ${i + 1}`} className="w-full aspect-square object-cover" />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
