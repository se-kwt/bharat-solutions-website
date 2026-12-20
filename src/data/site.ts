/**
 * Bharat Solutions — all site copy and company facts.
 *
 * Source key:
 *   (no comment)              → taken verbatim from bharateksolutions.my.canva.site
 *   // Drafted copy — review  → newly written for this site; please review/approve
 *   // Slot — awaiting data   → optional block, hidden until you add real data
 */

export type IconName =
  | "code"
  | "phone"
  | "cloud"
  | "shield"
  | "chart"
  | "headset"
  | "team"
  | "agile"
  | "clock"
  | "timeline"
  | "blueprint"
  | "check-shield"
  | "wrench"
  | "mail"
  | "map-pin";

// ---------------------------------------------------------------------------
// Company
// ---------------------------------------------------------------------------
export const company = {
  name: "Bharat Solutions",
  tagline: "Empowering Digital Transformation",
  email: "contact@bharateksolutions.com",
  phone: "+91 9800001434",
  phoneHref: "tel:+919800001434",
  location: "Tirupati, Andhra Pradesh, India",
  // Drafted copy — review (short footer statement)
  footerStatement: "Innovative IT solutions for businesses across India and beyond.",
  // Slot — awaiting data: the Canva site shows X, LinkedIn and GitHub icons
  // but links them to "#". Add full URLs here and the icons appear automatically.
  social: {
    x: "",
    linkedin: "",
    github: "",
  },
  // Slot — awaiting data: set to true only if +91 9800001434 is on WhatsApp.
  whatsappEnabled: false,
} as const;

// Base URL for canonical/OG tags. Override with NEXT_PUBLIC_SITE_URL.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://bharateksolutions.com";

// ---------------------------------------------------------------------------
// SEO
// ---------------------------------------------------------------------------
export const seo = {
  // Drafted copy — review (Canva title was "Bharat Solutions - IT Solutions")
  title: "Bharat Solutions — IT Solutions for Your Business",
  // Drafted copy — review
  description:
    "Bharat Solutions delivers web development, mobile apps, cloud, cybersecurity, data analytics and 24/7 IT support for businesses across India and beyond. Based in Tirupati, Andhra Pradesh.",
  // Drafted copy — review
  ogDescription:
    "Cutting-edge technology solutions that drive growth, enhance efficiency, and transform businesses. Book a free consultation.",
  keywords: [
    "IT solutions",
    "web development",
    "mobile app development",
    "cloud solutions",
    "cybersecurity",
    "data analytics",
    "IT support",
    "Tirupati",
    "Andhra Pradesh",
    "India",
  ],
};

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------
export const nav = {
  links: [
    { label: "Services", href: "/services", hasMenu: true },
    { label: "About", href: "/about" },
    { label: "Process", href: "/#process" }, // Drafted copy — review (new section)
    { label: "Contact", href: "/contact" },
  ],
  primaryCta: { label: "Get Started", href: "/contact" },
  // Drafted copy — review (secondary action uses the real phone number)
  secondaryCta: { label: "Call us", href: company.phoneHref },
  // Drafted copy — review (dropdown footer line)
  menuFooter: {
    text: "Not sure which service fits? We'll help you scope it.",
    cta: { label: "Book a free consultation", href: "/contact" },
    // Drafted copy — review
    overview: { label: "View all services", href: "/services" },
  },
};

// ---------------------------------------------------------------------------
// Hero
// ---------------------------------------------------------------------------
export const hero = {
  eyebrow: "Empowering Digital Transformation",
  title: "Innovative IT Solutions for Your Business",
  // Phrase within the title shown in the accent colour (highlighted on the Canva site too)
  titleHighlight: "IT Solutions",
  description:
    "We deliver cutting-edge technology solutions that drive growth, enhance efficiency, and transform businesses across India and beyond.",
  primaryCta: { label: "Start Your Project", href: "/contact" },
  secondaryCta: { label: "Our Services", href: "/services" },
  // Drafted copy — review (labels inside the decorative hero mockup)
  visual: {
    label: "Illustration of a Bharat Solutions project workspace showing a project moving from discovery to launch across web, mobile and cloud.",
    projectName: "Your project",
    phase: "Sprint in progress",
    tracks: [
      { name: "Discovery & planning", status: "Complete" },
      { name: "Design & architecture", status: "Complete" },
      { name: "Build — web & mobile", status: "In progress" },
      { name: "Cloud deployment", status: "Up next" },
    ],
    footer: "24/7 support after launch",
  },
};

