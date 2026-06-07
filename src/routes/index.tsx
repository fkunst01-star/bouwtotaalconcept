import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import heroImg from "@/assets/hero.jpg";
import bath1 from "@/assets/bath1.jpg";
import shower1 from "@/assets/shower1_new.jpg";
import tinyhouse from "@/assets/tinyhouse.jpg";
import sink from "@/assets/sink.jpg";
import shower2 from "@/assets/shower2_new.jpg";
import woodshed from "@/assets/woodshed_new.jpg";
import interior from "@/assets/interior_new.jpg";
import plumbing from "@/assets/plumbing.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bouwtotaalconcept — Bouwbedrijf in Utrecht | Totaalrenovaties & Onderhoud" },
      {
        name: "description",
        content:
          "Al jaren uw bouw- en onderhoudsbedrijf in Utrecht en omstreken. Badkamers, keukens, aanbouwen, renovaties en onderhoud — vakmanschap en heldere afspraken. Vraag een vrijblijvende offerte aan.",
      },
      { property: "og:title", content: "Bouwtotaalconcept — Bouwbedrijf in Utrecht" },
      {
        property: "og:description",
        content:
          "Totaalrenovaties, badkamers, keukens, aanbouwen en onderhoud in Utrecht en omstreken. Eén aanspreekpunt voor uw complete bouwproject.",
      },
      { property: "og:url", content: "https://www.bouwtotaalconcept.nl/" },
    ],
    links: [{ rel: "canonical", href: "https://www.bouwtotaalconcept.nl/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Bouwtotaalconcept",
          url: "https://www.bouwtotaalconcept.nl/",
          inLanguage: ["nl-NL", "en"],
          publisher: {
            "@type": "GeneralContractor",
            name: "Bouwtotaalconcept",
          },
        }),
      },
    ],
  }),
  component: Index,
});

const projects = [
  { src: bath1, cat: "Badkamer", fit: "object-cover" },
  { src: tinyhouse, cat: "Aanbouw", fit: "object-cover" },
  { src: shower1, cat: "Sanitair", fit: "object-cover" },
  { src: interior, cat: "Renovatie", fit: "object-fill" },
  { src: sink, cat: "Sanitair", fit: "object-cover" },
  { src: woodshed, cat: "Tuin", fit: "object-cover" },
  { src: shower2, cat: "Badkamer", fit: "object-cover" },
  { src: plumbing, cat: "Water", fit: "object-cover" },
];

const serviceKeys = [
  ["s_bath", "s_bath_d"],
  ["s_kitchen", "s_kitchen_d"],
  ["s_extension", "s_extension_d"],
  ["s_garden", "s_garden_d"],
  ["s_carpentry", "s_carpentry_d"],
  ["s_paint", "s_paint_d"],
  ["s_electric", "s_electric_d"],
  ["s_floor", "s_floor_d"],
  ["s_insulation", "s_insulation_d"],
  ["s_climate", "s_climate_d"],
  ["s_masonry", "s_masonry_d"],
  ["s_plaster", "s_plaster_d"],
] as const;

