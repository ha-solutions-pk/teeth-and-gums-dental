/**
 * Teeth & Gums Dental Clinic — site content.
 *
 * VERIFIED = from the clinic's own website teethandgums.co (phone on all
 * pages, address, hours, lead dentist credentials, services) and its
 * LinkedIn company page (phone), checked 5 Dec 2026. Research file:
 * pakistan-niche-targets-dec-6.md (dental track).
 * UNIVERSAL = standard services/content every dental website has, added
 * at the clinic's discretion.
 * Do not invent prices, degrees, testimonials, services, hours or claims.
 *
 * NOTES:
 * - Phone +92 321 7088881 is confirmed on the clinic's own site (all
 *   pages) and its LinkedIn company page.
 * - Email info@teethandgums.co is published on the clinic's site, but
 *   this preview is WhatsApp-first only — the email is NOT shown anywhere
 *   on this site and is not used in any form.
 * - Rating: do NOT quote any rating or review count. The "4.8, 60+"
 *   figure on the clinic's own blog is self-reported, not independently
 *   confirmed — so this site has NO rating badge, NO review count and NO
 *   reviews section at all.
 * - The clinic HAS a strong website of its own, teethandgums.co. This
 *   preview is a redesign offer for it (old-website redesign rule). The
 *   current site is NOT linked from this preview.
 * - Lead dentist Dr. Saqib Zia Ahmed Toor: BDS, American Board-certified,
 *   ADA member, 12+ years — all from the clinic's own site.
 * - The other three dentists (Dr. Yahya Zia, Dr. Mehak Babar,
 *   Dr. Muhammad Muaaz Tahir) are named on the clinic's site; no degrees
 *   or special areas are published for them — name and role only.
 * - Hours are the clinic's own published hours: Mon–Thu & Sat
 *   12:00–7:00 PM, Fri 3:00–7:00 PM, Sun closed.
 * - Address: Fairway Commercial, CP-109, Defence Raya Golf Resort,
 *   Sector M, DHA Phase 6, Lahore.
 */

export const clinic = {
  name: "Teeth & Gums Dental Clinic",
  shortName: "Teeth & Gums",
  tagline: "Specialist dental care · DHA Raya, Lahore",
  // VERIFIED (own site on all pages + LinkedIn company page):
  // phone 0321 7088881.
  phoneDisplay: "0321 7088881",
  phoneTel: "+923217088881",
  whatsappUrl:
    "https://wa.me/923217088881?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20Teeth%20%26%20Gums%20Dental%20Clinic.",
  // Prefilled message for the floating WhatsApp button and the booking form.
  whatsappBookUrl:
    "https://wa.me/923217088881?text=Assalam-o-Alaikum%2C%20I%27d%20like%20to%20book%20an%20appointment%20at%20Teeth%20%26%20Gums%20Dental%20Clinic.",
  // Email is published on the clinic's site but deliberately NOT shown
  // here — this preview is WhatsApp-first only.
  // VERIFIED (own site): Fairway Commercial, CP-109, Defence Raya Golf
  // Resort, Sector M, DHA Phase 6, Lahore.
  address:
    "Fairway Commercial, CP-109, Defence Raya Golf Resort, Sector M, DHA Phase 6, Lahore",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Teeth+%26+Gums+Dental+Clinic+Defence+Raya+Golf+Resort+DHA+Phase+6+Lahore",
  doctors: {
    lead: {
      name: "Dr. Saqib Zia Ahmed Toor",
      title: "Lead Dentist — BDS, American Board-certified, ADA member",
      initials: "ST",
      // VERIFIED (own site): BDS, American Board-certified, member of
      // the American Dental Association, 12+ years of experience.
      bio: "Dr. Saqib Zia Ahmed Toor leads the clinic — BDS, American Board-certified, a member of the American Dental Association, with 12+ years of experience. He heads a four-dentist team at Defence Raya, covering everything from implants and orthodontics to cosmetic work and facial aesthetics.",
    },
  },
};

