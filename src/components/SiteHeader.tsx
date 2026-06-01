import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import site from "@/data/site.json";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="container-x flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <span
            className="grid h-10 w-10 place-items-center rounded-xl text-primary-foreground font-display text-lg font-bold"
            style={{ background: "var(--gradient-emerald)" }}
          >
            S
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-base font-semibold tracking-tight">Sappers Cooperative</span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">HQ NAE · Est. 2018</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1 text-sm">
          {site.nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="px-3 py-2 rounded-full text-foreground/70 hover:text-foreground hover:bg-secondary transition-colors"
              activeProps={{ className: "text-primary font-medium bg-secondary" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <a href={site.org.memberPortal} className="btn-ghost">Sign in</a>
          <a href={site.org.memberPortal} className="btn-primary">Open Account</a>
        </div>

        <button
          className="md:hidden p-2 rounded-full hover:bg-secondary"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="container-x py-4 flex flex-col gap-1">
            {site.nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="px-3 py-3 rounded-xl text-foreground/80 hover:bg-secondary"
              >
                {n.label}
              </Link>
            ))}
            <a href={site.org.memberPortal} className="btn-primary mt-3 w-full">Open Account</a>
          </div>
        </div>
      )}
    </header>
  );
}
