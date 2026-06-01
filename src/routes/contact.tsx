import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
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

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <section className="container-x pt-20 pb-12">
        <div className="eyebrow"><span className="rule" />Get in touch</div>
        <h1 className="mt-4 text-5xl md:text-7xl max-w-3xl leading-[1]">We'd love to hear from you.</h1>
      </section>

      <section className="container-x pb-24 grid lg:grid-cols-[1fr_1.2fr] gap-12">
        <aside className="space-y-8">
          <div>
            <div className="eyebrow">Address</div>
            <p className="mt-2 font-serif text-xl leading-snug">{site.org.address}</p>
          </div>
          <div>
            <div className="eyebrow">Phone</div>
            <a href={`tel:${site.org.phone}`} className="mt-2 font-serif text-xl block hover:text-emerald">{site.org.phone}</a>
          </div>
          <div>
            <div className="eyebrow">Email</div>
            <a href={`mailto:${site.org.email}`} className="mt-2 font-serif text-xl block hover:text-emerald break-all">{site.org.email}</a>
          </div>
          <div>
            <div className="eyebrow">Member Portal</div>
            <a href={site.org.memberPortal} className="mt-2 font-serif text-xl block hover:text-emerald break-all">member.sappersapi.com</a>
          </div>
        </aside>

        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="border border-border bg-background p-8 md:p-10">
          <div className="eyebrow">Message us</div>
          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            <Field label="First name" id="fn" />
            <Field label="Last name" id="ln" />
          </div>
          <div className="mt-4"><Field label="Email" id="em" type="email" required /></div>
          <div className="mt-4">
            <label htmlFor="msg" className="text-xs uppercase tracking-wider text-muted-foreground">Message</label>
            <textarea id="msg" required rows={6} className="mt-2 w-full border border-border bg-background px-4 py-3 text-sm outline-none focus:border-emerald" />
          </div>
          <button className="btn-primary mt-6">{sent ? "Sent — thank you" : "Send message"} →</button>
        </form>
      </section>

      <section className="border-t border-border">
        <iframe
          title="Sappers Cooperative location"
          src="https://maps.google.com/maps?q=HQNAE%20Sappers%20cooperative%20multipurpose%20society%20bonny%20camp%20Victoria%20Island%20Lagos&t=m&z=14&output=embed&iwloc=near"
          className="w-full h-[420px] grayscale"
          loading="lazy"
        />
      </section>
    </>
  );
}

function Field({ label, id, type = "text", required }: { label: string; id: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label htmlFor={id} className="text-xs uppercase tracking-wider text-muted-foreground">{label}</label>
      <input id={id} type={type} required={required} className="mt-2 w-full border border-border bg-background px-4 py-3 text-sm outline-none focus:border-emerald" />
    </div>
  );
}