// VERIFIED (own site hours): Monday–Thursday & Saturday 12:00–7:00 PM.
// Friday 3:00–7:00 PM. Sunday closed.
export const hoursNote =
  "Mon–Thu & Sat 12:00–7:00 PM · Fri 3:00–7:00 PM · Sunday closed.";

export type ServiceGroup = {
  title: string;
  blurb: string;
  items: string[];
  image?: string;
  imageAlt?: string;
};

// All nine treatments are VERIFIED from the clinic's own site
// (teethandgums.co): cosmetic dentistry, smile makeovers, veneers,
// implants, orthodontics, periodontics, pediatric dentistry,
// endodontics, facial aesthetics. Blurbs are factual definitions.
export const serviceGroups: ServiceGroup[] = [
  {
    title: "Dental Implants",
    blurb:
      "A missing tooth replaced at the root — a permanent, natural-feeling fix that lets you eat, speak and smile with confidence.",
    items: [
      "A permanent replacement for a missing tooth",
      "Looks and feels like your own tooth",
      "Planned by the lead dentist",
    ],
    // Stock photo (Unsplash, visually verified 5 Dec 2026): gloved hand
    // pointing at 3D dental scans.
    image:
      "https://images.unsplash.com/photo-1600170311833-c2cf5280ce49?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A gloved hand pointing at 3D dental scans on a tablet",
  },
  {
    title: "Veneers",
    blurb:
      "Thin, natural-looking shells placed over the front of your teeth — the quickest route to a whiter, more even smile.",
    items: [
      "A whiter, more even smile",
      "Covers chips, gaps and stains",
      "Natural-looking results",
    ],
    // Stock photo (Unsplash, visually verified 5 Dec 2026): dentist with
    // loupes, close-up care.
    image:
      "https://images.unsplash.com/photo-1588776813677-77aaf5595b83?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A dentist wearing loupes, working closely on a patient",
  },
  {
    title: "Orthodontics",
    blurb:
      "Braces and aligners that straighten teeth and correct the bite — for teenagers and adults who want teeth that work better and look better.",
    items: [
      "Fixed braces",
      "Clear aligners",
      "Bite correction",
    ],
    // Stock photo (Unsplash, visually verified 5 Dec 2026): dentist
    // explaining an X-ray to a patient.
    image:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Dentist explaining an X-ray to a patient",
  },
  {
    title: "Cosmetic Dentistry",
    blurb:
      "Whitening, shaping and polishing — the everyday cosmetic work that makes a smile look its best, done properly in-clinic.",
    items: [
      "Teeth whitening",
      "Shaping and polishing",
      "A brighter, healthier-looking smile",
    ],
  },
  {
    title: "Smile Makeovers",
    blurb:
      "A complete plan for your smile — veneers, whitening and alignment combined into one treatment, planned around your face and your goals.",
    items: [
      "One plan for the whole smile",
      "Veneers, whitening and alignment",
      "Planned around your face",
    ],
  },
  {
    title: "Periodontics",
    blurb:
      "Gum care — the foundation everything else sits on. Healthy gums keep your teeth in place and your smile looking right.",
    items: [
      "Gum disease treatment",
      "Deep cleaning below the gum line",
      "Healthy gums, healthy teeth",
    ],
  },
  {
    title: "Pediatric Dentistry",
    blurb:
      "Dental care for children — check-ups, cleaning and fillings, with a team that knows how to make a first visit feel easy.",
    items: [
      "Check-ups and cleaning for children",
      "Fillings and fluoride care",
      "A first visit that feels easy",
    ],
  },
  {
    title: "Endodontics",
    blurb:
      "Root canal treatment saves an infected or decayed tooth instead of removing it — done with local anaesthesia, and explained before anything starts.",
    items: [
      "Saves the tooth instead of removing it",
      "Local anaesthesia, explained first",
      "Relief from toothache",
    ],
  },
  {
    title: "Facial Aesthetics",
    blurb:
      "Aesthetic treatments for the face, alongside your dental care — the clinic's own listed service, done by the same team.",
    items: [
      "Aesthetic treatments for the face",
      "Alongside your dental care",
      "Ask us what is available",
    ],
  },
];

