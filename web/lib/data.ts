// Ported from the Oppenhaus Claude Design prototype (Oppenhaus.dc.html) — Component.experts()/renderVals()

export type VettingTier = "Verified" | "Vetted" | "Preferred Expert" | "Strategic Partner";

export interface Expert {
  slug: string;
  initials: string;
  name: string;
  cat: string;
  loc: string;
  vetting: VettingTier;
  years: number;
  specs: string[];
  bestFor: string;
  clientType: string;
  avatarBg: string;
  badgeBg: string;
  badgeFg: string;
}

export const VETTING_TONE: Record<VettingTier, { badgeBg: string; badgeFg: string }> = {
  Verified: { badgeBg: "#DCE7FB", badgeFg: "#02095B" },
  Vetted: { badgeBg: "#02095B", badgeFg: "#DCE7FB" },
  "Preferred Expert": { badgeBg: "#1A2CC3", badgeFg: "#FFFFFF" },
  "Strategic Partner": { badgeBg: "#03082E", badgeFg: "#A5D7FC" },
};

const AVATAR_GREENS = ["#02095B", "#0A1450", "#03082E", "#1D2522"];

const RAW_EXPERTS: Omit<Expert, "avatarBg" | "badgeBg" | "badgeFg" | "slug">[] = [
  { initials: "AW", name: "Achieng & Wachira Advocates", cat: "Real Estate Lawyers", loc: "Nairobi · Westlands", vetting: "Preferred Expert", years: 18, specs: ["Land due diligence", "Diaspora transactions", "Conveyancing"], bestFor: "Diaspora buyers & families", clientType: "Individuals, Diaspora" },
  { initials: "KV", name: "Kiprono Valuers Ltd", cat: "Valuers", loc: "Nairobi · Upper Hill", vetting: "Strategic Partner", years: 22, specs: ["Mortgage valuation", "Compulsory acquisition"], bestFor: "Banks & institutional lenders", clientType: "Institutions, Banks" },
  { initials: "MA", name: "Mwangi & Associates Surveyors", cat: "Surveyors", loc: "Kiambu · Ruiru", vetting: "Vetted", years: 12, specs: ["Land subdivision", "Boundary surveys", "Beaconing"], bestFor: "Land buyers & subdividers", clientType: "Individuals, SACCOs" },
  { initials: "AN", name: "Atelier Nyota Architects", cat: "Architects", loc: "Nairobi · Kilimani", vetting: "Preferred Expert", years: 15, specs: ["Residential", "Mixed-use", "Sustainable design"], bestFor: "Custom-home & mixed-use clients", clientType: "Individuals, Developers" },
  { initials: "BR", name: "Bahari Realty Partners", cat: "Real Estate Agents", loc: "Mombasa · Nyali", vetting: "Vetted", years: 9, specs: ["Coastal residential", "Holiday homes"], bestFor: "Coastal & holiday-home buyers", clientType: "Individuals, Diaspora" },
  { initials: "JQ", name: "Jenga Quantity Surveyors", cat: "Quantity Surveyors", loc: "Nairobi · CBD", vetting: "Verified", years: 7, specs: ["BOQs", "Cost control", "Tendering"], bestFor: "Self-builders & developers", clientType: "Individuals, Developers" },
  { initials: "LB", name: "Lake Basin Property Mgmt", cat: "Property Managers", loc: "Kisumu · Milimani", vetting: "Vetted", years: 11, specs: ["Rental management", "Service charge"], bestFor: "Landlords & investors", clientType: "Investors, Landlords" },
  { initials: "SF", name: "Sunda Finance Advisors", cat: "Mortgage & Finance Advisors", loc: "Nairobi · Westlands", vetting: "Verified", years: 6, specs: ["Mortgage structuring", "Diaspora finance"], bestFor: "First-time & diaspora buyers", clientType: "Individuals, Diaspora" },
  { initials: "TR", name: "Thika Road Contractors", cat: "Contractors", loc: "Nairobi · Thika Rd", vetting: "Vetted", years: 14, specs: ["Residential builds", "Renovations"], bestFor: "Home builders & renovators", clientType: "Individuals, Developers" },
  { initials: "IT", name: "Imara Tax Advisors", cat: "Tax Advisors", loc: "Nairobi · Parklands", vetting: "Verified", years: 8, specs: ["Capital gains", "Rental income tax"], bestFor: "Landlords & sellers", clientType: "Investors, Landlords" },
  { initials: "SD", name: "Serengeti Developers", cat: "Developers", loc: "Nairobi · Karen", vetting: "Strategic Partner", years: 20, specs: ["Affordable housing", "Mixed-use"], bestFor: "Investors & JV partners", clientType: "Investors, Institutions" },
  { initials: "PF", name: "Pwani Facility Mgmt", cat: "Facility Managers", loc: "Mombasa · CBD", vetting: "Verified", years: 5, specs: ["Commercial facilities", "MEP"], bestFor: "Commercial landlords", clientType: "Institutions, Landlords" },
];

