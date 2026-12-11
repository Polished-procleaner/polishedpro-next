// Content and configuration for the new landing page.

export const PHONE_DISPLAY = "(888) 262–6068";
export const PHONE_HREF = "tel:+18882626068";
export const EMAIL = "info@polishedprocleaners.net";
export const ADDRESS_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=4301+S+Flamingo+Rd+Suite+106+Davie+FL+33330";
export const HQ_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=4301+S+Flamingo+Rd+Davie+FL";
// Same Google Business profile link used by the existing testimonials section.
export const GOOGLE_REVIEWS_URL = "https://share.google/waT87hhK46ZxEZRpQ";
export const PRIVACY_POLICY_URL = "/privacy-policy.pdf";
// Google reviews endpoint, same one the old home page testimonials fetch.
export const REVIEWS_API_URL = "https://www.polishedprocleaners.net/api/reviews";

// Header navigation, matching the existing site header (design/Header.jsx).
// "Our Work" scrolls to the landing page's before & after section and "Reviews"
// to its reviews section. The "/" prefix makes both work from any page.
export const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Our Work", href: "/#our-work" },
  { label: "Process", href: "/process" },
  { label: "Reviews", href: "/#reviews" },
  {
    label: "About Us",
    dropdown: [
      { label: "Why Choose Us", href: "/why-choose-us" },
      { label: "FAQ", href: "/faq" },
    ],
  },
];

// Same lead endpoint used by the existing HomeForm / ContactForm.
export const LEAD_WEBHOOK_URL =
  "https://hook.us2.make.com/97ko6ue9wjcl5qwc3l96d6wnf8uumfwf";

export const QUOTE_SERVICES = [
  "Office cleaning",
  "Medical facilities",
  "Post-construction",
  "Deep cleaning (homes)",
  "Retail spaces",
  "Warehouses",
  "Move-in / move-out",
  "Standard home cleaning",
  "Airbnb cleaning",
];

export const DEFAULT_SERVICE = "Office cleaning";

// Services that have a before/after comparison scene.
// Each image is a 2:1 diptych: "before" on the left half, "after" on the right.
export const COMPARISON_SCENES = [
  {
    service: "Office cleaning",
    file: "/landing/comparisons/office.jpg",
    subject: "office conference room",
    summary: "Workstations, break rooms and restrooms",
    tagline: "A fresh start for your workspace.",
    thumbClass: "bg-[url(/landing/comparisons/office.jpg)]",
  },
  {
    service: "Medical facilities",
    file: "/landing/comparisons/medical.jpg",
    subject: "medical examination room",
    summary: "Exam rooms, waiting areas and specialist cleaning",
    tagline: "A considered cleaning plan for your practice.",
    thumbClass: "bg-[url(/landing/comparisons/medical.jpg)]",
  },
  {
    service: "Post-construction",
    file: "/landing/comparisons/construction.jpg",
    subject: "newly finished reception area",
    summary: "Dust and debris removal, windows, final detailing",
    tagline: "From the final build to a move-in-ready space.",
    thumbClass: "bg-[url(/landing/comparisons/construction.jpg)]",
  },
  {
    service: "Deep cleaning (homes)",
    file: "/landing/comparisons/home.jpg",
    subject: "home kitchen",
    summary:
      "Baseboards, inside appliances, light fixtures, behind furniture",
    tagline: "A little extra attention for every corner of home.",
    thumbClass: "bg-[url(/landing/comparisons/home.jpg)]",
  },
];

export const HERO_BENEFITS = [
  "Background-checked cleaners",
  "Licensed, insured & bonded",
  "Custom plan for your facility",
  "After-hours & weekend cleaning",
];

export const TRUST_ITEMS = [
  { icon: "star", title: "77+ five-star reviews", text: "from clients on Google" },
  { icon: "shield", title: "Insured & bonded", text: "Fully licensed for your protection" },
  { icon: "heart", title: "Women-owned", text: "Founded by a mother and daughter" },
  { icon: "clock", title: "Same-day service", text: "For urgent cleaning requests" },
];

export const STEPS = [
  {
    title: "Tell us about your space",
    text: "Fill in the quick form, or call or text us. Whatever’s easier for you.",
  },
  {
    title: "Get an honest quote",
    text: "We build a custom plan that fits your schedule and budget. No pressure, ever.",
  },
  {
    title: "Enjoy a spotless space",
    text: "Our trained team brings everything. If anything isn’t right, we come back and fix it at no charge.",
  },
];