// VERIFIED numbers only — team size (4 named dentists on the clinic's
// site), the count of treatments listed on this site (9), the lead
// dentist's experience (12+ years, own site), and days open per week (6).
export const stats: {
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
  sub: string;
}[] = [
  { value: 4, label: "Dentists on the team", sub: "Led by Dr. Saqib Zia Ahmed Toor" },
  { value: 9, label: "Treatments offered", sub: "Implants to facial aesthetics" },
  { value: 12, suffix: "+", label: "Years of experience", sub: "Dr. Saqib, lead dentist" },
  { value: 6, label: "Days open a week", sub: "Mon–Sat, Sunday closed" },
];

// Stock photo (Unsplash), visually verified 5 Dec 2026: a bright, modern
// dental treatment room with a dental chair.
export const heroImage = {
  src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1600&q=80",
  alt: "A bright, modern dental treatment room with a dental chair",
};

// Stock photo (Unsplash): dentist talking with a patient in the chair.
export const operatoryImage = {
  src: "https://images.unsplash.com/photo-1601288496920-b6154fe3626a?auto=format&fit=crop&w=1600&q=80",
  alt: "A dentist talking with a patient in the dental chair",
};

// VERIFIED (own site): four named dentists. No degrees or special areas
// are published for the three besides Dr. Saqib — name and role only.
export const team: { name: string; role: string; initials: string }[] = [
  { name: "Dr. Saqib Zia Ahmed Toor", role: "Lead Dentist — BDS, American Board-certified, ADA member", initials: "ST" },
  { name: "Dr. Yahya Zia", role: "Dentist", initials: "YZ" },
  { name: "Dr. Mehak Babar", role: "Dentist", initials: "MB" },
  { name: "Dr. Muhammad Muaaz Tahir", role: "Dentist", initials: "MT" },
];

// No reviews section on this site: the clinic's self-reported rating
// ("4.8, 60+") is not independently confirmed, so no rating, no review
// count and no patient quotes are shown anywhere.

export const faqs: { q: string; a: string }[] = [
  {
    q: "What are your opening hours?",
    a: "Monday to Thursday and Saturday 12:00 PM – 7:00 PM, Friday 3:00 PM – 7:00 PM, and closed on Sundays. Call or WhatsApp 0321 7088881 to confirm today's timings.",
  },
  {
    q: "Who will treat me?",
    a: "A team of four dentists, led by Dr. Saqib Zia Ahmed Toor — BDS, American Board-certified, a member of the American Dental Association, with 12+ years of experience. Dr. Yahya Zia, Dr. Mehak Babar and Dr. Muhammad Muaaz Tahir also practise at the clinic.",
  },
  {
    q: "How much will my visit cost?",
    a: "It depends on what you need, and we won't guess. Call or WhatsApp us, tell us what's going on, and we will give you a clear price before you book. No surprises at the desk.",
  },
  {
    q: "Do I need an appointment?",
    a: "It's best to book ahead so we can give you a time that suits you. Call or WhatsApp 0321 7088881 and we will find you the nearest slot.",
  },
  {
    q: "Do you do dental implants?",
    a: "Yes — implants are one of the clinic's listed treatments, planned by the lead dentist. Ask us about implants when you book.",
  },
  {
    q: "Do you do veneers and smile makeovers?",
    a: "Yes — veneers and full smile makeovers are core treatments here, alongside cosmetic dentistry and whitening. Ask us about both when you book.",
  },
  {
    q: "Where exactly are you?",
    a: "Fairway Commercial, CP-109, Defence Raya Golf Resort, Sector M, DHA Phase 6, Lahore. Call or WhatsApp us if you need directions.",
  },
  {
    q: "I'm nervous about the dentist. Can you help?",
    a: "Tell us when you book. The team will take extra time with you, explain everything before anything starts, and go at your pace.",
  },
];
