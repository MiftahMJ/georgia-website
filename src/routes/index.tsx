import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  Phone, MapPin, Star, Leaf, Scissors, Trees, Mountain, Sprout, Wind,
  Clock, HandHeart, BadgeCheck, ArrowRight, Menu, X,
  Droplets, Layers, Shrub, Snowflake, Trash2,
} from "lucide-react";
import heroImg from "@/assets/hero-landscape.jpg";
import logoUrl from "@/assets/logo.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "True Vine Lawn Care — Salisbury, MD" },
      { name: "description", content: "Locally owned, licensed & insured lawn care and landscaping in Salisbury, MD since 1993. Grass seeding, groundskeeping, lawn care & more. Call (443) 859-4933." },
      { property: "og:title", content: "True Vine Lawn Care — Salisbury, MD" },
      { property: "og:description", content: "Locally owned lawn care & landscaping in Salisbury, MD since 1993. Licensed & insured." },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700;800&family=Lato:wght@300;400;700;900&display=swap" },
    ],
  }),
  component: Index,
});

/* ---------- Decorative leaf SVG ---------- */
function LeafOrnament({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg viewBox="0 0 200 200" className={className} style={{ transform: flip ? "scaleX(-1)" : undefined }} aria-hidden>
      <path d="M20 180 C 40 80, 120 30, 190 20 C 180 90, 130 170, 30 180 Z"
            fill="currentColor" opacity="0.18" />
      <path d="M30 175 C 70 110, 130 70, 185 30" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.4" />
      <path d="M60 150 L 110 110 M 80 165 L 140 95 M 50 130 L 95 90" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.3" />
    </svg>
  );
}

function LeafDivider() {
  return (
    <div className="flex items-center justify-center gap-3 text-gold/70">
      <span className="h-px w-16 bg-gold/40" />
      <Leaf className="h-4 w-4" />
      <span className="h-px w-16 bg-gold/40" />
    </div>
  );
}

