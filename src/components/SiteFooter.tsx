import { Link } from "@tanstack/react-router";
import { ArrowRight, MapPin, Phone, Mail } from "lucide-react";
import site from "@/data/site.json";
import logo from "@/assets/sappers-logo.svg";

export function CTAStrip() {
  return (
    <section className="container-x py-16 md:py-20">
      <div
        className="relative overflow-hidden rounded-3xl px-8 md:px-14 py-14 md:py-20 text-primary-foreground"
        style={{ background: "var(--gradient-emerald)" }}
      >
        <div
          aria-hidden
          className="absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-20"
          style={{ background: "var(--color-gold)" }}
        />
        <div
          aria-hidden
          className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full opacity-10"
          style={{ background: "var(--color-gold)" }}
        />
        <div className="relative grid md:grid-cols-[1.4fr_1fr] gap-8 items-end">
          <div>
            <div className="eyebrow text-gold!"><span className="rule" />{site.cta.label}</div>
            <h2 className="mt-4 text-4xl md:text-5xl text-primary-foreground">{site.cta.heading}</h2>
            <p className="mt-4 text-primary-foreground/80 max-w-xl">{site.cta.sub}</p>
          </div>
          <div className="flex md:justify-end">
            <a href={site.cta.button.href} className="btn-gold">
              {site.cta.button.label} <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="container-x py-16 grid md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Sappers Cooperative" className="h-11 w-11 object-contain" />
            <span className="font-display text-lg font-semibold">Sappers Cooperative</span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground max-w-md leading-relaxed">
            {site.org.fullName}. A member-owned cooperative society for personnel of the Nigerian Army Engineers.
          </p>
          <form className="mt-6 flex max-w-sm rounded-full border border-border bg-background p-1" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 bg-transparent px-4 py-2 text-sm placeholder:text-muted-foreground outline-none"
            />
            <button className="px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-emerald transition-colors">
              Subscribe
            </button>
          </form>
        </div>

        <div className="md:col-span-3">
          <h4 className="eyebrow mb-4">Navigate</h4>
          <ul className="space-y-2 text-sm">
            {site.nav.map((n) => (
              <li key={n.to}><Link to={n.to} className="text-foreground/70 hover:text-primary transition-colors">{n.label}</Link></li>
            ))}
            <li><a href={site.org.memberPortal} className="text-foreground/70 hover:text-primary transition-colors">Member Portal</a></li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <h4 className="eyebrow mb-4">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3 text-foreground/70">
              <MapPin className="h-4 w-4 mt-0.5 text-emerald shrink-0" />
              <span>{site.org.address}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-emerald shrink-0" />
              <a href={`tel:${site.org.phone}`} className="text-foreground/70 hover:text-primary transition-colors">{site.org.phone}</a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-emerald shrink-0" />
              <a href={`mailto:${site.org.email}`} className="text-foreground/70 hover:text-primary transition-colors break-all">{site.org.email}</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-x py-5 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} {site.org.shortName}. All rights reserved.</span>
           <span>Powered by <a href="https://www.debihost.com" className="font-black text-red-500 hover:text-red-600 transition-colors">DebiHost</a></span>
          <span>Cooperative Fintech · Built on trust since {site.org.founded}</span>
        </div>
      </div>
    </footer>
  );
}
