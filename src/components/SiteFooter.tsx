import { Link } from "@tanstack/react-router";
import site from "@/data/site.json";

export function CTAStrip() {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="container-x py-16 md:py-20 grid md:grid-cols-[1.4fr_1fr] gap-10 items-end">
        <div>
          <div className="eyebrow !text-gold"><span className="rule !bg-gold" />{site.cta.label}</div>
          <h2 className="mt-4 text-4xl md:text-5xl leading-[1.05]">{site.cta.heading}</h2>
          <p className="mt-4 text-primary-foreground/70 max-w-xl">{site.cta.sub}</p>
        </div>
        <div className="flex md:justify-end">
          <a href={site.cta.button.href} className="btn-gold">{site.cta.button.label} →</a>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-foreground text-background/80">
      <div className="container-x py-16 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center bg-gold text-primary font-serif text-lg">S</span>
            <span className="font-serif text-xl text-background">Sappers Cooperative</span>
          </div>
          <p className="mt-4 text-sm max-w-md">{site.org.fullName}. A member-owned cooperative society for personnel of the Nigerian Army Engineers.</p>
          <form className="mt-6 flex max-w-sm border border-background/20" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Stay up to date" className="flex-1 bg-transparent px-4 py-3 text-sm placeholder:text-background/40 outline-none" />
            <button className="px-4 bg-gold text-primary text-sm font-medium">Subscribe</button>
          </form>
        </div>
        <div>
          <h4 className="eyebrow !text-gold mb-4">Navigate</h4>
          <ul className="space-y-2 text-sm">
            {site.nav.map((n) => (
              <li key={n.to}><Link to={n.to} className="hover:text-background">{n.label}</Link></li>
            ))}
            <li><a href={site.org.memberPortal} className="hover:text-background">Member Portal</a></li>
          </ul>
        </div>
        <div>
          <h4 className="eyebrow !text-gold mb-4">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li>{site.org.address}</li>
            <li><a href={`tel:${site.org.phone}`} className="hover:text-background">{site.org.phone}</a></li>
            <li><a href={`mailto:${site.org.email}`} className="hover:text-background break-all">{site.org.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-background/10">
        <div className="container-x py-5 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-background/50">
          <span>© {new Date().getFullYear()} {site.org.shortName}. All rights reserved.</span>
          <span>Cooperative Fintech · Built on trust since {site.org.founded}</span>
        </div>
      </div>
    </footer>
  );
}