/* ---------- Scroll reveal hook ---------- */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in-view")),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ---------- Navigation ---------- */
const NAV = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/95 shadow-[0_2px_20px_rgba(26,61,43,0.08)] backdrop-blur" : "bg-transparent"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-10">
        <a href="#home" className="flex items-center gap-3">
          <img src={logoUrl} alt="True Vine Lawn Care" className="h-12 w-12 sm:h-14 sm:w-14 object-contain drop-shadow-sm" />
          <span className={`font-display text-lg font-700 leading-tight tracking-tight sm:text-xl ${scrolled ? "text-forest" : "text-cream"}`}>
            True Vine <span className="hidden sm:inline">Lawn Care</span>
          </span>
        </a>
        <nav className="hidden items-center gap-8 lg:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href}
               className={`text-sm font-700 uppercase tracking-wider transition-colors ${scrolled ? "text-forest hover:text-gold" : "text-cream hover:text-gold"}`}>
              {n.label}
            </a>
          ))}
          <a href="#contact"
             className="rounded-full bg-gold px-5 py-2.5 text-sm font-700 uppercase tracking-wider text-forest-deep shadow transition hover:bg-gold-soft hover:shadow-lg">
            Get a Free Estimate
          </a>
        </nav>
        <button onClick={() => setOpen(!open)} className={`lg:hidden ${scrolled ? "text-forest" : "text-cream"}`} aria-label="menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden bg-white shadow-lg">
          <nav className="flex flex-col px-6 py-4">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)}
                 className="border-b border-border/50 py-3 text-sm font-700 uppercase tracking-wider text-forest">
                {n.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)}
               className="mt-4 rounded-full bg-gold px-5 py-3 text-center text-sm font-700 uppercase tracking-wider text-forest-deep">
              Get a Free Estimate
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  return (
    <section id="home" className="relative isolate flex min-h-[100svh] items-center overflow-hidden">
      <img src={heroImg} alt="Lush landscaped Southern garden at golden hour"
           className="absolute inset-0 -z-10 h-full w-full object-cover" width={1920} height={1280} />
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-forest-deep/85 via-forest/60 to-forest-deep/80" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-deep/90 via-transparent to-forest-deep/40" />

      <LeafOrnament className="pointer-events-none absolute -right-10 -top-10 h-96 w-96 text-gold" />
      <LeafOrnament className="pointer-events-none absolute -bottom-16 -left-16 h-80 w-80 text-cream" flip />

      <div className="relative mx-auto max-w-5xl px-6 py-32 text-center lg:py-40">
        <h1 className="reveal font-display text-4xl font-700 leading-[1.05] text-cream sm:text-5xl md:text-6xl lg:text-7xl">
          A Lawn You'll Love <br className="hidden sm:block" />
          <em className="text-gold not-italic font-600">Cared For Since 1993</em>
        </h1>
        <p className="reveal mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-cream/85 md:text-xl">
          Locally owned, licensed &amp; insured lawn care and landscaping in Salisbury, MD.
        </p>
        <div className="reveal mt-10 flex flex-wrap items-center justify-center gap-4">
          <a href="#contact"
             className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 font-700 uppercase tracking-wider text-forest-deep shadow-lg transition hover:bg-gold-soft hover:shadow-2xl">
            Get a Free Estimate <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a href="#services"
             className="inline-flex items-center gap-2 rounded-full border-2 border-cream/80 px-7 py-3.5 font-700 uppercase tracking-wider text-cream transition hover:bg-cream hover:text-forest">
            See Our Work
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- About ---------- */
function About() {
  const stats = [
    { icon: Star, label: "5★ Google Rated" },
    { icon: BadgeCheck, label: "Licensed & Insured" },
    { icon: HandHeart, label: "Local Since 1993" },
  ];
  return (
    <section id="about" className="relative bg-cream py-24 md:py-32">
      <LeafOrnament className="pointer-events-none absolute right-0 top-10 h-64 w-64 text-forest" />
      <div className="mx-auto max-w-3xl px-6 text-center">
        <p className="reveal mb-3 text-sm font-700 uppercase tracking-[0.3em] text-earth">— Our Promise —</p>
        <h2 className="reveal font-display text-4xl font-700 text-forest md:text-5xl">Rooted in the Community</h2>
        <div className="reveal my-8"><LeafDivider /></div>
        <p className="reveal text-lg leading-relaxed text-foreground/80 md:text-xl">
          True Vine Lawn Care is a locally owned business serving Salisbury, MD and the surrounding
          Eastern Shore since 1993. Fully <em className="text-forest font-700">licensed and insured</em>
          {" "}(MDA 30038, MDA-F 0008), Ken and his crew take pride in keeping your lawn and landscape
          healthy, tidy, and looking its very best.
        </p>

        <div className="reveal mt-14 grid gap-5 sm:grid-cols-3">
          {stats.map(({ icon: Icon, label }) => (
            <div key={label} className="rounded-2xl border border-border bg-white px-6 py-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-forest/10 text-forest">
                <Icon className="h-6 w-6" />
              </div>
              <p className="font-display text-lg font-700 text-forest">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Services ---------- */
const SERVICES = [
  { icon: Scissors, title: "Lawn Care",            desc: "Mowing, edging, and routine care to keep your lawn healthy and sharp." },
  { icon: Sprout,   title: "Grass Seeding",        desc: "Overseeding and new lawn seeding for a thicker, greener turf." },
  { icon: Leaf,     title: "Groundskeeping",       desc: "Reliable upkeep that keeps your property polished year-round." },
  { icon: Wind,     title: "Landscaping Maintenance", desc: "Trimming, weeding, mulching, and seasonal cleanups." },
  { icon: Mountain, title: "Rock & Garden Landscaping", desc: "Rock landscaping and garden beds designed to last and impress." },
  { icon: Droplets, title: "Aquatic Services",     desc: "Pond, fountain, and water feature care to keep them clean and healthy." },
  { icon: Layers,   title: "Mulching",             desc: "Fresh mulch installation that protects beds and elevates curb appeal." },
  { icon: Sprout,   title: "Total Weed Control",   desc: "Targeted treatments that knock back weeds and keep them away." },
  { icon: Trash2,   title: "Spring & Fall Clean Ups", desc: "Leaf removal, bed refresh, and seasonal tidy-ups inside and out." },
  { icon: Shrub,    title: "Bush Trimming",        desc: "Precise shrub and hedge shaping for a clean, manicured look." },
  { icon: Snowflake,title: "Snow Removal",         desc: "Driveways and walkways cleared fast so you stay safe all winter." },
];
function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-forest py-24 text-cream md:py-32">
      <LeafOrnament className="pointer-events-none absolute -left-20 top-20 h-80 w-80 text-gold" />
      <LeafOrnament className="pointer-events-none absolute -right-20 bottom-10 h-80 w-80 text-cream" flip />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="reveal mb-3 text-sm font-700 uppercase tracking-[0.3em] text-gold">— What We Do —</p>
          <h2 className="reveal font-display text-4xl font-700 md:text-5xl">Our Services</h2>
          <div className="reveal my-8"><LeafDivider /></div>
          <p className="reveal text-cream/75">
            A full range of lawn care and landscaping services for Salisbury homeowners — done right, season after season.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ icon: Icon, title, desc }) => (
            <div key={title}
                 className="reveal group relative overflow-hidden rounded-2xl border border-forest-soft/60 bg-forest-deep/40 p-8 transition hover:-translate-y-1.5 hover:border-gold/60">
              <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
              <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gold/15 text-gold ring-1 ring-gold/30">
                <Icon className="h-7 w-7" />
              </div>
              <h3 className="font-display text-2xl font-600 text-cream">{title}</h3>
              <p className="mt-3 text-cream/75 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="reveal mb-3 text-sm font-700 uppercase tracking-[0.3em] text-gold">— Our Work —</p>
            <h3 className="reveal font-display text-3xl font-700 md:text-4xl">Recent Projects</h3>
            <div className="reveal my-6"><LeafDivider /></div>
            <p className="reveal text-cream/70 text-sm">
              A look at lawns and landscapes we've cared for around Salisbury.
            </p>
          </div>


          {/* <div className="reveal mx-auto mt-10 max-w-5xl">
            {/* <RssAppCarousel feedId="PUzzimbSQLCNxJnr" /> */}
            {/* <RssAppCarousel feedId="FpGA6iWxhGK9pZBQ" /> */}
          {/* </div> */}
          <div className="reveal mx-auto mt-10 max-w-6xl">
            <TikTokFeed />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Why Choose ---------- */

// function RssAppCarousel({ feedId }: { feedId: string }) {
//   useEffect(() => {
//     const id = "rssapp-carousel-script";

//     if (!document.getElementById(id)) {
//       const s = document.createElement("script");
//       s.id = id;
//       s.src = "https://widget.rss.app/v1/carousel.js";
//       s.async = true;
//       s.type = "text/javascript";
//       document.body.appendChild(s);
//     }
//   }, []);

//   return (
//     <div className="relative z-10 w-full overflow-hidden rounded-2xl">
//       {/* @ts-expect-error */}
//       <rssapp-carousel id={feedId}></rssapp-carousel>

//       <style>{`
//         rssapp-carousel,
//         rssapp-carousel * {
//           pointer-events: auto !important;
//         }

//         rssapp-carousel iframe {
//           pointer-events: auto !important;
//           width: 100% !important;
//           min-height: 450px !important;
//           border-radius: 18px !important;
//         }
//       `}</style>
//     </div>
//   );
// }

function TikTokFeed() {
  useEffect(() => {
    const id = "elfsight-platform";

    if (!document.getElementById(id)) {
      const script = document.createElement("script");
      script.id = id;
      script.src = "https://elfsightcdn.com/platform.js";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <div
      className="elfsight-app-5ea0587b-6fb3-4af6-80e4-e07cdd5e0049"
      data-elfsight-app-lazy
    />
  );
}

const REASONS = [
  { icon: Clock,     title: "30+ Years Local",     desc: "Locally owned and serving the Salisbury area since 1993." },
  { icon: HandHeart, title: "Ken & His Crew",      desc: "A small, dedicated team that treats your yard like their own." },
  { icon: BadgeCheck,title: "Licensed & Insured",  desc: "MDA 30038 · MDA-F 0008 — work you can trust." },
];
function WhyChoose() {
  return (
    <section className="relative overflow-hidden bg-cream py-24 md:py-32">
      <div className="absolute inset-0 botanical-pattern opacity-60" />
      <LeafOrnament className="pointer-events-none absolute right-10 top-10 h-72 w-72 text-forest" />
      <LeafOrnament className="pointer-events-none absolute left-10 bottom-10 h-72 w-72 text-forest" flip />
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="reveal mb-3 text-sm font-700 uppercase tracking-[0.3em] text-earth">— The Difference —</p>
          <h2 className="reveal font-display text-4xl font-700 text-forest md:text-5xl">Why Salisbury Homeowners Choose Us</h2>
          <div className="reveal my-8"><LeafDivider /></div>
        </div>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {REASONS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="reveal text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-forest text-gold shadow-lg">
                <Icon className="h-7 w-7" />
              </div>
              <h3 className="font-display text-2xl font-700 text-forest">{title}</h3>
              <p className="mt-3 text-foreground/75 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Reviews ---------- */
const REVIEWS = [
  {
    name: "Tracey Conaway",
    text: "Ken and his crew are the best! Can't recommend them enough!",
  },
  {
    name: "Kelly Durham",
    text: "Positive experience, true professionalism and great value.",
  },
];
function Stars() {
  return (
    <div className="flex gap-1 text-gold">
      {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
    </div>
  );
}
function Reviews() {
  return (
    <section id="reviews" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="reveal mb-5 inline-flex items-center gap-3 rounded-full bg-cream px-5 py-2 ring-1 ring-border">
            <Stars />
            <span className="font-700 text-forest">5.0</span>
          </div>
          <h2 className="reveal font-display text-4xl font-700 text-forest md:text-5xl">What Our Customers Are Saying</h2>
          <div className="reveal my-8"><LeafDivider /></div>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {REVIEWS.map((r) => (
            <article key={r.name}
                     className="reveal flex flex-col rounded-2xl border-t-4 border-forest bg-cream/60 p-7 shadow-[0_4px_30px_rgba(26,61,43,0.08)] transition hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(26,61,43,0.14)]">
              <Stars />
              <p className="mt-4 flex-1 text-foreground/80 leading-relaxed">"{r.text}"</p>
              <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                <span className="font-display text-lg font-700 text-forest">{r.name}</span>
                <span className="rounded-full bg-forest/10 px-3 py-1 text-xs font-700 uppercase tracking-wider text-forest">
                  Google Review
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Contact ---------- */
function Contact() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <section id="contact" className="relative overflow-hidden bg-forest py-24 text-cream md:py-32">
      <div className="absolute inset-0 botanical-pattern" />
      <LeafOrnament className="pointer-events-none absolute -left-16 top-10 h-96 w-96 text-gold" />
      <LeafOrnament className="pointer-events-none absolute -right-16 bottom-0 h-96 w-96 text-cream" flip />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="reveal mb-3 text-sm font-700 uppercase tracking-[0.3em] text-gold">— Let's Talk —</p>
          <h2 className="reveal font-display text-4xl font-700 leading-tight md:text-5xl lg:text-6xl">Ready to Get Started?</h2>
          <p className="reveal mt-5 text-lg text-cream/80">
            Call us today for a <span className="text-gold font-700">FREE estimate</span>. We serve Salisbury, MD and the surrounding Eastern Shore.
          </p>
          <a href="tel:+14438594933"
             className="reveal mt-8 inline-flex items-center gap-3 rounded-full bg-gold px-8 py-4 font-700 uppercase tracking-wider text-forest-deep shadow-xl transition hover:bg-gold-soft hover:shadow-2xl">
            <Phone className="h-5 w-5" /> Call (443) 859-4933
          </a>
          <p className="reveal mt-4 text-sm text-cream/60">Or use the form to send us a message</p>
          <div className="reveal mt-8 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-forest-deep/30 px-4 py-2">
            <MapPin className="h-4 w-4 text-gold" />
            <span className="text-sm text-cream/85">Salisbury, MD 21802</span>
          </div>
        </div>

        <form
          className="reveal rounded-2xl bg-cream p-8 shadow-2xl"
          onSubmit={(e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            const name = String(fd.get("name") || "");
            const phone = String(fd.get("phone") || "");
            const email = String(fd.get("email") || "");
            const message = String(fd.get("message") || "");
            const subject = `New estimate request from ${name}`;
            const body =
              `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\n\nMessage:\n${message}`;
            window.location.href = `mailto:kenneth@truevinelawncare.org?subject=${encodeURIComponent(
              subject,
            )}&body=${encodeURIComponent(body)}`;
            setSubmitted(true);
          }}
        >
          {submitted ? (
            <div className="py-12 text-center text-forest">
              <BadgeCheck className="mx-auto mb-3 h-12 w-12 text-gold" />
              <h3 className="font-display text-2xl font-700">Thank you!</h3>
              <p className="mt-2 text-foreground/70">We'll be in touch shortly.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {[
                { name: "name", label: "Name", type: "text" },
                { name: "phone", label: "Phone", type: "tel" },
                { name: "email", label: "Email", type: "email" },
              ].map((f) => (
                <div key={f.name}>
                  <label className="block text-xs font-700 uppercase tracking-wider text-forest">{f.label}</label>
                  <input required type={f.type} name={f.name}
                         className="mt-1.5 w-full rounded-md border border-border bg-white px-4 py-3 text-foreground outline-none focus:border-forest focus:ring-2 focus:ring-forest/20" />
                </div>
              ))}
              <div>
                <label className="block text-xs font-700 uppercase tracking-wider text-forest">Message</label>
                <textarea required name="message" rows={4}
                          className="mt-1.5 w-full rounded-md border border-border bg-white px-4 py-3 text-foreground outline-none focus:border-forest focus:ring-2 focus:ring-forest/20" />
              </div>
              <button type="submit"
                      className="w-full rounded-full bg-gold px-6 py-3.5 font-700 uppercase tracking-wider text-forest-deep transition hover:bg-gold-soft">
                Send Message
              </button>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer style={{ backgroundColor: "oklch(0.18 0.04 152)" }} className="text-cream/85">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <img src={logoUrl} alt="True Vine Lawn Care" className="h-14 w-14 object-contain" />
              <span className="font-display text-xl font-700 text-cream">True Vine Lawn Care</span>
            </div>
            <p className="mt-3 italic text-cream/65">Locally owned · Licensed &amp; insured · Since 1993</p>
          </div>
          <div>
            <h4 className="font-display text-sm font-700 uppercase tracking-[0.2em] text-gold">Quick Links</h4>
            <ul className="mt-4 space-y-2 text-sm">
              {NAV.filter(n => n.label !== "About").map(n => (
                <li key={n.href}><a href={n.href} className="hover:text-gold">{n.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display text-sm font-700 uppercase tracking-[0.2em] text-gold">Get in Touch</h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-gold" /> <a href="tel:+14438594933" className="hover:text-gold">(443) 859-4933</a></li>
              <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-gold" /> Salisbury, MD 21802</li>
              <li className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-gold" /> MDA 30038 · MDA-F 0008</li>
            </ul>
          </div>
        </div>
        <div className="mt-12"><LeafDivider /></div>
        <p className="mt-6 text-center text-xs text-cream/50">© 2025 True Vine Lawn Care. All rights reserved.</p>
      </div>
    </footer>
  );
}

/* ---------- Page ---------- */
function Index() {
  useReveal();
  return (
    <div className="min-h-screen bg-cream">
      <Nav />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyChoose />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
