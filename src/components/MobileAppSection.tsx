import { useDeviceType } from "@/hooks/useDeviceType";
import {
  Smartphone,
  CheckCircle2,
  Download,
} from "lucide-react";
import site from "@/data/site.json";

const appImage = "@/assets/mobile-app-preview.png";


export function MobileAppSection() {
  const device = useDeviceType();
  const isIos = device === "ios";
  const isAndroid = device === "android";
  const isDesktop = device === "desktop" || device === "unknown";

  return (
    <section id="app" className="mx-auto max-w-7xl px-5 lg:px-8 py-24 lg:py-32">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-card">
        <div className="absolute top-0 right-0 w-125 h-125 rounded-full opacity-20 -translate-y-1/2 translate-x-1/4" style={{ background: "radial-gradient(circle, oklch(0.55 0.22 27), transparent 70%)" }} />
        <div className="grid lg:grid-cols-2 gap-12 items-center p-10 lg:p-16 relative">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">Mobile Banking</div>
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight">{site.mobileApp.title}</h2>
            <p className="mt-4 text-lg text-muted-foreground">{site.mobileApp.subtitle}</p>
            <ul className="mt-8 space-y-3">
              {site.mobileApp.features.map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm">
                  <CheckCircle2 className="size-5 text-accent shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-4">
              {isIos && (
                <a
                  href={site.mobileApp.ios.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-6 py-3.5 rounded-xl text-white font-semibold hover:scale-[1.02] transition shadow-[var(--shadow-elegant)]"
                  style={{ background: "var(--gradient-primary)" }}
                >
                  <Download className="size-5" />
                  {site.mobileApp.ios.label}
                </a>
              )}
              {isAndroid && (
                <a
                  href={site.mobileApp.android.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-6 py-3.5 rounded-xl text-white font-semibold hover:scale-[1.02] transition shadow-[var(--shadow-elegant)]"
                  style={{ background: "var(--gradient-primary)" }}
                >
                  <Download className="size-5" />
                  {site.mobileApp.android.label}
                </a>
              )}
              {isDesktop && (
                <>
                  <a
                    href={site.mobileApp.ios.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 px-6 py-3.5 rounded-xl bg-foreground text-background font-semibold hover:scale-[1.02] transition"
                  >
                    <Smartphone className="size-5" />
                    {site.mobileApp.ios.label}
                  </a>
                  <a
                    href={site.mobileApp.android.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 px-6 py-3.5 rounded-xl border border-border bg-card font-semibold hover:bg-muted transition"
                  >
                    <Download className="size-5" />
                    {site.mobileApp.android.label}
                  </a>
                </>
              )}
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="relative w-65 h-140 rounded-[2.5rem] border-8 border-foreground bg-background shadow-2xl overflow-hidden">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-foreground rounded-b-2xl z-10" />
              <img src={appImage} alt="Mobile app preview" className="absolute inset-0 w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}