// ---------------------------------------------------------------------------
// Highlights bar (sits under the hero)
// ---------------------------------------------------------------------------
export const highlights = {
  // Drafted copy — review (label for the strip)
  label: "Delivering technology across India and beyond",
  stats: [
    { value: "150+", label: "Projects Delivered" },
    { value: "50+", label: "Happy Clients" },
    { value: "10+", label: "Years Experience" },
  ],
  // Slot — awaiting data: add client logos ({ name, src }) to show a logo strip.
  clientLogos: [] as { name: string; src: string }[],
};

// ---------------------------------------------------------------------------
// Why choose us — 3 pillars
// ---------------------------------------------------------------------------
export const pillars = {
  eyebrow: "About Us",
  // Heading split so the lead phrase takes the accent colour.
  titleLead: "Why Choose",
  titleRest: "Bharat Solutions?",
  items: [
    {
      icon: "team" as IconName,
      title: "Expert Team",
      summary: "Certified professionals with diverse technical expertise",
      // Drafted copy — review (expansion of the Canva one-liner)
      body: "Developers, designers and strategists work as one team, so every project gets the right expertise at every stage.",
    },
    {
      icon: "agile" as IconName,
      title: "Agile Methodology",
      summary: "Flexible approach ensuring timely delivery",
      // Drafted copy — review
      body: "We work in short, transparent sprints with regular demos, so you see progress early and can change direction without losing time.",
    },
    {
      icon: "clock" as IconName,
      title: "24/7 Support",
      summary: "Round-the-clock assistance for all your needs",
      // Drafted copy — review
      body: "Your systems don't keep office hours, and neither does our support. Help is a call or email away, day or night.",
    },
  ],
};

// ---------------------------------------------------------------------------
// Problem → solution showcase (About narrative)
// ---------------------------------------------------------------------------
export const showcase = {
  // Drafted copy — review
  eyebrow: "Your technology partner",
  // Drafted copy — review
  titleLead: "One partner",
  titleRest: "for your entire digital journey",
  // Canva "About Us" paragraph
  body: "With over a decade of experience in the IT industry, Bharat Solutions has established itself as a trusted partner for businesses seeking digital transformation. Our team of expert developers, designers, and strategists work together to deliver solutions that exceed expectations.",
  // Drafted copy — review
  problem:
    "Growing businesses often juggle separate vendors for their website, apps, hosting and security, which means gaps, delays and nobody owning the whole picture.",
  // Drafted copy — review
  points: [
    "Web, mobile, cloud, security and data under one roof",
    "One accountable team from first workshop to long-term support",
    "Solutions shaped around your goals, not a template",
  ],
  cta: { label: "More about us", href: "/about" },
  // Drafted copy — review (labels in the decorative diagram)
  diagram: {
    label: "Diagram showing Bharat Solutions connecting web, mobile, cloud, cybersecurity, data analytics and IT support around your business.",
    center: "Your business",
    nodes: ["Web", "Mobile", "Cloud", "Security", "Data", "Support"],
  },
};

// ---------------------------------------------------------------------------
// Process — 01 / 02 / 03
// ---------------------------------------------------------------------------
// Drafted copy — review (entire section: the Canva site does not list process steps;
// it is built from its "free consultation", "Agile Methodology" and "24/7 Support" claims)
export const processSection = {
  eyebrow: "How we work",
  titleLead: "From first conversation",
  titleRest: "to long-term success",
  description:
    "A clear, three-step engagement that keeps you informed at every stage, from the first call to life after launch.",
  steps: [
    {
      number: "01",
      tab: "Discover & plan",
      title: "Understand your goals, then plan the right solution",
      body: "It starts with a free consultation. We learn how your business works, where technology is holding you back and what success looks like, then turn that into a clear plan.",
      outcomes: [
        "Free consultation with our team",
        "Requirements and scope you can review",
        "Recommended technology approach",
        "Transparent timeline and estimate",
      ],
      visual: { title: "Project plan", rows: ["Goals agreed", "Scope defined", "Timeline shared"] },
    },
    {
      number: "02",
      tab: "Build in agile sprints",
      title: "Design and build in short, visible sprints",
      body: "Our developers, designers and strategists build your solution in focused sprints. You see working software early and give feedback while it still matters.",
      outcomes: [
        "Regular demos of working features",
        "Design and development in one team",
        "Quality checks built into every sprint",
        "Flexibility to adjust priorities",
      ],
      visual: { title: "Sprint board", rows: ["Design review", "Feature build", "Quality checks"] },
    },
    {
      number: "03",
      tab: "Launch & support",
      title: "Launch with confidence, supported around the clock",
      body: "We deploy, monitor and hand over with documentation and training. After launch, our 24/7 support keeps your systems running smoothly as you grow.",
      outcomes: [
        "Smooth, planned go-live",
        "Documentation and team handover",
        "24/7 technical support",
        "Ongoing improvements as you scale",
      ],
      visual: { title: "Live & supported", rows: ["Deployed", "Monitored", "Supported 24/7"] },
    },
  ],
  cta: { label: "Start Your Project", href: "/contact" },
};

