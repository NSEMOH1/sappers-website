import { Link } from "@tanstack/react-router";
import { useState } from "react";
import site from "@/data/site.json";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <span className="grid h-9 w-9 place-items-center bg-primary text-primary-foreground font-serif text-lg">S</span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-wide">Sappers Cooperative</span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">HQ NAE · Est. 2018</span>
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm">
          {site.nav.map((n) => (
            <Link key={n.to} to={n.to} className="text-foreground/70 hover:text-foreground transition-colors" activeProps={{ className: "text-foreground font-medium" }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-3">
          <a href={site.org.memberPortal} className="text-sm text-foreground/70 hover:text-foreground">Sign in</a>
          <a href={site.org.memberPortal} className="btn-primary">Open Account</a>
        </div>
        <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">
          <span className="block w-6 h-px bg-foreground mb-1.5" />
          <span className="block w-6 h-px bg-foreground mb-1.5" />
          <span className="block w-4 h-px bg-foreground" />
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="container-x py-4 flex flex-col gap-3">
            {site.nav.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="py-2 text-foreground/80">{n.label}</Link>
            ))}
            <a href={site.org.memberPortal} className="btn-primary mt-2">Open Account</a>
          </div>
        </div>
      )}
    </header>
  );
}
