import { createFileRoute } from "@tanstack/react-router";
import { Banknote, GraduationCap, HeartHandshake, MessagesSquare, School, ShieldCheck } from "lucide-react";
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

const pillarIcons = [Banknote, GraduationCap, HeartHandshake, MessagesSquare, School, ShieldCheck];

function WhatWeDo() {
  return (
    <>
      <section className="container-x pt-16 md:pt-24 pb-12 md:pb-16">
        <div className="eyebrow"><span className="rule" />What We Do</div>
        <h1 className="mt-4 text-5xl md:text-7xl max-w-4xl">Support members' welfare — at every stage.</h1>
        <p className="mt-6 max-w-2xl text-muted-foreground text-lg leading-relaxed">
          Programs and initiatives that improve quality of life, foster unity, and promote cooperative growth.
        </p>
      </section>

      <section className="container-x pb-20 md:pb-28">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {site.pillars.map((p, i) => {
            const Icon = pillarIcons[i] ?? Banknote;
            return (
              <article key={p.title} className="card-soft">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald/10 text-emerald">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="mt-5 text-xs font-display font-semibold text-gold tracking-widest">0{i + 1}</div>
                <h3 className="mt-1 font-display text-xl font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="container-x pb-20">
        <div
          className="rounded-3xl p-10 md:p-14 text-primary-foreground relative overflow-hidden"
          style={{ background: "var(--gradient-emerald)", boxShadow: "var(--shadow-lift)" }}
        >
          <div aria-hidden className="absolute -top-32 -right-32 h-96 w-96 rounded-full opacity-20" style={{ background: "var(--color-gold)" }} />
          <div className="relative">
            <div className="eyebrow !text-gold"><span className="rule" />What We Care For</div>
            <h2 className="mt-4 text-4xl md:text-5xl max-w-2xl text-primary-foreground">The values that govern every cooperative decision.</h2>
            <div className="mt-12 grid md:grid-cols-3 gap-4">
              {site.values.map((v, i) => (
                <div key={v.title} className="rounded-2xl bg-primary-foreground/5 backdrop-blur border border-primary-foreground/10 p-6">
                  <div className="font-display text-3xl text-gold">0{i + 1}</div>
                  <h3 className="mt-3 font-display text-xl font-semibold text-primary-foreground">{v.title}</h3>
                  <p className="mt-2 text-sm text-primary-foreground/75 leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