function Index() {
  const { t } = useI18n();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="fixed top-0 inset-x-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2">
            <span className="h-8 w-8 rounded-sm bg-foreground text-background grid place-items-center font-display text-lg">B</span>
            <span className="font-display text-lg tracking-tight hidden sm:inline text-foreground">Bouwtotaalconcept</span>
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#about" className="text-foreground hover:text-accent transition">{t("nav_about")}</a>
            <a href="#services" className="text-foreground hover:text-accent transition">{t("nav_services")}</a>
            <a href="#projects" className="text-foreground hover:text-accent transition">{t("nav_projects")}</a>
            <a href="#contact" className="text-foreground hover:text-accent transition">{t("nav_contact")}</a>
          </nav>
          <LanguageSwitch />
        </div>
      </header>

      <section id="top" className="relative min-h-screen flex items-end overflow-hidden">
        <img src={heroImg} alt="" className="absolute inset-0 w-full h-full object-cover" width={1600} height={1024} />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/10" />
        <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-40 w-full">
          <div className="inline-flex items-center gap-2 mb-6 text-xs uppercase tracking-[0.2em] text-accent">
            <span className="h-px w-8 bg-accent" />
            {t("tagline")}
          </div>
          <h1 className="text-6xl md:text-8xl lg:text-9xl max-w-5xl leading-[0.9] uppercase tracking-tight" style={{ fontFamily: "'Anton', Impact, sans-serif" }}>
            {t("hero_title")}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{t("hero_sub")}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#contact" className="inline-flex items-center gap-2 bg-foreground text-background px-6 py-3 rounded-full text-sm font-medium hover:bg-accent transition">
              {t("cta_quote")} <span>→</span>
            </a>
            <a href="#services" className="inline-flex items-center gap-2 border border-foreground/20 px-6 py-3 rounded-full text-sm font-medium hover:bg-foreground/5 transition">
              {t("cta_services")}
            </a>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-foreground text-background overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 py-6 flex items-center justify-center text-center">
          <p className="font-display text-xl md:text-2xl">
            <span className="text-[var(--ochre)] font-semibold">19</span>
            <span className="mx-3 opacity-40">·</span>
            {t("tagline")}
          </p>
        </div>
      </section>

      <section id="about" className="py-28">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <p className="text-xs uppercase tracking-[0.2em] text-accent mb-4">{t("about_kicker")}</p>
            <h2 className="font-display text-4xl md:text-5xl leading-[1.05]">{t("about_title")}</h2>
          </div>
          <div className="md:col-span-7 md:pt-6">
            <p className="text-lg text-muted-foreground leading-relaxed">{t("about_body")}</p>
            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-border pt-10">
              {[
                { v: "19", l: t("stat_years") },
                { v: "250+", l: t("stat_projects") },
                { v: "15+", l: t("stat_partners") },
              ].map((s) => (
                <div key={s.l}>
                  <div className="font-display text-4xl md:text-5xl text-accent">{s.v}</div>
                  <div className="mt-2 text-sm text-muted-foreground">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-28 bg-secondary">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14">
            <p className="text-xs uppercase tracking-[0.2em] text-accent mb-4">{t("services_kicker")}</p>
            <h2 className="font-display text-4xl md:text-5xl">{t("services_title")}</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
            {serviceKeys.map(([k, d], i) => (
              <div key={k} className="bg-secondary p-8 hover:bg-card transition group">
                <div className="text-xs text-muted-foreground mb-4">{String(i + 1).padStart(2, "0")}</div>
                <h3 className="font-display text-xl mb-2 group-hover:text-accent transition">{t(k as never)}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{t(d as never)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14">
            <p className="text-xs uppercase tracking-[0.2em] text-accent mb-4">{t("projects_kicker")}</p>
            <h2 className="font-display text-4xl md:text-5xl">{t("projects_title")}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p, i) => (
              <figure
                key={i}
                className="relative overflow-hidden rounded-lg group bg-secondary aspect-[4/3]"
              >
                <img
                  src={p.src}
                  alt={p.cat}
                  loading="lazy"
                  className="w-full h-full object-contain transition duration-700 group-hover:scale-[1.03]"
                />
                <figcaption className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent text-white text-xs uppercase tracking-widest">
                  {p.cat}
                </figcaption>
              </figure>
            ))}
          </div>

        </div>
      </section>

      <section id="contact" className="py-28 bg-foreground text-background">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-16">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--ochre)] mb-4">{t("contact_kicker")}</p>
            <h2 className="font-display text-4xl md:text-6xl leading-[1.05]">{t("contact_title")}</h2>
            <p className="mt-6 text-background/70 max-w-md text-lg">{t("contact_body")}</p>
            <div className="mt-10 space-y-6">
              <ContactRow label={t("contact_phone")} value="06 30209052" href="tel:+31630209052" />
              <ContactRow label={t("contact_email")} value="info@bouwtotaalconcept.nl" href="mailto:info@bouwtotaalconcept.nl" />
              <ContactRow label={t("contact_area")} value={t("contact_area_val")} />
            </div>
          </div>
          <QuoteForm />
        </div>
      </section>

      <footer className="border-t border-background/10 bg-foreground text-background/60">
        <div className="mx-auto max-w-7xl px-6 py-8 flex flex-wrap items-center justify-between gap-4 text-sm">
          <p>© {new Date().getFullYear()} Bouwtotaalconcept</p>
          <p className="italic">{t("footer")}</p>
        </div>
      </footer>
    </div>
  );
}

function ContactRow({ label, value, href }: { label: string; value: string; href?: string }) {
  const inner = <span className="font-display text-2xl md:text-3xl hover:text-[var(--ochre)] transition">{value}</span>;
  return (
    <div className="border-b border-background/15 pb-6">
      <div className="text-xs uppercase tracking-[0.2em] text-background/50 mb-2">{label}</div>
      {href ? <a href={href}>{inner}</a> : inner}
    </div>
  );
}

const SERVICE_KEYS = ["s_bath","s_kitchen","s_extension","s_garden","s_carpentry","s_paint","s_electric","s_floor","s_insulation","s_climate","s_masonry","s_plaster"] as const;

function QuoteForm() {
  const { t } = useI18n();
  const [form, setForm] = useState({ type: "s_bath", name: "", phone: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`${t("form_title")} — ${t(form.type as never)}`);
    const body = encodeURIComponent(
      `${t("form_name")}: ${form.name}\n${t("form_phone")}: ${form.phone}\n${t("form_email")}: ${form.email}\n${t("form_type")}: ${t(form.type as never)}\n\n${t("form_message")}:\n${form.message}`,
    );
    window.location.href = `mailto:info@bouwtotaalconcept.nl?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <form onSubmit={onSubmit} className="bg-background text-foreground rounded-lg p-8 md:p-10 space-y-5 shadow-2xl">
      <div className="mb-2">
        <p className="text-xs uppercase tracking-[0.2em] text-accent mb-2">{t("form_title")}</p>
      </div>
      <div>
        <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2 block">{t("form_type")}</label>
        <Select value={form.type} onValueChange={(v) => setForm({ ...form, type: v })}>
          <SelectTrigger className="h-11"><SelectValue /></SelectTrigger>
          <SelectContent>
            {SERVICE_KEYS.map((k) => (
              <SelectItem key={k} value={k}>{t(k as never)}</SelectItem>
            ))}
            <SelectItem value="other">{t("form_other")}</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2 block">{t("form_name")}</label>
          <Input required maxLength={100} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="h-11" />
        </div>
        <div>
          <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2 block">{t("form_phone")}</label>
          <Input required maxLength={30} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="h-11" />
        </div>
      </div>
      <div>
        <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2 block">{t("form_email")}</label>
        <Input required type="email" maxLength={255} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="h-11" />
      </div>
      <div>
        <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2 block">{t("form_message")}</label>
        <Textarea maxLength={2000} rows={5} placeholder={t("form_message_ph")} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
      </div>
      <button type="submit" className="w-full inline-flex items-center justify-center gap-2 bg-foreground text-background px-6 py-4 rounded-full text-sm font-medium hover:bg-accent transition">
        {sent ? "✓ " : ""}{t("form_submit")} <span>→</span>
      </button>
    </form>
  );
}