function slugify(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export const EXPERTS: Expert[] = RAW_EXPERTS.map((e, i) => ({
  ...e,
  slug: slugify(e.name),
  avatarBg: AVATAR_GREENS[i % AVATAR_GREENS.length],
  badgeBg: VETTING_TONE[e.vetting].badgeBg,
  badgeFg: VETTING_TONE[e.vetting].badgeFg,
}));

// The prototype's "View profile" / "Request introduction" links all resolve to the
// single hardcoded profile page (Achieng & Wachira Advocates) — there is no per-expert
// profile route in the source. We preserve that behaviour rather than inventing one.
export const FEATURED_PROFILE_SLUG = EXPERTS[0].slug;

export const CATEGORY_DEFS: [string, string, number][] = [
  ["Real Estate Lawyers", "RL", 86],
  ["Real Estate Agents", "RA", 142],
  ["Valuers", "VL", 64],
  ["Surveyors", "SV", 73],
  ["Architects", "AR", 58],
  ["Quantity Surveyors", "QS", 41],
  ["Contractors", "CT", 97],
  ["Property Managers", "PM", 69],
  ["Mortgage & Finance Advisors", "MF", 33],
  ["Tax Advisors", "TX", 27],
  ["Insurance Partners", "IN", 19],
  ["Interior Designers", "ID", 38],
  ["Developers", "DV", 24],
  ["Facility Managers", "FM", 31],
];

export function categorySlug(name: string) {
  return slugify(name);
}

export const CAT_ICON_PATHS: Record<string, string> = {
  "Real Estate Lawyers": '<path d="M12 4v16M6 20h12M4 7l4-2 4 2 4-2 4 2"/><path d="M4 7l-2 5a2.6 2.6 0 005 0L4 7zM20 7l-2 5a2.6 2.6 0 005 0L20 7z"/>',
  "Real Estate Agents": '<path d="M4 11l8-6 8 6"/><path d="M6 10v9h12v-9"/><circle cx="12" cy="13.5" r="1.5"/><path d="M12 15v3"/>',
  Valuers: '<circle cx="10" cy="10" r="6"/><path d="M14.5 14.5L21 21"/><path d="M10 7v6M8.4 9.4h3a1.3 1.3 0 010 2.6H8.6"/>',
  Surveyors: '<path d="M12 3v5M9 6h6"/><path d="M12 8l-5 12M12 8l5 12M7.5 16h9"/>',
  Architects: '<circle cx="12" cy="5" r="2"/><path d="M11 6.7L7 20M13 6.7L17 20"/><path d="M9 15h6"/>',
  "Quantity Surveyors": '<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M9 7h6"/><path d="M9 11h.01M12 11h.01M15 11h.01M9 14h.01M12 14h.01M15 14h.01M9 17h4"/>',
  Contractors: '<path d="M3 19h18"/><path d="M5 19v-3a7 7 0 0114 0v3"/><path d="M12 6V4M9.5 6.5l.8-2.3M14.5 6.5l-.8-2.3"/>',
  "Property Managers": '<rect x="4" y="4" width="9" height="16"/><path d="M7 8h.01M10 8h.01M7 11h.01M10 11h.01M7 14h.01M10 14h.01"/><circle cx="17" cy="15.5" r="2.4"/><path d="M17 12v1M17 18v1M20.5 15.5h-1M14.5 15.5h-1"/>',
  "Mortgage & Finance Advisors": '<path d="M4 9l8-5 8 5"/><path d="M5 9v9M9.5 9v9M14.5 9v9M19 9v9"/><path d="M3 20h18"/>',
  "Tax Advisors": '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><circle cx="10.5" cy="12.5" r="1"/><circle cx="14.5" cy="16.5" r="1"/><path d="M15.5 11l-6 7"/>',
  "Insurance Partners": '<path d="M12 3l7 3v6c0 4.5-3 8-7 11-4-3-7-6.5-7-11V6z"/><path d="M9 12l2 2 4-4"/>',
  "Interior Designers": '<path d="M6 11V8a2 2 0 012-2h8a2 2 0 012 2v3"/><path d="M5 11a2 2 0 012 2v2h10v-2a2 2 0 012-2"/><path d="M7 17v2M17 17v2"/>',
  Developers: '<path d="M3 21V9l5-3v15"/><path d="M8 21V6l6-3v18"/><path d="M14 21V11l6 3v7"/><path d="M2 21h20"/>',
  "Facility Managers": '<path d="M15.5 6.5a3.6 3.6 0 00-4.8 4.6L4 18l2 2 6.9-6.7a3.6 3.6 0 004.6-4.8l-2.6 2.6-2-2 2.6-2.6z"/>',
};

export const JOURNEYS: string[] = [
  "I want to buy land safely",
  "I need a real estate lawyer",
  "I need a valuer",
  "I need a surveyor",
  "I want to build on my land",
  "I need construction cost guidance",
  "I need property management",
  "I am buying from the diaspora",
  "I want to invest in furnished apartments",
  "I want to sell property",
];

export interface Guide {
  tag: string;
  title: string;
  read: string;
  slotId: string;
  slug: string;
}

export const GUIDES: Guide[] = [
  { tag: "DIASPORA", title: "Buying property from the diaspora without getting burned", read: "10 min read", slotId: "g-1", slug: "diaspora-buying-safely" },
  { tag: "INVESTMENT", title: "Furnished apartments: calculating real rental yield", read: "9 min read", slotId: "g-2", slug: "furnished-apartments-rental-yield" },
  { tag: "BUILDING", title: "What a quantity surveyor saves you on a self-build", read: "7 min read", slotId: "g-3", slug: "quantity-surveyor-self-build" },
  { tag: "LEGAL", title: "Conveyancing in Kenya: a step-by-step timeline", read: "8 min read", slotId: "g-4", slug: "conveyancing-timeline-kenya" },
  { tag: "VALUATION", title: "Why the asking price is rarely the real value", read: "6 min read", slotId: "g-5", slug: "asking-price-vs-real-value" },
  { tag: "LAND SAFETY", title: "Red flags that should stop any land purchase", read: "5 min read", slotId: "g-6", slug: "land-purchase-red-flags" },
];

// The one fully-written article in the prototype — every "Read the guide" /
// guide-card click resolves to this single article, as in the source.
export const FEATURED_ARTICLE_SLUG = "verify-title-deed-kenya";

export const FAQS: { q: string; a: string }[] = [
  { q: "What does it mean to be a vetted Oppenhaus expert?", a: "Every listed professional passes our four-tier vetting standard — we verify identity, licences and registrations against source registries, review their track record and references, and re-confirm it annually. The badge is earned and maintained, never bought." },
  { q: "Is it free to find and contact an expert?", a: "Browsing and your first five expert profiles are free. Full access to the directory — unlimited profiles, verification details and introductions — is $9.99/month, cancellable anytime. Requesting a guided introduction is always free." },
  { q: "How are experts matched to me?", a: "Tell us your need, location, budget and the vetting level you want. A real person reviews your request and introduces you to the best-fit vetted experts — usually within one business day." },
  { q: "Can I use Oppenhaus from the diaspora?", a: "Yes. A large share of our clients buy, build and invest from abroad. Vetted lawyers and surveyors handle remote signing, power of attorney and weekly progress reporting so you stay protected from anywhere." },
  { q: "I am a professional — how do I get listed?", a: "Apply through “Be An Expert”. Once you pass vetting, your verified profile goes live for $23.99/month and you start receiving direct introductions from serious, ready clients. You are only billed after approval." },
];

export interface LegalSection { heading: string; paras: string[]; }

export const TERMS_BODY: LegalSection[] = [
  { heading: "1. Introduction", paras: ["Welcome to Oppenhaus. Oppenhaus.com (“Oppenhaus”, “we”, “us” or “our”) is a digital directory and trust platform that connects individuals and organisations with vetted real estate professionals across Kenya and Africa, and provides related content, tools and introductions (collectively, the “Services”).", "These Terms of Use (“Terms”) form a legally binding agreement between you and Oppenhaus and govern your access to and use of the Services. By creating an account, subscribing, or otherwise accessing or using the Services, you confirm that you have read, understood and agree to be bound by these Terms and by our Privacy Policy, which is incorporated by reference. If you do not agree, you must not use the Services."] },
  { heading: "2. Eligibility", paras: ["You must be at least 18 years old and able to form a legally binding contract to use the Services. If you use the Services on behalf of a company or other organisation, you represent that you are authorised to bind that entity to these Terms, and “you” refers to that entity."] },
  { heading: "3. The role of Oppenhaus", paras: ["Oppenhaus is a neutral directory and introduction platform. We help you discover, evaluate and connect with independent real estate professionals (“Experts”). We are not a party to, and are not responsible for, any agreement, engagement, transaction, advice or service provided between you and any Expert.", "Experts are independent third parties, not employees, agents or partners of Oppenhaus. Any contract for services is entered into directly between you and the Expert."] },
  { heading: "4. What “vetted” means", paras: ["Depending on tier, Oppenhaus verifies an Expert’s identity, professional licensing and registrations and, at higher tiers, reviews track record and references against available sources. Our four tiers are Oppenhaus Verified, Oppenhaus Vetted, Oppenhaus Preferred Expert and Oppenhaus Strategic Partner.", "Vetting is a good-faith review carried out with reasonable care at the time it is performed. It is not a guarantee, warranty or endorsement of any Expert’s competence, conduct, advice or the outcome of any engagement. You remain responsible for your own due diligence and decisions."] },
  { heading: "5. Accounts", paras: ["Certain features require you to create an account. You agree to provide accurate, current and complete information and to keep it up to date. You are responsible for safeguarding your login credentials and for all activity that occurs under your account. Notify us promptly at hello@oppenhaus.com of any unauthorised use or suspected breach of security."] },
  { heading: "6. Subscriptions, fees & billing", paras: ["Some Services are provided on a paid subscription basis, including full directory access for seekers and expert listings for professionals. Applicable fees, billing frequency and features are described at the point of purchase and may be updated on notice.", "Subscriptions are billed in advance and renew automatically each billing period until cancelled. By subscribing, you authorise us and our payment providers to charge your chosen payment method on a recurring basis. Expert listing fees begin only after an application is approved."] },
  { heading: "7. Cancellation & refunds", paras: ["You may cancel your subscription at any time from your dashboard. Cancellation takes effect at the end of the current billing period, and you retain access until then. Except where required by applicable law, fees already paid are non-refundable and partial periods are not refunded. We may offer refunds at our discretion."] },
  { heading: "8. Introductions & communications", paras: ["When you request an introduction, you consent to Oppenhaus sharing the information reasonably necessary to connect you with the relevant Expert. You agree to use introductions in good faith and only for genuine real estate needs, and to communicate professionally and lawfully."] },
  { heading: "9. Acceptable use", paras: ["You agree not to: misuse or interfere with the Services; misrepresent your identity or affiliation; scrape, harvest or copy data or content except as expressly permitted; upload unlawful, misleading, defamatory or infringing material; attempt to gain unauthorised access to any system or account; or use the Services to send spam or to solicit Experts for purposes unrelated to legitimate real estate needs."] },
  { heading: "10. Intellectual property", paras: ["The Services, including the Oppenhaus name, logo, design, text, graphics and software, are owned by or licensed to Oppenhaus and protected by intellectual property laws. We grant you a limited, non-exclusive, non-transferable, revocable licence to access and use the Services for their intended purpose. You may not reproduce, distribute, modify or create derivative works without our prior written consent."] },
  { heading: "11. User content", paras: ["If you submit reviews, enquiries or other content, you retain ownership but grant Oppenhaus a worldwide, royalty-free licence to host, use, display and distribute that content in connection with operating and promoting the Services. You are responsible for the content you submit and must have the rights to submit it."] },
  { heading: "12. Third-party links & services", paras: ["The Services may reference or link to third-party websites, tools or payment providers. We do not control and are not responsible for their content, policies or practices. Your use of third-party services is governed by their own terms."] },
  { heading: "13. Disclaimers", paras: ["The Services are provided “as is” and “as available”. To the fullest extent permitted by law, Oppenhaus disclaims all warranties, express or implied, including fitness for a particular purpose, accuracy and non-infringement. We do not warrant that the Services will be uninterrupted, error-free or secure, or that any Expert will meet your requirements."] },
  { heading: "14. Limitation of liability", paras: ["To the fullest extent permitted by law, Oppenhaus will not be liable for any indirect, incidental, special, consequential or punitive damages, or for any loss arising from the advice, services, acts or omissions of any Expert, which are solely between you and the Expert. Our total aggregate liability arising out of or relating to the Services will not exceed the amount you paid to Oppenhaus in the twelve months preceding the event giving rise to the claim."] },
  { heading: "15. Indemnity", paras: ["You agree to indemnify and hold harmless Oppenhaus and its officers, employees and agents from any claims, losses, liabilities and expenses (including reasonable legal fees) arising out of your use of the Services, your content, or your breach of these Terms or of any applicable law."] },
  { heading: "16. Suspension & termination", paras: ["We may suspend or terminate your access to the Services at any time, with or without notice, if you breach these Terms, create risk or possible legal exposure for us, or if we discontinue the Services. You may stop using the Services at any time. Provisions that by their nature should survive termination will do so."] },
  { heading: "17. Changes to these Terms", paras: ["We may update these Terms from time to time. Material changes will be notified through the Services or by email, and the “last updated” date will change. Your continued use after changes take effect constitutes acceptance of the revised Terms."] },
  { heading: "18. Governing law & disputes", paras: ["These Terms are governed by the laws of the Republic of Kenya. The courts of Kenya will have exclusive jurisdiction over any dispute, subject to any right you may have to bring proceedings in your country of residence where required by applicable consumer law. We encourage you to contact us first so we can try to resolve any issue informally."] },
  { heading: "19. Contact", paras: ["Questions about these Terms can be sent to legal@oppenhaus.com, or by post to Oppenhaus, Westlands, Nairobi, Kenya."] },
];

export const PRIVACY_BODY: LegalSection[] = [
  { heading: "1. Our commitment", paras: ["Oppenhaus is built on trust, and that extends to how we handle your data. This policy explains what we collect, why, and your rights under the Kenya Data Protection Act, 2019."] },
  { heading: "2. Information we collect", paras: ["We collect the details you provide (name, contact, and what you need help with), account and billing information, and usage data such as searches and pages viewed."] },
  { heading: "3. How we use it", paras: ["We use your information to match you with experts, operate your account and subscription, improve the platform, and communicate with you. We do not sell your personal data."] },
  { heading: "4. Sharing with experts", paras: ["When you request an introduction, we share only the details needed to connect you with the relevant vetted expert, with your consent."] },
  { heading: "5. Data security & retention", paras: ["We use encryption and access controls to protect your data, and retain it only as long as necessary for the purposes described or as required by law."] },
  { heading: "6. Your rights", paras: ["You may access, correct, or request deletion of your personal data, and object to certain processing. Contact privacy@oppenhaus.com to exercise these rights."] },
  { heading: "7. Cookies", paras: ["We use essential and analytics cookies. You can control non-essential cookies through your browser or our consent banner."] },
];

export const EXPERT_TERMS_BODY: LegalSection[] = [
  { heading: "1. Eligibility", paras: ["To be listed, you must be a genuine, appropriately licensed real estate professional and pass the Oppenhaus vetting process for your category."] },
  { heading: "2. Verification & documentation", paras: ["You agree to provide accurate identity, licensing and track-record information, and to allow Oppenhaus to verify it against source registries and references."] },
  { heading: "3. The Oppenhaus Standard", paras: ["Listed experts commit to honest representation, transparent fees, client-first advice, and zero tolerance for fraud or misrepresentation. Breaches may result in suspension or permanent removal."] },
  { heading: "4. Listing fees", paras: ["The expert listing subscription is billed monthly and begins only after your application is approved. You may cancel anytime; your profile is delisted at the end of the billing period."] },
  { heading: "5. Introductions & conduct", paras: ["You agree to respond to introductions professionally and promptly. Client feedback and conduct are monitored and factored into your vetting tier at annual renewal."] },
  { heading: "6. Tier & renewal", paras: ["Your tier reflects verification depth and track record, and is re-confirmed annually. Oppenhaus may adjust or revoke a tier if standards are not maintained."] },
  { heading: "7. Contact", paras: ["Questions about participation can be sent to experts@oppenhaus.com."] },
];

// ---- Calculators (ported verbatim from Component.calcVals) ----

export function fmtKES(n: number) {
  if (!isFinite(n)) n = 0;
  return "KES " + Math.round(n).toLocaleString("en-KE");
}

export function pctStr(n: number) {
  return (isFinite(n) ? n : 0).toFixed(1) + "%";
}

export function amortMonthly(principal: number, annualRatePct: number, years: number) {
  const r = annualRatePct / 100 / 12;
  const n = years * 12;
  if (r === 0) return principal / n;
  return (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
}
