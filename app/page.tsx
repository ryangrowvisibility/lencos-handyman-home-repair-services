import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lenco's Handyman & Home Repair — Elk Grove, CA",
  description:
    "Quiet, five-star residential repair in Elk Grove. Open seven days a week. Call (916) 668-9272.",
};

const PHONE = "(916) 668-9272";
const TEL = "+19166689272";
const ADDR = "9266 Louis St, Elk Grove, CA 95624";
const MAPS =
  "https://www.google.com/maps/search/?api=1&query=Lenco%27s%20Handyman%20%26%20Home%20Repair%20Services%20Elk%20Grove";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Lenco's Handyman & Home Repair Services",
  description:
    "Residential handyman and home repair in Elk Grove, CA. Five-star reviews on multiple platforms. Open seven days a week.",
  url: "https://lencos-handyman-home-repair-services.vercel.app",
  telephone: PHONE,
  address: {
    "@type": "PostalAddress",
    streetAddress: "9266 Louis St",
    addressLocality: "Elk Grove",
    addressRegion: "CA",
    postalCode: "95624",
    addressCountry: "US",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "11",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday"],
      opens: "10:00",
      closes: "16:00",
    },
  ],
  areaServed: ["Elk Grove, CA", "Sacramento, CA"],
  priceRange: "$$",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Promise />
        <Services />
        <ProcessSteps />
        <PullQuote />
        <Standards />
        <Faq />
        <Hours />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

const NAV = [
  { href: "#work", label: "Work" },
  { href: "#how", label: "How" },
  { href: "#hours", label: "Hours" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

function Header() {
  return (
    <header className="sticky top-0 z-30 bg-[color:var(--bg)]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between px-5 py-5 md:px-10">
        <a href="#top" className="flex items-baseline gap-3">
          <span className="font-display text-[20px] font-extrabold tracking-[-0.02em] text-[color:var(--ink)]">
            Lenco&rsquo;s
          </span>
          <span className="hidden text-[11px] font-medium uppercase tracking-[0.22em] text-[color:var(--ink-mute)] md:inline">
            Handyman · Elk Grove
          </span>
        </a>
        <nav className="hidden items-center gap-7 text-[13px] font-medium text-[color:var(--ink-soft)] md:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="hover:text-[color:var(--ink)]">
              {n.label}
            </a>
          ))}
        </nav>
        <a
          href={`tel:${TEL}`}
          className="inline-flex items-center gap-2 rounded-full bg-[color:var(--ink)] px-4 py-2 text-[13px] font-semibold text-[color:var(--bg)]"
        >
          <PhoneIcon /> {PHONE}
        </a>
      </div>
      <div className="h-px bg-[color:var(--rule)]" aria-hidden />
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative">
      <div className="mx-auto max-w-[1240px] px-5 pt-24 pb-24 text-center md:px-10 md:pt-36 md:pb-36">
        <p className="rise mb-7 text-[12px] font-medium uppercase tracking-[0.32em] text-[color:var(--ink-mute)]">
          Elk Grove, California &nbsp;·&nbsp; Open Seven Days
        </p>
        <h1 className="rise-2 mx-auto max-w-[18ch] font-display text-[clamp(3.4rem,9vw,8rem)] font-extralight leading-[0.94] tracking-[-0.04em] text-[color:var(--ink)]">
          The repair{" "}
          <span className="font-medium italic text-[color:var(--steel)]">
            you&rsquo;ve been
          </span>{" "}
          <span className="font-extrabold">putting off.</span>
        </h1>
        <p className="rise-3 mx-auto mt-10 max-w-[44ch] text-[clamp(1.05rem,1.4vw,1.2rem)] leading-[1.65] text-[color:var(--ink-soft)]">
          Five stars. Eleven reviews. Eleven satisfied homeowners.
          Lenco&rsquo;s is the small, owner-operated repair business
          Elk&nbsp;Grove keeps quietly recommending.
        </p>
        <div className="rise-3 mt-12 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`tel:${TEL}`}
            className="inline-flex items-center gap-2.5 rounded-full bg-[color:var(--ink)] px-7 py-4 text-[15px] font-semibold text-[color:var(--bg)] hover:bg-[color:var(--steel)]"
          >
            Call {PHONE}
          </a>
          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-full border border-[color:var(--rule-strong)] px-6 py-4 text-[15px] font-medium text-[color:var(--ink)] hover:border-[color:var(--ink)]"
          >
            See the work &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}

