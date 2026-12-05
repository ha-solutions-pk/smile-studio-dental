import {
  ShieldCheckIcon,
  UserGroupIcon,
  SparklesIcon,
  StarIcon,
  PuzzlePieceIcon,
  ScissorsIcon,
  SunIcon,
  CheckCircleIcon,
  PhoneIcon,
  MapPinIcon,
  ClockIcon,
  ChatBubbleLeftRightIcon,
  HeartIcon,
} from "@heroicons/react/24/outline";
import {
  clinic,
  hoursNote,
  serviceGroups,
  faqs,
  heroImage,
  operatoryImage,
} from "@/lib/content";
import { BookForm } from "@/components/BookForm";
import { Reveal } from "@/components/Reveal";
import { Stats } from "@/components/Stats";

const GROUP_ICONS = [
  ShieldCheckIcon,
  PuzzlePieceIcon,
  SparklesIcon,
  HeartIcon,
  SunIcon,
  StarIcon,
  SparklesIcon,
];

function SectionHeading({
  title,
  intro,
}: {
  title: string;
  intro?: string;
}) {
  return (
    <div className="max-w-2xl">
      <span className="studio-mark mb-4" aria-hidden="true" />
      <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-ink md:text-4xl">
        {title}
      </h2>
      {intro && <p className="mt-3 text-lg leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}

export default function HomePage() {
  const featured = serviceGroups.filter((g) => g.image);
  const rest = serviceGroups.filter((g) => !g.image);

  return (
    <div id="top">
      {/* ---------- HERO (editorial, photo-framed) ---------- */}
      <section
        className="relative overflow-hidden bg-gradient-to-br from-cobalt-50 via-paper to-tint"
        aria-labelledby="hero-heading"
      >
        <div className="container-responsive py-10 md:py-20">
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
            <div>
              <p className="inline-flex animate-hero items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-cobalt-800 shadow-sm">
                <span className="text-gold" aria-hidden="true">
                  ★★★★★
                </span>
                {clinic.rating} out of 5 · {clinic.reviewCount} Google reviews
              </p>
              <h1
                id="hero-heading"
                className="mt-5 animate-hero animate-hero-delay-1 text-balance font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink md:text-5xl lg:text-[3.4rem]"
              >
                A studio for your smile.
              </h1>
              <div className="mt-6 animate-hero-photo animate-hero-delay-2 md:hidden">
                <div className="studio-frame">
                  <img
                    src={heroImage.src}
                    alt={heroImage.alt}
                    width={1600}
                    height={1067}
                    fetchPriority="high"
                    className="relative h-auto w-full rounded-2xl shadow-xl"
                  />
                </div>
              </div>
              <p className="mt-5 animate-hero animate-hero-delay-2 max-w-prose text-lg leading-relaxed text-muted">
                The Smile Studio Dental Clinic in DHA Phase 3, Lahore —
                dental implants, Invisalign and braces, cosmetic dentistry,
                emergency care, scaling, crowns and veneers from Dr. Ayesha
                Irfan and Dr. Sahibzada Shoaib Masood. Rated 4.7 out of 5 by{" "}
                {clinic.reviewCount} patients on Google.
              </p>
              <div className="mt-7 flex animate-hero animate-hero-delay-3 flex-col gap-3 sm:flex-row">
                <a
                  href={clinic.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-7 py-3 font-bold text-white shadow-lg shadow-accent/30 transition duration-300 hover:-translate-y-0.5 hover:bg-accent-dark hover:shadow-xl"
                >
                  <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
                  WhatsApp to book
                </a>
                <a
                  href={`tel:${clinic.phoneTel}`}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-cobalt-800 px-7 py-3 font-bold text-cobalt-800 transition duration-300 hover:-translate-y-0.5 hover:bg-cobalt-50"
                >
                  <PhoneIcon className="h-5 w-5" aria-hidden="true" />
                  Call {clinic.phoneDisplay}
                </a>
              </div>
              <div className="mt-8 flex animate-hero animate-hero-delay-4 flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-muted">
                <span className="flex items-center gap-2">
                  <CheckCircleIcon className="h-5 w-5 text-cobalt-600" aria-hidden="true" />
                  {clinic.reviewCount} Google reviews
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircleIcon className="h-5 w-5 text-cobalt-600" aria-hidden="true" />
                  33 years of practice, both doctors
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircleIcon className="h-5 w-5 text-cobalt-600" aria-hidden="true" />
                  Open Mon–Sat, 2–10 PM
                </span>
              </div>
            </div>
            <div className="relative hidden animate-hero-photo animate-hero-delay-2 md:block">
              <div className="studio-frame">
                <img
                  src={heroImage.src}
                  alt={heroImage.alt}
                  width={1600}
                  height={1067}
                  fetchPriority="high"
                  className="relative h-[480px] w-full rounded-2xl object-cover shadow-2xl"
                />
              </div>
              <div className="absolute -bottom-5 -left-5 rounded-2xl bg-white px-5 py-4 shadow-xl">
                <p className="flex items-center gap-1.5 text-lg font-extrabold text-ink">
                  <StarIcon className="h-5 w-5 fill-gold text-gold" aria-hidden="true" />
                  {clinic.rating} / 5
                </p>
                <p className="text-sm text-muted">
                  {clinic.reviewCount} patient reviews
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- STATS — animated counters, verified numbers only ---------- */}
      <Stats />

      {/* ---------- MEET THE DOCTORS ---------- */}
      <section className="py-16 md:py-24" aria-labelledby="doctor-heading">
        <div className="container-responsive">
          <Reveal>
            <SectionHeading
              title="Meet the doctors"
              intro="Dr. Ayesha Irfan — BDS, 17 years of practice — and Dr. Sahibzada Shoaib Masood — RDS, MDS, 16 years. Two experienced dentists, one studio, both looking after this DHA Phase 3 practice."
            />
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[clinic.doctors.lead, clinic.doctors.partner].map((doc, i) => (
              <Reveal key={doc.name} delay={i as 0 | 1} variant={i === 0 ? "left" : "right"}>
                <article className="flex h-full flex-col rounded-2xl border border-cobalt-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8">
                  <span className="flex h-16 w-16 items-center justify-center rounded-xl bg-cobalt-800 font-display text-2xl font-bold text-white">
                    {doc.initials}
                  </span>
                  <h3 id={i === 0 ? "doctor-heading" : undefined} className="mt-5 font-display text-2xl font-bold text-ink">
                    {doc.name}
                  </h3>
                  <p className="mt-1 font-semibold text-cobalt-700">{doc.title}</p>
                  <p className="mt-3 text-lg leading-relaxed text-muted">{doc.bio}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- SERVICES ---------- */}
      <section id="services" className="scroll-mt-24 border-t border-cobalt-100 bg-cobalt-50/60 py-16 md:py-24" aria-labelledby="services-heading">
        <div className="container-responsive">
          <Reveal>
            <SectionHeading
              title="Implants, Invisalign, whitening — all in one studio"
              intro="From a dental implant to a simple cleaning — the treatments patients here actually come in for, done by doctors with 33 years of practice between them."
            />
          </Reveal>

          {/* Featured services — photo-topped cards */}
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {featured.map((group, i) => {
              const Icon = GROUP_ICONS[serviceGroups.indexOf(group)];
              return (
                <Reveal key={group.title} delay={(i % 3) as 0 | 1 | 2}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <div className="overflow-hidden">
                      <img
                        src={group.image}
                        alt={group.imageAlt ?? ""}
                        width={1600}
                        height={1067}
                        loading="lazy"
                        className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-cobalt-50 text-cobalt-700">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 font-display text-2xl font-bold text-ink">
                        {group.title}
                      </h3>
                      <p className="mt-2 flex-1 leading-relaxed text-muted">{group.blurb}</p>
                      <ul className="mt-4 space-y-1.5">
                        {group.items.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-[0.95rem] text-ink">
                            <CheckCircleIcon
                              className="mt-0.5 h-5 w-5 shrink-0 text-cobalt-600"
                              aria-hidden="true"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                      <a
                        href={clinic.whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-5 inline-flex min-h-11 items-center font-bold text-cobalt-800 underline-offset-4 hover:underline"
                      >
                        WhatsApp to book
                      </a>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {/* Remaining services — compact cards */}
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {rest.map((group, i) => {
              const Icon = GROUP_ICONS[serviceGroups.indexOf(group)];
              return (
                <Reveal key={group.title} delay={(i % 3) as 0 | 1 | 2}>
                  <article className="group h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-cobalt-50 text-cobalt-700">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-xl font-bold text-ink">
                      {group.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-muted">{group.blurb}</p>
                    <ul className="mt-4 space-y-1.5">
                      {group.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-[0.95rem] text-ink">
                          <CheckCircleIcon
                            className="mt-0.5 h-5 w-5 shrink-0 text-cobalt-600"
                            aria-hidden="true"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- WHY US (dark band) ---------- */}
      <section id="why" className="scroll-mt-24 bg-cobalt-900 py-16 md:py-24" aria-labelledby="why-heading">
        <div className="container-responsive grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal variant="left">
            <div>
              <span className="studio-mark mb-4" aria-hidden="true" />
              <h2 id="why-heading" className="font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
                A studio, not a waiting room.
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-cobalt-100">
                A studio means care taken over the details — the shape of a
                veneer, the shade of a crown, the way a treatment is
                explained before it begins. Two doctors with 33 years of
                practice between them, and a clinic patients rate 4.7 out of
                5 on Google.
              </p>
              <a
                href={clinic.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-7 py-3 font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-accent-dark"
              >
                <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
                WhatsApp to book
              </a>
              <div className="mt-8 overflow-hidden rounded-2xl shadow-xl">
                <img
                  src={operatoryImage.src}
                  alt={operatoryImage.alt}
                  width={1600}
                  height={1067}
                  loading="lazy"
                  className="h-56 w-full object-cover"
                />
              </div>
            </div>
          </Reveal>
          <ul className="space-y-5">
              {[
                {
                  title: "33 years of practice, both doctors",
                  body: "Dr. Ayesha Irfan — BDS, 17 years — and Dr. Sahibzada Shoaib Masood — RDS, MDS, 16 years. Experience you can lean on, for routine care and for complex work.",
                },
                {
                  title: "Everything explained first",
                  body: "Diagnosis, treatment and next steps — explained in plain words before anything is done, so you always know what is going on and why.",
                },
                {
                  title: "Specialist care in-house",
                  body: "Implants and orthodontics from Dr. Shoaib Masood, everyday dentistry from Dr. Ayesha Irfan — no referral out for the work patients here actually need.",
                },
                {
                  title: "Rated 4.7 by patients on Google",
                  body: "4.7 out of 5 across 29 Google reviews — the patients' own verdict on the clinic, not the clinic's own words.",
                },
              ].map((item, i) => (
                <Reveal key={item.title} delay={(i % 3) as 0 | 1 | 2 | 3}>
                  <li className="flex gap-4">
                    <CheckCircleIcon
                      className="mt-1 h-6 w-6 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-bold text-white">{item.title}</p>
                      <p className="mt-1 leading-relaxed text-cobalt-100">{item.body}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>
        </div>
      </section>

      {/* ---------- RATING — summary only, no invented quotes ---------- */}
      <section id="rating" className="scroll-mt-24 py-16 md:py-24" aria-labelledby="rating-heading">
        <div className="container-responsive">
          <Reveal>
            <div className="grid items-center gap-8 rounded-2xl border border-cobalt-100 bg-white p-8 shadow-sm md:grid-cols-[auto_1fr_auto] md:p-12">
              <div>
                <p className="flex items-center gap-2 font-display text-5xl font-bold text-ink md:text-6xl">
                  <StarIcon className="h-10 w-10 fill-gold text-gold" aria-hidden="true" />
                  {clinic.rating}
                </p>
                <p className="mt-2 text-sm font-semibold text-muted">
                  out of 5 · {clinic.reviewCount} Google reviews
                </p>
              </div>
              <div>
                <h2 id="rating-heading" className="font-display text-2xl font-bold text-ink md:text-3xl">
                  Rated 4.7 by patients on Google
                </h2>
                <p className="mt-2 max-w-prose leading-relaxed text-muted">
                  That is the patients&apos; own verdict — 29 Google reviews,
                  averaging 4.7 out of 5. Read them in full on Google Maps
                  before you book.
                </p>
              </div>
              <a
                href={clinic.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-cobalt-800 px-6 py-3 font-bold text-cobalt-800 transition duration-300 hover:-translate-y-0.5 hover:bg-cobalt-50"
              >
                <StarIcon className="h-5 w-5" aria-hidden="true" />
                Read the reviews
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- FEES ---------- */}
      <section id="fees" className="scroll-mt-24 border-t border-cobalt-100 bg-cobalt-50/60 py-16 md:py-24" aria-labelledby="fees-heading">
        <div className="container-responsive grid gap-10 lg:grid-cols-2">
          <div>
            <Reveal>
              <SectionHeading
                title="Fees, explained plainly"
                intro="No hidden charges, no surprises at the desk. We will tell you your price before any work begins."
              />
            </Reveal>
            <p className="mt-5 leading-relaxed text-muted">
              Every mouth is different, so there is no one price list that
              fits everyone. Call or WhatsApp us, tell us what you need, and
              we will give you a clear price before you book.
            </p>
            <a
              href={clinic.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-cobalt-800 px-6 py-3 font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-cobalt-900"
            >
              <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
              Ask about fees — {clinic.phoneDisplay}
            </a>
          </div>
          <Reveal variant="right">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8">
              <h3 className="font-display text-xl font-bold text-ink">Before any work starts, we tell you</h3>
              <ul className="mt-4 space-y-3">
                {[
                  "What it will cost — in full, before we begin",
                  "How many visits it will take",
                  "What to expect during and after treatment",
                  "What you can do at home to keep it fixed",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-muted">
                    <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-cobalt-600" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm leading-relaxed text-muted">
                For longer treatments like braces and implants, ask us about
                payment plans when you book.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- NEW PATIENTS ---------- */}
      <section className="py-16 md:py-24" aria-labelledby="new-heading">
        <div className="container-responsive grid gap-10 lg:grid-cols-2">
          <div>
            <Reveal>
              <SectionHeading
                title="New here? Your first visit, step by step"
                intro="Three simple steps — and you will know exactly what to expect before you walk in."
              />
            </Reveal>
            <ol className="mt-8 space-y-6">
              {[
                {
                  title: "WhatsApp or call",
                  body: "Tell us what you need — a cleaning, a toothache, an implant, or just a check-up. We will offer you the nearest times.",
                },
                {
                  title: "We confirm your time",
                  body: "We call you back to confirm, and tell you what to bring and what it will cost.",
                },
                {
                  title: "First visit: exam, X-rays, plan",
                  body: "A cleaning and exam, X-rays if needed, and a plain-English plan for anything we find — explained before anything is done.",
                },
              ].map((step, i) => (
                <Reveal key={step.title} delay={(i % 3) as 0 | 1 | 2 | 3}>
                  <li className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cobalt-800 text-lg font-extrabold text-white">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-bold text-ink">{step.title}</p>
                      <p className="mt-1 leading-relaxed text-muted">{step.body}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
          <Reveal variant="right">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8">
              <h3 className="font-display text-xl font-bold text-ink">What to bring</h3>
              <ul className="mt-4 space-y-3">
                {[
                  "Your photo ID",
                  "A list of medicines you take",
                  "Your last dental X-rays, if you have them",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-muted">
                    <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-cobalt-600" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm leading-relaxed text-muted">
                First time at the dentist in a while? Tell us when you book —
                the team is used to nervous patients, and takes it slowly.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- BOOK ---------- */}
      <section id="book" className="scroll-mt-24 border-y border-cobalt-100 bg-cobalt-50 py-16 md:py-24" aria-labelledby="book-heading">
        <div className="container-responsive grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <Reveal variant="left">
            <div>
              <Reveal>
                <SectionHeading
                  title="Book a visit"
                  intro="Fill in the form and it lands directly in the clinic's WhatsApp — no waiting for a call-back, no email queue. Prefer to talk now? WhatsApp or call us directly."
                />
              </Reveal>
              <p className="mt-6 flex items-center gap-3 text-lg font-bold text-cobalt-800">
                <ChatBubbleLeftRightIcon className="h-6 w-6" aria-hidden="true" />
                <a href={clinic.whatsappUrl} target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">
                  WhatsApp {clinic.phoneDisplay}
                </a>
              </p>
              <p className="mt-3 flex items-center gap-3 text-lg font-bold text-cobalt-800">
                <PhoneIcon className="h-6 w-6" aria-hidden="true" />
                <a href={`tel:${clinic.phoneTel}`} className="underline-offset-4 hover:underline">
                  {clinic.phoneDisplay}
                </a>
              </p>
              <p className="mt-3 flex items-start gap-3 text-muted">
                <ClockIcon className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
                {hoursNote}
              </p>
              <p className="mt-3 flex items-start gap-3 text-muted">
                <MapPinIcon className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
                {clinic.address}
              </p>
            </div>
          </Reveal>
          <Reveal variant="right">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8">
              <BookForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section id="faq" className="scroll-mt-24 py-16 md:py-24" aria-labelledby="faq-heading">
        <div className="container-responsive max-w-3xl">
          <Reveal>
            <SectionHeading
              title="Questions patients ask"
              intro="Answers from the practice's public information. Anything else — call or WhatsApp and ask."
            />
          </Reveal>
          <div className="mt-8">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={(i % 2) as 0 | 1}>
                <details className="group border-t border-slate-200 py-5 last:border-b">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold text-ink marker:hidden [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="text-2xl font-normal text-muted transition-transform group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-prose leading-relaxed text-muted">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- VISIT ---------- */}
      <section id="visit" className="scroll-mt-24 border-t border-slate-200 py-16 md:py-24" aria-labelledby="visit-heading">
        <div className="container-responsive grid gap-10 md:grid-cols-2">
          <Reveal variant="left">
            <div>
              <Reveal>
                <SectionHeading
                  title="Visit us"
                  intro="276, Y-Block, Sector Y, DHA Phase 3, Lahore."
                />
              </Reveal>
              <dl className="mt-8 space-y-4">
                <div className="flex justify-between gap-4 border-b border-slate-200 pb-3">
                  <dt className="font-bold text-ink">Monday – Saturday</dt>
                  <dd className="text-right text-muted">2:00 – 10:00 PM</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-slate-200 pb-3">
                  <dt className="font-bold text-ink">Sunday</dt>
                  <dd className="text-right text-muted">Call or WhatsApp for today&apos;s timings</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-slate-200 pb-3">
                  <dt className="font-bold text-ink">Phone / WhatsApp</dt>
                  <dd className="text-right font-semibold tabular-nums text-ink">{clinic.phoneDisplay}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-slate-200 pb-3">
                  <dt className="font-bold text-ink">Landline</dt>
                  <dd className="text-right font-semibold tabular-nums text-ink">{clinic.landlineDisplay}</dd>
                </div>
              </dl>
            </div>
          </Reveal>
          <Reveal variant="right">
            <div className="rounded-2xl bg-cobalt-800 p-6 text-white shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-2xl sm:p-8">
              <h3 className="font-display text-xl font-bold">Getting here</h3>
              <p className="mt-3 leading-relaxed text-cobalt-100">
                {clinic.address}. In Y-Block, Sector Y, DHA Phase 3 — call
                or WhatsApp us if you need directions.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={clinic.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-cobalt-900 transition-colors hover:bg-cobalt-50"
                >
                  <MapPinIcon className="h-5 w-5" aria-hidden="true" />
                  Get directions
                </a>
                <a
                  href={clinic.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-white/60 px-6 py-3 font-bold text-white transition-colors hover:bg-white/10"
                >
                  <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
                  WhatsApp us
                </a>
              </div>
              <p className="mt-6 flex items-start gap-2 text-sm leading-relaxed text-cobalt-100">
                <HeartIcon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                WhatsApp {clinic.phoneDisplay} — the fastest way to reach us.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- FINAL CTA ---------- */}
      <section className="bg-cobalt-900 py-16 md:py-20" aria-labelledby="closing-heading">
        <Reveal>
          <div className="container-responsive max-w-3xl text-center md:text-left">
            <h2 id="closing-heading" className="font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
              Ready for a better smile? WhatsApp us.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-cobalt-100 md:mx-0">
              WhatsApp us and we will find a time that suits you. Tell us what
              you need — an implant, Invisalign, whitening, or just a
              check-up — and we will take it from there.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-start">
              <a
                href={clinic.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-7 py-3 font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-accent-dark"
              >
                <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
                WhatsApp {clinic.phoneDisplay}
              </a>
              <a
                href="#book"
                className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-white/60 px-7 py-3 font-bold text-white transition-colors hover:bg-white/10"
              >
                Request an appointment
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