// ---------------------------------------------------------------------------
// Services
// ---------------------------------------------------------------------------
export const services = {
  eyebrow: "What We Offer",
  title: "Our Services",
  description: "Comprehensive IT solutions tailored to meet your unique business needs",
  items: [
    {
      slug: "web-development",
      icon: "code" as IconName,
      title: "Web Development",
      description:
        "Custom websites and web applications built with modern technologies for optimal performance.",
      // Drafted copy — review
      bullets: ["Business websites & portals", "Custom web applications", "Performance & SEO-ready builds"],
    },
    {
      slug: "mobile-apps",
      icon: "phone" as IconName,
      title: "Mobile Apps",
      description:
        "Native and cross-platform mobile applications that deliver exceptional user experiences.",
      // Drafted copy — review
      bullets: ["iOS and Android apps", "Cross-platform development", "UX design and app store launch"],
    },
    {
      slug: "cloud-solutions",
      icon: "cloud" as IconName,
      title: "Cloud Solutions",
      description: "Scalable cloud infrastructure and migration services for modern businesses.",
      // Drafted copy — review
      bullets: ["Cloud migration planning", "Scalable infrastructure setup", "Cost and performance tuning"],
    },
    {
      slug: "cybersecurity",
      icon: "shield" as IconName,
      title: "Cybersecurity",
      description: "Comprehensive security solutions to protect your digital assets and data.",
      // Drafted copy — review
      bullets: ["Security assessments", "Data protection practices", "Access and threat safeguards"],
    },
    {
      slug: "data-analytics",
      icon: "chart" as IconName,
      title: "Data Analytics",
      description: "Turn your data into actionable insights with our advanced analytics solutions.",
      // Drafted copy — review
      bullets: ["Dashboards and reporting", "Data integration", "Insights for decision-making"],
    },
    {
      slug: "it-support",
      icon: "headset" as IconName,
      title: "IT Support",
      description: "24/7 technical support and maintenance to keep your systems running smoothly.",
      // Drafted copy — review
      bullets: ["Round-the-clock help desk", "Maintenance and updates", "System monitoring"],
    },
  ],
  // Drafted copy — review (card link label; Canva used "Learn More")
  cardCta: "Learn more",
  // Drafted copy — review
  overviewCta: { label: "View all services", href: "/services" },
};

// ---------------------------------------------------------------------------
// Proof band — outcomes + philosophy note (no testimonials on the Canva site)
// ---------------------------------------------------------------------------
export const proof = {
  // Drafted copy — review
  eyebrow: "By the numbers",
  // Drafted copy — review
  title: "Built on trust, measured by results",
  stats: [
    { value: "98%", label: "Client Satisfaction" },
    { value: "24/7", label: "Support Available" },
    { value: "50+", label: "Team Members" },
    { value: "15+", label: "Industries Served" },
  ],
  // Drafted copy — review (philosophy note in place of a testimonial; unattributed on purpose)
  philosophy: {
    label: "Our approach",
    quote:
      "Technology should make running your business simpler, not harder. We listen first, build what genuinely moves you forward, and stay with you long after launch.",
    signature: "The Bharat Solutions team",
  },
  // Slot — awaiting data: real client testimonials ({ quote, name, role, company }).
  testimonials: [] as { quote: string; name: string; role: string; company: string }[],
};