const REPAIRS = [
  "Door alignment",
  "Drywall patches",
  "Faucets that drip",
  "Stuck windows",
  "Cabinet hinges",
  "Caulk lines",
  "Tile re-grout",
  "Fence boards",
  "Closet shelving",
  "Garbage disposals",
  "Light fixtures",
  "Baseboards",
  "Door knobs",
  "Mailbox posts",
];

function Marquee() {
  return (
    <section className="border-y border-[color:var(--rule)] bg-[color:var(--paper)]">
      <div className="mx-auto max-w-[1240px] px-5 py-6 md:px-10">
        <p className="text-center text-[11px] font-medium uppercase tracking-[0.32em] text-[color:var(--ink-mute)]">
          A partial list of what gets fixed each week
        </p>
        <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[14px] font-medium text-[color:var(--ink-soft)]">
          {REPAIRS.map((r, i) => (
            <li key={r} className="flex items-center gap-3">
              <span>{r}</span>
              {i !== REPAIRS.length - 1 ? (
                <span className="text-[color:var(--rule-strong)]">/</span>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Promise() {
  return (
    <section className="border-b border-[color:var(--rule)]">
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-12 px-5 py-28 md:grid-cols-12 md:px-10 md:py-40">
        <div className="md:col-span-5">
          <p className="text-[12px] font-semibold uppercase tracking-[0.28em] text-[color:var(--steel)]">
            01 / The promise
          </p>
          <h2 className="mt-6 font-display text-[clamp(2.6rem,5.5vw,4.4rem)] font-light leading-[0.98] tracking-[-0.02em]">
            One <span className="italic font-medium">person</span>.
            <br />
            One <span className="italic font-medium">truck</span>.
            <br />
            One <span className="font-extrabold">phone number</span>.
          </h2>
        </div>
        <div className="md:col-span-7 md:pl-10 md:border-l md:border-[color:var(--rule)]">
          <p className="text-[clamp(1.1rem,1.4vw,1.25rem)] leading-[1.65] text-[color:var(--ink-soft)]">
            Lenco&rsquo;s isn&rsquo;t a franchise. It isn&rsquo;t a dispatch
            board. There&rsquo;s no call centre, no booking platform that
            farms your job out to whoever&rsquo;s closest. It&rsquo;s one
            owner, one schedule, one set of standards &mdash; the same
            repairman who answered the phone is the one who shows up at the
            door.
          </p>
          <p className="mt-7 text-[clamp(1.1rem,1.4vw,1.25rem)] leading-[1.65] text-[color:var(--ink-soft)]">
            That model is unusual now. It&rsquo;s also why the reviews are
            quiet, consistent, and unanimously five stars.
          </p>
        </div>
      </div>
    </section>
  );
}

const SERVICES = [
  {
    n: "01",
    h: "Indoor repair",
    body: "Doors that won&rsquo;t latch. Cabinet hinges that won&rsquo;t hold. Drywall holes from the last move. Caulk that&rsquo;s gone brown. The list of small interior repairs that quietly accumulates between bigger jobs.",
  },
  {
    n: "02",
    h: "Plumbing fixtures",
    body: "Faucet replacements. Garbage disposals that hum but won&rsquo;t turn. P-traps under the sink. Toilet flappers, fill valves, and the wax ring nobody volunteers for. Diagnosis first, parts only when they&rsquo;re needed.",
  },
  {
    n: "03",
    h: "Outdoor + fence",
    body: "Fence boards that came off in last winter&rsquo;s wind. Gate hinges that sag. Mailbox posts. Hose bibs. Outdoor lights. The Elk Grove summer is hard on wood and metal &mdash; this is the maintenance that keeps the rest of the yard looking intentional.",
  },
  {
    n: "04",
    h: "Light upgrades",
    body: "Ceiling fans hung straight. Vanity lights swapped without scuffed walls. Closet sensors. Smart doorbells installed correctly. The small upgrades that should take an afternoon, not a weekend of figuring it out.",
  },
];

function Services() {
  return (
    <section id="work" className="border-b border-[color:var(--rule)] bg-[color:var(--paper)]">
      <div className="mx-auto max-w-[1240px] px-5 py-28 md:px-10 md:py-40">
        <header className="grid grid-cols-1 items-end gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="text-[12px] font-semibold uppercase tracking-[0.28em] text-[color:var(--steel)]">
              02 / The work
            </p>
            <h2 className="mt-6 font-display text-[clamp(2.6rem,5.5vw,4.4rem)] font-light leading-[1] tracking-[-0.02em]">
              Mostly small jobs.
              <br />
              Done well.
            </h2>
          </div>
          <p className="text-[color:var(--ink-soft)] md:col-span-5">
            Lenco&rsquo;s exists for the punch list. The single visit that
            takes care of seven things at once instead of three appointments
            with three different specialists.
          </p>
        </header>
        <div className="mt-20 grid grid-cols-1 gap-y-16 md:grid-cols-2 md:gap-x-16 md:gap-y-20">
          {SERVICES.map((s) => (
            <article key={s.n}>
              <div className="flex items-baseline gap-5">
                <span className="font-display text-[15px] font-semibold tracking-[0.18em] text-[color:var(--steel)]">
                  {s.n}
                </span>
                <h3 className="font-display text-[clamp(1.6rem,2.4vw,2.2rem)] font-medium leading-[1.1] tracking-[-0.015em]">
                  {s.h}
                </h3>
              </div>
              <p
                className="mt-5 max-w-[55ch] text-[16px] leading-[1.65] text-[color:var(--ink-soft)]"
                dangerouslySetInnerHTML={{ __html: s.body }}
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  {
    n: "01",
    h: "Call or text the list",
    b: "Send everything you can think of, even if some items feel small. Lenco&rsquo;s prefers a single visit over multiple trip charges.",
  },
  {
    n: "02",
    h: "Same-week site walk",
    b: "Most non-urgent visits get a same-week walk-through. We see what&rsquo;s actually wrong vs. what looks wrong from across the room.",
  },
  {
    n: "03",
    h: "Flat written quote",
    b: "Each item is priced before any work begins. No hourly clock running, no surprise change orders.",
  },
  {
    n: "04",
    h: "One visit, the whole list",
    b: "Indoor and outdoor work happens in the same trip whenever possible. Fewer interruptions to your week.",
  },
  {
    n: "05",
    h: "Walk-back, then pay",
    b: "Each repair gets shown to you before the truck leaves. Pay only after sign-off &mdash; not before.",
  },
];

function ProcessSteps() {
  return (
    <section id="how" className="border-b border-[color:var(--rule)]">
      <div className="mx-auto max-w-[1240px] px-5 py-28 md:px-10 md:py-40">
        <header className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-[12px] font-semibold uppercase tracking-[0.28em] text-[color:var(--steel)]">
              03 / How it works
            </p>
            <h2 className="mt-6 font-display text-[clamp(2.6rem,5.5vw,4.4rem)] font-light leading-[1] tracking-[-0.02em]">
              Five steps.
              <br />
              <span className="italic font-medium">No surprises.</span>
            </h2>
          </div>
        </header>
        <ol className="mt-14 divide-y divide-[color:var(--rule)] border-y border-[color:var(--rule)]">
          {STEPS.map((s) => (
            <li
              key={s.n}
              className="grid grid-cols-1 gap-6 py-10 md:grid-cols-12 md:gap-8 md:py-12"
            >
              <span className="font-display text-[clamp(2.6rem,5vw,3.6rem)] font-extralight leading-none text-[color:var(--steel)] md:col-span-2">
                {s.n}
              </span>
              <h3 className="font-display text-[clamp(1.5rem,2vw,1.95rem)] font-medium leading-[1.1] tracking-[-0.015em] md:col-span-4">
                {s.h}
              </h3>
              <p
                className="text-[16px] leading-[1.65] text-[color:var(--ink-soft)] md:col-span-6"
                dangerouslySetInnerHTML={{ __html: s.b }}
              />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function PullQuote() {
  return (
    <section className="border-b border-[color:var(--rule)] bg-[color:var(--night)] text-[color:var(--bg)]">
      <div className="mx-auto max-w-[1100px] px-5 py-28 text-center md:px-10 md:py-40">
        <p className="text-[12px] font-semibold uppercase tracking-[0.32em] text-[color:var(--steel-bright)]">
          What 11 reviewers keep saying
        </p>
        <blockquote className="mt-12 font-display text-[clamp(2rem,4.4vw,3.6rem)] font-light leading-[1.15] tracking-[-0.02em]">
          &ldquo;Showed up <em className="font-medium">when he said</em>, did
          exactly the work, didn&rsquo;t leave a trace.{" "}
          <span className="font-extrabold">Five stars feels low.</span>&rdquo;
        </blockquote>
        <footer className="mt-12 flex items-center justify-center gap-4 text-[12px] uppercase tracking-[0.28em] text-[color:var(--bg)]/60">
          <span>5.0★ across 11 reviews</span>
          <span aria-hidden>·</span>
          <span>Yelp · Google · Nextdoor</span>
        </footer>
      </div>
    </section>
  );
}

function Standards() {
  return (
    <section className="border-b border-[color:var(--rule)]">
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-14 px-5 py-28 md:grid-cols-12 md:px-10 md:py-40">
        <div className="md:col-span-4">
          <p className="text-[12px] font-semibold uppercase tracking-[0.28em] text-[color:var(--steel)]">
            04 / Standards
          </p>
          <h2 className="mt-6 font-display text-[clamp(2.4rem,4.5vw,3.8rem)] font-light leading-[1] tracking-[-0.02em]">
            Quiet rules
            <br />
            we don&rsquo;t bend.
          </h2>
          <p className="mt-7 max-w-[34ch] text-[15px] leading-[1.65] text-[color:var(--ink-soft)]">
            Most of these never come up in a sales pitch. They&rsquo;re what
            keeps the reviews five stars.
          </p>
        </div>
        <ul className="md:col-span-8 grid grid-cols-1 gap-y-10 sm:grid-cols-2 md:gap-x-10">
          {[
            {
              t: "Show up when we said",
              b: "If the visit is at 10:00 you don&rsquo;t hear from us at 11:30. Same-day text confirmations the day before each appointment.",
            },
            {
              t: "Quote before work",
              b: "No work begins without a written, line-item quote. No hourly clock. No surprise change orders.",
            },
            {
              t: "Clean exit",
              b: "Sawdust, drywall powder, paint flecks &mdash; gone before the truck leaves. The repair shouldn&rsquo;t leave a trace except itself.",
            },
            {
              t: "If it&rsquo;s out of scope, we say so",
              b: "If a job legally needs a contractor we aren&rsquo;t licensed for, we&rsquo;ll tell you on the walk-through and refer you to someone honest.",
            },
            {
              t: "30-day walk-back",
              b: "If something we touched stops working in 30 days because of how it was installed, we come back. No clock, no charge.",
            },
            {
              t: "Cash, check, or card",
              b: "After walk-back, not before. The deposit conversation has never come up here, and won&rsquo;t.",
            },
          ].map((it) => (
            <li key={it.t}>
              <h3 className="font-display text-[1.25rem] font-semibold leading-tight tracking-[-0.01em]">
                {it.t}
              </h3>
              <p
                className="mt-3 text-[15.5px] leading-[1.65] text-[color:var(--ink-soft)]"
                dangerouslySetInnerHTML={{ __html: it.b }}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const FAQ = [
  {
    q: "What areas do you serve?",
    a: "Elk Grove primarily, with the surrounding Sacramento metro on a case-by-case basis. If you&rsquo;re uncertain whether you&rsquo;re in range, call (916) 668-9272.",
  },
  {
    q: "Do you give free estimates?",
    a: "Yes for most jobs. Send your repair list and we&rsquo;ll set a walk-through. The walk-through is free; the quote is in writing before any work starts.",
  },
  {
    q: "Are you really open seven days?",
    a: "Yes. Mon&ndash;Fri 8&nbsp;AM&ndash;8&nbsp;PM, Sat&ndash;Sun 10&nbsp;AM&ndash;4&nbsp;PM. Calls during off hours go to voicemail and are returned the same day.",
  },
  {
    q: "How big a job will you take?",
    a: "Lenco&rsquo;s is owner-operated &mdash; we&rsquo;re built for repairs and small upgrades. Single-day jobs and short multi-day jobs. If something is bigger than this model can handle well, we&rsquo;ll tell you and point you somewhere honest.",
  },
  {
    q: "Will you fix something another contractor installed wrong?",
    a: "Often, yes. We&rsquo;ll bring it up to standard and document what changed so you have a paper trail.",
  },
  {
    q: "How does payment work?",
    a: "Cash, check, or major card &mdash; after the walk-back, never before. No deposits, no app, no contracts.",
  },
];

function Faq() {
  return (
    <section id="faq" className="border-b border-[color:var(--rule)] bg-[color:var(--paper)]">
      <div className="mx-auto max-w-[1240px] px-5 py-28 md:px-10 md:py-40">
        <header className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-[12px] font-semibold uppercase tracking-[0.28em] text-[color:var(--steel)]">
              05 / Before the call
            </p>
            <h2 className="mt-6 font-display text-[clamp(2.4rem,4.5vw,3.8rem)] font-light leading-[1] tracking-[-0.02em]">
              The questions <br />
              that come up <em className="font-medium">first.</em>
            </h2>
          </div>
        </header>
        <dl className="mt-14 grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2">
          {FAQ.map((f) => (
            <div key={f.q}>
              <dt className="font-display text-[1.18rem] font-semibold leading-tight tracking-[-0.01em] text-[color:var(--ink)]">
                {f.q}
              </dt>
              <dd
                className="mt-4 max-w-[52ch] text-[15.5px] leading-[1.65] text-[color:var(--ink-soft)]"
                dangerouslySetInnerHTML={{ __html: f.a }}
              />
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

const HOURS = [
  { d: "Monday", h: "8:00 AM — 8:00 PM" },
  { d: "Tuesday", h: "8:00 AM — 8:00 PM" },
  { d: "Wednesday", h: "8:00 AM — 8:00 PM" },
  { d: "Thursday", h: "8:00 AM — 8:00 PM" },
  { d: "Friday", h: "8:00 AM — 8:00 PM" },
  { d: "Saturday", h: "10:00 AM — 4:00 PM" },
  { d: "Sunday", h: "10:00 AM — 4:00 PM" },
];

function Hours() {
  return (
    <section id="hours" className="border-b border-[color:var(--rule)]">
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-12 px-5 py-28 md:grid-cols-12 md:px-10 md:py-36">
        <div className="md:col-span-5">
          <p className="text-[12px] font-semibold uppercase tracking-[0.28em] text-[color:var(--steel)]">
            06 / Hours
          </p>
          <h2 className="mt-6 font-display text-[clamp(2.4rem,4.5vw,3.6rem)] font-light leading-[1] tracking-[-0.02em]">
            Open all seven.
            <br />
            <span className="italic font-medium text-[color:var(--ink-soft)]">
              Late on weekdays.
            </span>
          </h2>
          <p className="mt-7 max-w-[40ch] text-[15.5px] leading-[1.65] text-[color:var(--ink-soft)]">
            Late opening means we can come after work without you taking a
            day off. Weekend slots are limited and tend to fill on Mondays.
          </p>
        </div>
        <ul className="md:col-span-7 md:pl-10 md:border-l md:border-[color:var(--rule)]">
          {HOURS.map((row) => (
            <li
              key={row.d}
              className="flex items-baseline justify-between border-b border-[color:var(--rule)] py-4 last:border-b-0"
            >
              <span className="font-display text-[15px] font-semibold uppercase tracking-[0.18em] text-[color:var(--ink)]">
                {row.d}
              </span>
              <span className="font-display text-[16px] tabular-nums text-[color:var(--ink-soft)]">
                {row.h}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="border-b border-[color:var(--rule)] bg-[color:var(--ink)] text-[color:var(--bg)]">
      <div className="mx-auto max-w-[1240px] px-5 py-28 md:px-10 md:py-44 text-center">
        <p className="text-[12px] font-semibold uppercase tracking-[0.32em] text-[color:var(--steel-bright)]">
          07 / The call
        </p>
        <h2 className="mt-7 font-display text-[clamp(3rem,7vw,6.4rem)] font-extralight leading-[0.94] tracking-[-0.03em]">
          Send the list.
          <br />
          <span className="font-extrabold">We&rsquo;ll handle it.</span>
        </h2>
        <a
          href={`tel:${TEL}`}
          className="mt-14 inline-block font-display text-[clamp(3rem,8vw,6.6rem)] font-extralight tracking-[-0.03em] tabular-nums text-[color:var(--bg)] hover:text-[color:var(--steel-bright)]"
        >
          (916) 668-9272
        </a>
        <div className="mx-auto mt-12 grid max-w-[860px] grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-3">
          <a
            href={`tel:${TEL}`}
            className="rounded-2xl border border-[color:var(--bg)]/15 bg-[color:var(--bg)]/5 p-6 text-left hover:border-[color:var(--steel-bright)]"
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[color:var(--bg)]/55">
              Phone
            </p>
            <p className="mt-2 font-display text-[18px] font-medium tabular-nums">
              {PHONE}
            </p>
          </a>
          <a
            href={MAPS}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl border border-[color:var(--bg)]/15 bg-[color:var(--bg)]/5 p-6 text-left hover:border-[color:var(--steel-bright)]"
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[color:var(--bg)]/55">
              Service area
            </p>
            <p className="mt-2 font-display text-[18px] font-medium leading-tight">
              Elk Grove
              <br />
              <span className="text-[color:var(--bg)]/65">+ Sacramento metro</span>
            </p>
          </a>
          <div className="rounded-2xl border border-[color:var(--bg)]/15 bg-[color:var(--bg)]/5 p-6 text-left">
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[color:var(--bg)]/55">
              Open
            </p>
            <p className="mt-2 font-display text-[18px] font-medium leading-tight">
              Seven days
              <br />
              <span className="text-[color:var(--bg)]/65">8 AM &mdash; 8 PM weekdays</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[color:var(--paper)]">
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-10 px-5 py-16 md:grid-cols-12 md:px-10">
        <div className="md:col-span-5">
          <p className="font-display text-[1.5rem] font-extrabold tracking-[-0.02em]">
            Lenco&rsquo;s Handyman & Home Repair
          </p>
          <p className="mt-3 max-w-[36ch] text-[14px] leading-[1.6] text-[color:var(--ink-soft)]">
            A small, owner-operated repair business serving Elk Grove and the
            surrounding Sacramento metro.
          </p>
        </div>
        <div className="md:col-span-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[color:var(--ink-mute)]">
            Direct
          </p>
          <ul className="mt-4 space-y-1.5 text-[14px] text-[color:var(--ink)]">
            <li>
              <a className="hover:text-[color:var(--steel)]" href={`tel:${TEL}`}>
                {PHONE}
              </a>
            </li>
            <li className="text-[color:var(--ink-soft)]">{ADDR}</li>
          </ul>
        </div>
        <div className="md:col-span-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[color:var(--ink-mute)]">
            Listed at
          </p>
          <ul className="mt-4 space-y-1.5 text-[14px]">
            <li>
              <a
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[color:var(--steel)]"
                href="https://m.yelp.com/biz/lencos-handyman-and-home-repair-services-elk-grove/"
              >
                Yelp profile
              </a>
            </li>
            <li>
              <a
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[color:var(--steel)]"
                href="https://nextdoor.com/pages/lencos-handyman-home-repair-services-elk-grove-ca/"
              >
                Nextdoor profile
              </a>
            </li>
            <li>
              <a
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[color:var(--steel)]"
                href="https://www.chamberofcommerce.com/business-directory/california/elk-grove/handyman/43335513-lenco-s-handyman-home-repair-services"
              >
                Elk Grove Chamber
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[color:var(--rule)]">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-3 px-5 py-6 md:px-10">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[color:var(--ink-mute)]">
            © {new Date().getFullYear()} Lenco&rsquo;s · Elk Grove, CA
          </p>
          <p className="text-[11px] uppercase tracking-[0.3em] text-[color:var(--ink-mute)]">
            Owner-operated · Open seven days
          </p>
        </div>
      </div>
    </footer>
  );
}

function PhoneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width={14}
      height={14}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.69 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.33 1.85.56 2.81.69A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}
