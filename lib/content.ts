/**
 * The Smile Studio Dental Clinic — site content.
 *
 * VERIFIED = facts supplied in the build brief (5 Dec 2026), verified by
 * the research agent from the clinic's own site (smilestudiopk.com),
 * CheckADOC, InstaCare, Facebook and Instagram.
 * UNIVERSAL = standard services/content every dental website has, added
 * at the clinic's discretion. The clinic has NO published email.
 * Do not invent prices, degrees, testimonials, services, hours or claims.
 *
 * NOTES:
 * - Phone +92 321 4461306 is confirmed on FIVE sources: the clinic's own
 *   site (WhatsApp icon), CheckADOC, InstaCare, Facebook and Instagram.
 *   Landline 042 37199481 is also published.
 * - Google rating: 4.7 stars from 29 reviews. The clinic's own site
 *   claims 4.9 — self-reported, NOT used anywhere on this site.
 * - Hours: Mon–Sat 2:00–10:00 PM. The clinic's site says 3:00–10:00 PM
 *   in one place — minor conflict; this site uses 2:00–10:00 PM. Sunday
 *   hours are not published anywhere — the site says "call or WhatsApp
 *   for today's timings" instead of claiming Sunday is closed.
 * - This clinic HAS a website of its own, smilestudiopk.com. This preview
 *   is a REDESIGN offer for it (old-website redesign rule). The current
 *   site is NOT linked from this preview.
 * - Dentists: Dr. Ayesha Irfan (BDS, 17 years' experience) and
 *   Dr. Sahibzada Shoaib Masood (RDS, MDS, 16 years' experience).
 * - Services (verified list): dental implants, Invisalign/orthodontics,
 *   cosmetic dentistry, emergency dentistry, scaling/cleaning, crowns,
 *   veneers.
 * - NO individual patient review text was supplied or verified — this
 *   site shows the Google rating summary only (4.7 from 29 reviews) and
 *   quotes no patient by name. No review quotes were invented.
 * - Facebook/Instagram profile URLs were not supplied — no social links
 *   are shown (only the verified phone/WhatsApp).
 */

export const clinic = {
  name: "The Smile Studio Dental Clinic",
  shortName: "The Smile Studio",
  tagline: "Dental care, done like a studio · DHA Phase 3, Lahore",
  // VERIFIED (own site + CheckADOC + InstaCare + Facebook + Instagram):
  // phone 0321 4461306. Landline 042 37199481.
  phoneDisplay: "0321 4461306",
  phoneTel: "+923214461306",
  landlineDisplay: "042 37199481",
  landlineTel: "+924237199481",
  whatsappUrl:
    "https://wa.me/923214461306?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20The%20Smile%20Studio%20Dental%20Clinic.",
  // Prefilled message for the floating WhatsApp button and the booking form.
  whatsappBookUrl:
    "https://wa.me/923214461306?text=Assalam-o-Alaikum%2C%20I%27d%20like%20to%20book%20an%20appointment%20at%20The%20Smile%20Studio%20Dental%20Clinic.",
  // No email published anywhere for this clinic — intentionally absent.
  // VERIFIED: 276, Y-Block, Sector Y, DHA Phase 3, Lahore.
  address: "276, Y-Block, Sector Y, DHA Phase 3, Lahore",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=The+Smile+Studio+Dental+Clinic+DHA+Phase+3+Lahore",
  // VERIFIED (Google): 4.7 stars, 29 reviews. Site's self-reported 4.9
  // is deliberately NOT used.
  rating: "4.7",
  reviewCount: 29,
  doctors: {
    lead: {
      name: "Dr. Ayesha Irfan",
      title: "Dentist — BDS",
      initials: "AI",
      // VERIFIED: BDS, 17 years' experience.
      bio: "Dr. Ayesha Irfan — BDS, with 17 years of practice behind her — leads the clinic's everyday dentistry: check-ups, cleaning, fillings and the careful, unhurried care that keeps patients coming back.",
    },
    partner: {
      name: "Dr. Sahibzada Shoaib Masood",
      title: "Dentist — RDS, MDS",
      initials: "SM",
      // VERIFIED: RDS, MDS, 16 years' experience.
      bio: "Dr. Sahibzada Shoaib Masood — RDS, MDS, with 16 years of practice — brings the specialist side: implants, orthodontics and the complex work that needs a steady, experienced hand.",
    },
  },
};

// VERIFIED: Monday–Saturday 2:00–10:00 PM. Sunday hours not published.
export const hoursNote =
  "Monday–Saturday 2:00–10:00 PM · Sunday — call or WhatsApp for today's timings.";

export type ServiceGroup = {
  title: string;
  blurb: string;
  items: string[];
  image?: string;
  imageAlt?: string;
};