// ---------------------------------------------------------------------------
// FAQ
// ---------------------------------------------------------------------------
// Drafted copy — review (entire section)
export const faq = {
  eyebrow: "FAQ",
  title: "Questions, answered",
  description: "Can't find what you're looking for? Our team is happy to help.",
  cta: { label: "Ask us anything", href: "/contact" },
  items: [
    {
      q: "What does the free consultation include?",
      a: "A conversation with our team about your goals, current systems and challenges. We'll share our recommended approach and next steps, with no obligation to continue.",
    },
    {
      q: "Do you work with businesses outside India?",
      a: "Yes. We're based in Tirupati, Andhra Pradesh, and work with businesses across India and beyond. Most collaboration happens remotely through calls, demos and shared project tools.",
    },
    {
      q: "How long does a typical project take?",
      a: "It depends on scope. A focused website can move quickly, while a custom platform or migration takes longer. You'll receive a transparent timeline after the discovery stage, before any build work begins.",
    },
    {
      q: "Can you improve or take over an existing website, app or system?",
      a: "Yes. We can review what you already have, recommend improvements and either enhance it or plan a careful migration, whichever serves your business better.",
    },
    {
      q: "What happens after launch?",
      a: "We stay with you. Our 24/7 support and maintenance keep your systems running smoothly, and we can keep improving your product as your business grows.",
    },
    {
      q: "How do we get started?",
      a: "Send us a message through our contact page, email contact@bharateksolutions.com or call +91 9800001434. We'll arrange a free consultation at a time that suits you.",
    },
  ],
};

// ---------------------------------------------------------------------------
// Delivery standards — 4-item grid (no certifications listed on Canva)
// ---------------------------------------------------------------------------
// Drafted copy — review (entire section)
export const standards = {
  title: "Our delivery standards",
  description:
    "The commitments we bring to every engagement, whatever its size, so you always know what to expect from us.",
  cta: { label: "Start a conversation", href: "/contact" },
  items: [
    {
      icon: "timeline" as IconName,
      title: "Transparent timelines",
      body: "Clear scope, honest estimates and regular progress updates, so there are no surprises.",
    },
    {
      icon: "blueprint" as IconName,
      title: "Tailored architecture",
      body: "Solutions designed around your business needs and built to scale as you grow.",
    },
    {
      icon: "check-shield" as IconName,
      title: "Security-minded engineering",
      body: "Protecting your digital assets and data is considered from the first line of code.",
    },
    {
      icon: "wrench" as IconName,
      title: "Ongoing support",
      body: "Maintenance, updates and 24/7 assistance that keep your systems running smoothly.",
    },
  ],
};

// ---------------------------------------------------------------------------
// CTA band
// ---------------------------------------------------------------------------
export const ctaBand = {
  // Canva contact subhead, used as the band headline
  title: "Ready to transform your business?",
  description: "Contact us today for a free consultation.",
  primaryCta: { label: "Start Your Project", href: "/contact" },
  secondaryCta: { label: "Call +91 9800001434", href: company.phoneHref },
};

// ---------------------------------------------------------------------------
// Contact
// ---------------------------------------------------------------------------
export const contact = {
  eyebrow: "Get In Touch",
  title: "Let's Build Something Great Together",
  description: "Ready to transform your business? Contact us today for a free consultation.",
  details: [
    { icon: "mail" as IconName, label: "Email Us", value: company.email, href: `mailto:${company.email}` },
    { icon: "phone" as IconName, label: "Call Us", value: company.phone, href: company.phoneHref },
    { icon: "map-pin" as IconName, label: "Visit Us", value: company.location, href: null },
  ],
  form: {
    fields: {
      name: { label: "Full Name", placeholder: "John Doe" },
      email: { label: "Email Address", placeholder: "john@example.com" },
      subject: { label: "Subject", placeholder: "How can we help?" },
      message: { label: "Message", placeholder: "Tell us about your project..." },
    },
    submit: "Send Message",
    // Drafted copy — review
    submitting: "Sending…",
    success: "Thank you! Your message has been sent successfully.",
    // Drafted copy — review
    successDetail: "We'll get back to you shortly to arrange your free consultation.",
    // Drafted copy — review
    fallbackTitle: "Almost there",
    // Drafted copy — review
    fallbackReopen: "Open the email again",
    // Drafted copy — review
    fallback:
      "Our online form isn't connected yet, so we've opened your email app with your message ready to send. If it didn't open, email us at contact@bharateksolutions.com.",
    // Drafted copy — review
    error: "Something went wrong while sending your message. Please try again or email us directly.",
    // Drafted copy — review
    privacyNote: "We'll only use your details to reply to your enquiry.",
  },
};

