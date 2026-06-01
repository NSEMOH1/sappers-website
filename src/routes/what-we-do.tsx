import { createFileRoute } from "@tanstack/react-router";
import site from "@/data/site.json";

export const Route = createFileRoute("/what-we-do")({
  head: () => ({
    meta: [
      { title: "What We Do — Sappers Cooperative" },
      { name: "description", content: "Savings, loans, education, welfare, and community programs delivered by Sappers Cooperative for personnel and families." },
      { property: "og:title", content: "What We Do — Sappers Cooperative" },
      { property: "og:description", content: "The full range of cooperative fintech services we offer members." },
      { property: "og:url", content: "/what-we-do" },
    ],
    links: [{ rel: "canonical", href: "/what-we-do" }],
  }),
  component: WhatWeDo,
});

function WhatWeDo() {
  return (
    <>
      <section className="container-x pt-20 pb-16">
        <div className="eyebrow"><span className="rule" />What We Do</div>
        <h1 className="mt-4 text-5xl md:text-7xl max-w-4xl leading-[1]">Support members' welfare — at every stage.</h1>
        <p className="mt-6 max-w-2xl text-muted-foreground text-lg leading-relaxed">Programs and initiatives that improve quality of life, foster unity, and promote cooperative growth.</p>
      </section>

      <section className="container-x pb-24">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border">
          {site.pillars.map((p, i) => (
            <article key={p.title} className="bg-background p-8 lg:p-10 hover:bg-secondary/40 transition-colors">
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-3xl text-gold">0{i + 1}</span>
                <span className="h-px flex-1 bg-border" />
              </div>
              <h3 className="mt-6 font-serif text-3xl">{p.title}</h3>
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="container-x py-24">
          <div className="eyebrow !text-gold"><span className="rule !bg-gold" />What We Care For</div>
          <h2 className="mt-4 text-4xl md:text-5xl max-w-2xl">The values that govern every cooperative decision.</h2>
          <div className="mt-12 grid md:grid-cols-3 gap-px bg-primary-foreground/10">
            {site.values.map((v, i) => (
              <div key={v.title} className="bg-primary p-8">
                <div className="font-serif text-4xl text-gold">0{i + 1}</div>
                <h3 className="mt-4 font-serif text-2xl">{v.title}</h3>
                <p className="mt-3 text-sm text-primary-foreground/70 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
