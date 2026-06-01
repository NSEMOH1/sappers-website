import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Phone, Mail, Globe, ArrowRight } from "lucide-react";
import site from "@/data/site.json";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Sappers Cooperative" },
      { name: "description", content: "Reach Sappers Cooperative at Bonny Cantonment, Victoria Island, Lagos. Phone, email, and message form." },
      { property: "og:title", content: "Contact — Sappers Cooperative" },
      { property: "og:description", content: "Get in touch with HQ NAE Sappers Cooperative." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

const contactItems = [
  { icon: MapPin, label: "Address", get value() { return site.org.address; }, href: undefined as string | undefined },
  { icon: Phone, label: "Phone", get value() { return site.org.phone; }, get href() { return `tel:${site.org.phone}`; } },
  { icon: Mail, label: "Email", get value() { return site.org.email; }, get href() { return `mailto:${site.org.email}`; } },
  { icon: Globe, label: "Member Portal", value: "member.sappersapi.com", get href() { return site.org.memberPortal; } },
];

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <section className="container-x pt-16 md:pt-24 pb-12">
        <div className="eyebrow"><span className="rule" />Get in touch</div>
        <h1 className="mt-4 text-5xl md:text-7xl max-w-3xl">We'd love to hear from you.</h1>
        <p className="mt-6 max-w-xl text-muted-foreground text-lg">
          Questions about membership, savings, or services? Our team is here to help.
        </p>
      </section>

      <section className="container-x pb-20 md:pb-24 grid lg:grid-cols-[1fr_1.2fr] gap-8">
        <aside className="grid sm:grid-cols-2 lg:grid-cols-1 gap-4 h-fit">
          {contactItems.map((item) => {
            const Icon = item.icon;
            const inner = (
              <div className="card-soft flex items-start gap-4">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-emerald/10 text-emerald shrink-0">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] uppercase tracking-wider text-muted-foreground font-medium">{item.label}</div>
                  <div className="mt-1 font-display text-base font-semibold break-words">{item.value}</div>
                </div>
              </div>
            );
            return item.href ? (
              <a key={item.label} href={item.href} className="block">{inner}</a>
            ) : (
              <div key={item.label}>{inner}</div>
            );
          })}
        </aside>

        <form
          onSubmit={(e) => { e.preventDefault(); setSent(true); }}
          className="rounded-3xl border border-border bg-card p-8 md:p-10"
          style={{ boxShadow: "var(--shadow-soft)" }}
        >
          <div className="eyebrow">Message us</div>
          <h2 className="mt-3 font-display text-3xl">Send a message</h2>
          <div className="mt-8 grid sm:grid-cols-2 gap-4">
            <Field label="First name" id="fn" />
            <Field label="Last name" id="ln" />
          </div>
          <div className="mt-4"><Field label="Email" id="em" type="email" required /></div>
          <div className="mt-4">
            <label htmlFor="msg" className="text-xs uppercase tracking-wider text-muted-foreground font-medium">Message</label>
            <textarea
              id="msg"
              required
              rows={6}
              className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-emerald focus:ring-2 focus:ring-emerald/20"
            />
          </div>
          <button className="btn-primary mt-6">
            {sent ? "Sent — thank you" : "Send message"} <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </section>

      <section className="container-x pb-20">
        <div className="rounded-3xl overflow-hidden border border-border">
          <iframe
            title="Sappers Cooperative location"
            src="https://maps.google.com/maps?q=HQNAE%20Sappers%20cooperative%20multipurpose%20society%20bonny%20camp%20Victoria%20Island%20Lagos&t=m&z=14&output=embed&iwloc=near"
            className="w-full h-[420px]"
            loading="lazy"
          />
        </div>
      </section>
    </>
  );
}

function Field({ label, id, type = "text", required }: { label: string; id: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label htmlFor={id} className="text-xs uppercase tracking-wider text-muted-foreground font-medium">{label}</label>
      <input
        id={id}
        type={type}
        required={required}
        className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-emerald focus:ring-2 focus:ring-emerald/20"
      />
    </div>
  );
}