export const BENEFITS = [
  {
    icon: "shield",
    title: "Licensed, insured & bonded",
    text: "Your property and our team are protected on every job.",
  },
  {
    icon: "file",
    title: "Background-checked team",
    text: "Every cleaner is background-checked and trained to our standards.",
  },
  {
    icon: "moon",
    title: "After hours & weekends",
    text: "We clean evenings and weekends, so your team and customers aren’t disrupted.",
  },
  {
    icon: "list",
    title: "Checklists on every visit",
    text: "Detailed checklists and quality checks. Not right? We’ll fix it free.",
  },
  {
    icon: "leaf",
    title: "Eco-friendly products",
    text: "Safe, non-toxic products that protect your people, pets and the planet.",
  },
];

// Decorative review avatars. Positions per breakpoint mirror the reference design.
export const REVIEW_AVATARS = [
  {
    initials: "DB",
    className:
      "bg-[#dcf4fb] text-[#137b9d] outline-2 outline-solid outline-lp-green lp-sm:outline-3 top-[53px] left-[8%] size-16 text-[22px] lp-sm:top-[65px] lp-sm:left-[7%] lp-sm:size-[75px] lp-sm:text-[23px] lp-md:top-[119px] lp-md:left-[9%] lp-md:size-[92px] lp-md:text-[27px]",
  },
  {
    initials: "MT",
    className:
      "bg-[#ffe4f0] text-[#bd2d6b] top-[35px] left-[43%] size-[61px] text-[20px] lp-sm:top-[42px] lp-sm:left-[45%] lp-sm:size-[70px] lp-sm:text-[22px] lp-md:top-[80px] lp-md:left-[37%] lp-md:size-[93px] lp-md:text-[27px] lp-lg:top-[95px] lp-lg:left-[39%]",
  },
  {
    initials: "MP",
    className:
      "bg-[#cbf8f0] text-[#246d64] top-18 left-[75%] size-14 text-[18px] lp-sm:top-[105px] lp-sm:left-[73%] lp-sm:size-[65px] lp-sm:text-[21px] lp-md:top-[110px] lp-md:left-[54%] lp-md:size-[83px] lp-md:text-[27px] lp-lg:top-[140px]",
  },
  {
    initials: "JV",
    className:
      "bg-[#fff3c9] text-[#b66b22] top-[333px] left-0 size-[53px] text-[18px] lp-sm:top-[335px] lp-sm:left-[9%] lp-sm:size-[65px] lp-sm:text-[20px] lp-md:top-[265px] lp-md:left-[18%] lp-md:size-[85px] lp-md:text-[27px]",
  },
  {
    initials: "TB",
    className:
      "bg-[#dcfce7] text-[#27814b] top-[545px] left-[-1%] size-[58px] text-[20px] lp-sm:top-125 lp-sm:left-[1%] lp-sm:size-[75px] lp-sm:text-[23px] lp-md:top-[372px] lp-md:left-[2%] lp-md:size-[100px] lp-md:text-[27px]",
  },
  {
    initials: "WE",
    className:
      "bg-[#eee7ff] text-[#753dd1] top-[885px] left-[7%] size-[57px] text-[20px] lp-sm:top-[650px] lp-sm:left-[15%] lp-sm:size-[70px] lp-sm:text-[22px] lp-md:top-[530px] lp-md:left-[14%] lp-md:size-24 lp-md:text-[27px]",
  },
  {
    initials: "LM",
    className:
      "bg-[#ffefd6] text-[#b45828] top-[880px] left-[55%] size-14 text-[19px] lp-sm:top-[865px] lp-sm:size-[65px] lp-sm:text-[20px] lp-md:top-[590px] lp-md:left-[45%] lp-md:size-[87px] lp-md:text-[27px]",
  },
];

export const FOOTER_SERVICE_LINKS = [
  // Each link jumps to its card on the services page.
  { label: "Office cleaning", href: "/services#office-cleaning" },
  { label: "Medical facilities", href: "/services#medical-facilities" },
  { label: "Retail spaces", href: "/services#retail-spaces" },
  { label: "Warehouses", href: "/services#warehouse-cleaning" },
  { label: "Post-construction", href: "/services#post-construction-cleaning" },
  { label: "Home cleaning", href: "/services#standard-cleaning" },
];

export const FOOTER_COMPANY_LINKS = [
  { label: "Why choose us", href: "#why-us" },
  { label: "Reviews", href: "#reviews" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Service area", href: "#service-area" },
];

// Verified profile URLs from the existing site footer.
export const SOCIAL_LINKS = [
  { label: "Facebook", href: "https://www.facebook.com/polishedprocleaners" },
  { label: "Instagram", href: "https://www.instagram.com/polishedpro.cleaners" },
  { label: "TikTok", href: "https://www.tiktok.com/@polishedprocleaners" },
];