// ---------------------------------------------------------------------------
// Footer
// ---------------------------------------------------------------------------
export const footer = {
  columns: [
    {
      title: "Services",
      links: services.items.map((s) => ({ label: s.title, href: `/services/${s.slug}` })),
    },
    {
      title: "Company",
      links: [
        { label: "Home", href: "/" },
        { label: "About", href: "/about" },
        { label: "Services", href: "/services" },
        { label: "Process", href: "/#process" },
        { label: "FAQ", href: "/contact#faq" },
        { label: "Contact", href: "/contact" },
      ],
    },
  ],
  contactTitle: "Contact",
  socialLabel: "Follow us on social media",
  rights: "All rights reserved.",
  backToTop: "Back to top",
};

// ---------------------------------------------------------------------------
// Inner pages
// ---------------------------------------------------------------------------

// Drafted copy — review (entire About page apart from the Canva "About Us" paragraph)
export const aboutPage = {
  meta: {
    title: "About Us",
    description:
      "Bharat Solutions is a Tirupati-based IT company with over a decade of experience helping businesses across India and beyond with web, mobile, cloud, security, data and support.",
  },
  eyebrow: "About Us",
  title: "A trusted partner for digital transformation",
  // Canva "About Us" paragraph
  intro: showcase.body,
  story: {
    eyebrow: "Our story",
    titleLead: "Over a decade",
    titleRest: "of building technology that works",
    paragraphs: [
      "Bharat Solutions grew out of a simple idea: businesses deserve one technology partner who understands the whole picture, not a patchwork of vendors who each see a single piece.",
      "From our base in Tirupati, Andhra Pradesh, we work with organisations across India and beyond, bringing developers, designers and strategists together on every engagement.",
    ],
  },
  missionVision: [
    {
      label: "Our mission",
      body: "To deliver cutting-edge technology solutions that drive growth, enhance efficiency and transform businesses.",
    },
    {
      label: "Our vision",
      body: "To be the partner businesses in India and beyond trust first when technology decides what comes next.",
    },
  ],
  values: {
    eyebrow: "What we value",
    title: "The principles behind every project",
    items: [
      { title: "Listen first", body: "We start with your goals and constraints, and recommend only what genuinely moves you forward." },
      { title: "Build in the open", body: "Short sprints, regular demos and honest updates mean you always know where things stand." },
      { title: "Own the outcome", body: "One accountable team stays with your project from the first workshop to long-term support." },
      { title: "Keep improving", body: "Technology changes quickly. We keep learning so your systems keep pace with your business." },
    ],
  },
  reach: {
    eyebrow: "Where we work",
    title: "Rooted in Tirupati, working across India and beyond",
    body: "Most collaboration happens remotely through calls, demos and shared project tools, so distance is never a barrier to working together.",
  },
};

// Drafted copy — review
export const servicesPage = {
  meta: {
    title: "Services",
    description:
      "Web development, mobile apps, cloud solutions, cybersecurity, data analytics and 24/7 IT support from Bharat Solutions, tailored to your business.",
  },
  eyebrow: services.eyebrow,
  title: "IT services built around your business",
  // Canva services subhead
  intro: services.description,
};

// Drafted copy — review (detail pages: expanded from the Canva one-line service descriptions)
export const serviceDetails: Record<
  string,
  {
    intro: string;
    capabilities: { title: string; body: string }[];
    deliverables: string[];
    idealFor: string;
  }