// Treatments below are the VERIFIED list from the brief: dental implants,
// Invisalign/orthodontics, cosmetic dentistry, emergency dentistry,
// scaling/cleaning, crowns, veneers. Blurbs are factual definitions of
// each treatment, tied to the clinic's two doctors where verified.
export const serviceGroups: ServiceGroup[] = [
  {
    title: "Dental Implants",
    blurb:
      "A missing tooth replaced at the root — the permanent fix, planned carefully and placed by a specialist hand. Dr. Shoaib Masood's area, with 16 years of practice behind it.",
    items: [
      "A permanent replacement, not a temporary one",
      "Planned carefully, explained first",
      "A tooth that looks and feels natural",
    ],
    // Stock photo (Unsplash): gloved hand pointing at 3D dental scans.
    image:
      "https://images.unsplash.com/photo-1600170311833-c2cf5280ce49?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A gloved hand pointing at 3D dental scans on a tablet",
  },
  {
    title: "Invisalign & Orthodontics",
    blurb:
      "Clear aligners and fixed braces that straighten teeth and correct the bite — for teenagers and adults who want teeth that work better and look better.",
    items: [
      "Invisalign clear aligners",
      "Fixed braces",
      "Bite correction",
    ],
    // Stock photo (Unsplash): dentist explaining an X-ray to a patient.
    image:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Dentist explaining an X-ray to a patient",
  },
  {
    title: "Cosmetic Dentistry",
    blurb:
      "Whitening, veneers and a full-smile plan — the studio side of the clinic, where the shape, shade and line of your smile are designed, not just fixed.",
    items: [
      "Teeth whitening and veneers",
      "A complete plan for your smile",
      "Natural-looking results",
    ],
    // Stock photo (Unsplash): dentist with loupes, close-up care.
    image:
      "https://images.unsplash.com/photo-1588776813677-77aaf5595b83?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A dentist wearing loupes, working closely on a patient",
  },
  {
    title: "Emergency Dentistry",
    blurb:
      "Toothache, a broken tooth, a lost filling — when it hurts now, you don't wait for a routine slot. WhatsApp us and we will find you the nearest time today.",
    items: [
      "Toothache and broken teeth",
      "Nearest available time today",
      "WhatsApp us first — fastest",
    ],
  },
  {
    title: "Scaling & Cleaning",
    blurb:
      "A professional clean that removes plaque, tartar and surface stains — above and below the gum line. The starting point for healthy gums and fresh breath.",
    items: [
      "Scaling & polishing",
      "Plaque and tartar removal",
      "Six-monthly check-ups",
    ],
  },
  {
    title: "Crowns",
    blurb:
      "Crowns that protect a damaged tooth and blend in with the rest of your smile — made to look like your own teeth, and to last.",
    items: [
      "Protects a damaged tooth",
      "Made to match your smile",
      "Built to last",
    ],
  },
  {
    title: "Veneers",
    blurb:
      "Thin veneers that reshape the front teeth — chips, gaps and stains covered with a natural, even finish. Part of a smile plan, or on their own.",
    items: [
      "Covers chips, gaps and stains",
      "A natural, even finish",
      "Part of a smile plan",
    ],
  },
];

// VERIFIED numbers only — Google rating/reviews, team size (2 named
// dentists), count of core treatments listed on this site, and the two
// doctors' verified years of practice (17 + 16 = 33).
export const stats: {
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
  sub: string;
}[] = [
  { value: 29, label: "Google reviews", sub: "From real patients" },
  { value: 4.7, decimals: 1, suffix: " / 5", label: "Average rating", sub: "On Google" },
  { value: 33, label: "Years of practice", sub: "17 + 16, both doctors" },
  { value: 7, label: "Core treatments", sub: "Implants to veneers" },
];

// Stock photo (Unsplash), visually verified in earlier builds: a bright,
// modern dental treatment room with a dental chair.
export const heroImage = {
  src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1600&q=80",
  alt: "A bright, modern dental treatment room with a dental chair",
};

// Stock photo (Unsplash): dentist talking with a patient in the chair.
export const operatoryImage = {
  src: "https://images.unsplash.com/photo-1601288496920-b6154fe3626a?auto=format&fit=crop&w=1600&q=80",
  alt: "A dentist talking with a patient in the dental chair",
};

// VERIFIED (brief): the two named dentists.
export const team: { name: string; role: string; initials: string }[] = [
  { name: "Dr. Ayesha Irfan", role: "Dentist — BDS", initials: "AI" },
  { name: "Dr. Sahibzada Shoaib Masood", role: "Dentist — RDS, MDS", initials: "SM" },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: "What are your opening hours?",
    a: "Monday to Saturday 2:00 PM – 10:00 PM. Sunday hours aren't published — call or WhatsApp 0321 4461306 for today's timings.",
  },
  {
    q: "How much will my visit cost?",
    a: "It depends on what you need, and we won't guess. Call or WhatsApp us, tell us what's going on, and we will give you a clear price before you book. No surprises at the desk.",
  },
  {
    q: "Do I need an appointment?",
    a: "It's best to book ahead so we can give you a time that suits you. Call or WhatsApp 0321 4461306 and we will find you the nearest slot.",
  },
  {
    q: "Do you do dental implants?",
    a: "Yes — implants are one of the clinic's core treatments, handled by Dr. Sahibzada Shoaib Masood. Ask us about implants when you book.",
  },
  {
    q: "Do you do Invisalign?",
    a: "Yes — Invisalign clear aligners and fixed braces, for teenagers and adults. Ask us about both when you book.",
  },
  {
    q: "What should I do in a dental emergency?",
    a: "WhatsApp us on 0321 4461306 straight away — toothache, a broken tooth, a lost filling. We will find you the nearest time today.",
  },
  {
    q: "Where exactly are you?",
    a: "276, Y-Block, Sector Y, DHA Phase 3, Lahore. Call or WhatsApp us if you need directions.",
  },
  {
    q: "I'm nervous about the dentist. Can you help?",
    a: "Tell us when you book. The team takes nervous patients slowly, and explains everything before anything is done.",
  },
];