> = {
  "web-development": {
    intro:
      "Your website is often the first conversation a customer has with your business. We design and build fast, reliable websites and web applications that make that conversation count.",
    capabilities: [
      { title: "Business websites", body: "Clear, responsive sites that explain what you do and turn visitors into enquiries." },
      { title: "Web applications & portals", body: "Custom tools for customers, partners or staff, built around how your business really works." },
      { title: "E-commerce & integrations", body: "Online ordering, payments and connections to the systems you already use." },
      { title: "Performance & SEO-ready builds", body: "Accessible, quick-loading pages with the technical foundations search engines look for." },
    ],
    deliverables: ["Responsive design for every screen size", "Content management you can update yourself", "Launch, hosting setup and handover", "Ongoing maintenance and support"],
    idealFor: "Businesses launching a new site, replacing an outdated one, or moving a manual process online.",
  },
  "mobile-apps": {
    intro:
      "We build native and cross-platform mobile apps that feel effortless to use, from the first idea and prototype through to app store launch and beyond.",
    capabilities: [
      { title: "iOS and Android apps", body: "Native apps that take full advantage of each platform when performance matters most." },
      { title: "Cross-platform development", body: "One shared codebase for both platforms, so you reach more users sooner." },
      { title: "UX and interface design", body: "Journeys designed around your users, tested early and refined before build." },
      { title: "Launch and updates", body: "App store submission, release management and improvements after launch." },
    ],
    deliverables: ["Clickable prototype before development", "Apps for iOS, Android or both", "Back-end and API integration", "App store release and support"],
    idealFor: "Businesses that want to serve customers on the move, or give field teams better tools.",
  },
  "cloud-solutions": {
    intro:
      "Move to the cloud with confidence. We plan, migrate and run scalable infrastructure that grows with your business and keeps costs under control.",
    capabilities: [
      { title: "Cloud migration", body: "A careful, phased move from on-premise or legacy hosting with minimal disruption." },
      { title: "Scalable infrastructure", body: "Environments that scale up for busy periods and down when demand is quiet." },
      { title: "Cost and performance tuning", body: "Regular reviews that keep your cloud fast and your monthly bill predictable." },
      { title: "Backup and recovery", body: "Planned backups and recovery steps so your data and services stay available." },
    ],
    deliverables: ["Assessment and migration plan", "Infrastructure setup and configuration", "Monitoring and alerts", "Documentation and handover"],
    idealFor: "Businesses outgrowing their current hosting, or running systems that are costly to maintain.",
  },
  cybersecurity: {
    intro:
      "Protect your digital assets and data with practical security that fits how your business works, from assessments to everyday safeguards.",
    capabilities: [
      { title: "Security assessments", body: "A clear review of your systems that highlights risks and prioritises what to fix first." },
      { title: "Data protection", body: "Practices and controls that keep customer and business data safe." },
      { title: "Access management", body: "The right people get the right access, with safeguards against misuse." },
      { title: "Threat safeguards", body: "Monitoring, updates and protections that reduce the chance of an incident." },
    ],
    deliverables: ["Risk assessment report", "Prioritised improvement plan", "Implementation of safeguards", "Guidance for your team"],
    idealFor: "Businesses handling customer data, or anyone unsure how well their systems are protected.",
  },
  "data-analytics": {
    intro:
      "Turn your data into actionable insights. We bring scattered data together and present it in dashboards and reports that help you decide with confidence.",
    capabilities: [
      { title: "Dashboards and reporting", body: "Clear, always-current views of the numbers that matter to your business." },
      { title: "Data integration", body: "Connect spreadsheets, apps and databases into one reliable source of truth." },
      { title: "Insights for decisions", body: "Analysis that answers real questions about customers, operations and growth." },
      { title: "Automated reporting", body: "Regular reports delivered automatically, so nobody has to build them by hand." },
    ],
    deliverables: ["Data audit and plan", "Integrated data sources", "Interactive dashboards", "Training for your team"],
    idealFor: "Businesses with data spread across tools, or decisions still made on gut feeling.",
  },
  "it-support": {
    intro:
      "Keep your systems running smoothly with 24/7 technical support and maintenance, so your team can focus on the work that matters.",
    capabilities: [
      { title: "Round-the-clock help desk", body: "Help is a call or email away, day or night, whenever something goes wrong." },
      { title: "Maintenance and updates", body: "Regular updates and checks that prevent problems before they start." },
      { title: "System monitoring", body: "We watch your critical systems and respond quickly when something needs attention." },
      { title: "Ongoing improvements", body: "Practical recommendations that keep your technology aligned with your growth." },
    ],
    deliverables: ["24/7 support access", "Scheduled maintenance", "Monitoring and incident response", "Regular health reports"],
    idealFor: "Businesses without an in-house IT team, or teams that need cover outside office hours.",
  },
};

// Drafted copy — review
export const serviceDetailCopy = {
  capabilitiesEyebrow: "What's included",
  capabilitiesTitle: "How we can help",
  deliverablesTitle: "What you get",
  idealForLabel: "Ideal for",
  processTitle: "How we deliver it",
  relatedTitle: "Explore other services",
  enquireLabel: "Enquire about this service",
  backLabel: "All services",
};

// Drafted copy — review
export const contactPage = {
  meta: {
    title: "Contact",
    description:
      "Contact Bharat Solutions for a free consultation. Email contact@bharateksolutions.com or call +91 9800001434.",
  },
  eyebrow: contact.eyebrow,
  title: "Let's talk about your project",
  // Canva contact subhead
  intro: contact.description,
  responseNote: "We reply to every enquiry, usually within one working day.",
};
