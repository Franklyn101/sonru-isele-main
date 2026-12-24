// Everything the admin dashboard can edit, with the original wording and
// images as defaults. A field that has never been edited shows its default.

type TextOptions = { long?: boolean; hint?: string };

const text = <const K extends string>(key: K, label: string, value: string, options: TextOptions = {}) => ({
  kind: "text" as const,
  key,
  label,
  value,
  ...options,
});

/** `alt` is the image description; null marks a purely decorative image. */
const image = <const K extends string>(key: K, label: string, value: string, alt: string | null) => ({
  kind: "image" as const,
  key,
  label,
  value,
  alt,
});

const pageHeader = <const P extends string>(
  page: P,
  d: { image: string; alt: string; eyebrow: string; title: string; highlight: string; description: string },
) => ({
  title: "Top banner",
  fields: [
    image(`${page}.header.image`, "Banner photo", d.image, d.alt),
    text(`${page}.header.eyebrow`, "Small heading", d.eyebrow),
    text(`${page}.header.title`, "Title", d.title),
    text(`${page}.header.highlight`, "Title, gold part", d.highlight),
    text(`${page}.header.description`, "Intro text", d.description, { long: true }),
  ],
});

const stat = <const K extends string>(key: K, label: string, number: string, caption: string) => [
  text(`${key}.value`, `${label}: number`, number),
  text(`${key}.label`, `${label}: caption`, caption),
];

const card = <const K extends string>(key: K, label: string, title: string, body: string) => [
  text(`${key}.title`, `${label}: title`, title),
  text(`${key}.body`, `${label}: text`, body, { long: true }),
];

const testimonial = <const K extends string>(
  key: K,
  title: string,
  d: { image: string; name: string; role: string; quote: string },
) => ({
  title,
  fields: [
    image(`${key}.image`, "Photo", d.image, null),
    text(`${key}.name`, "Name", d.name),
    text(`${key}.role`, "Role and place", d.role),
    text(`${key}.quote`, "Quote", d.quote, { long: true }),
  ],
});

const impactPillar = <const K extends string>(
  key: K,
  heading: string,
  d: { image: string; alt: string; title: string; body: string; metric: string; metricLabel: string },
) => ({
  title: heading,
  fields: [
    image(`${key}.image`, "Photo", d.image, d.alt),
    text(`${key}.title`, "Title", d.title),
    text(`${key}.body`, "Text", d.body, { long: true }),
    text(`${key}.metric`, "Number", d.metric),
    text(`${key}.metricLabel`, "Number caption", d.metricLabel),
  ],
});

const story = <const K extends string>(key: K, heading: string, tag: string, title: string, body: string) => ({
  title: heading,
  fields: [
    text(`${key}.tag`, "Label", tag),
    text(`${key}.title`, "Title", title),
    text(`${key}.body`, "Text", body, { long: true }),
  ],
});

export const sections = [
  {
    id: "home",
    title: "Home",
    path: "/",
    groups: [
      {
        title: "Main banner",
        fields: [
          image(
            "home.hero.image",
            "Background photo",
            "/assets/hero-community.jpg",
            "Joyful children of a Nigerian community gathering at sunset, representing the people Sonru Isele Charity Foundation serves",
          ),
          text("home.hero.title", "Title", "SONRU ISELE"),
          text("home.hero.highlight", "Title, gold part", "CHARITY FOUNDATION"),
          text("home.hero.tagline", "Tagline", "“Lend a Hand, Light a Life.”"),
          text(
            "home.hero.description",
            "Intro text",
            "Advancing inclusive human development across Nigeria through healthcare, education, enterprise support, infrastructure, accommodation, and youth empowerment.",
            { long: true },
          ),
        ],
      },
      {
        title: "Numbers on the banner",
        fields: [
          ...stat("home.stats.1", "First", "500+", "Lives Impacted"),
          ...stat("home.stats.2", "Second", "16", "Communities Reached"),
          ...stat("home.stats.3", "Third", "100+", "Youth Empowered"),
          ...stat("home.stats.4", "Fourth", "22", "Projects Completed"),
        ],
      },
      {
        title: "Who we are",
        fields: [
          image("home.about.image", "Photo", "/assets/gallery-1.jpg", "Volunteers distributing food in a Nigerian village"),
          text("home.about.title", "Title", "A foundation built on"),
          text("home.about.highlight", "Title, gold part", "love and dignity."),
          text(
            "home.about.body",
            "Text",
            "Sonru Isele Charity Foundation is a Nigerian humanitarian organization advancing inclusive human development bringing healthcare, education, enterprise support and dignified accommodation to underserved communities.",
            { long: true },
          ),
          text("home.about.years", "Badge number", "12+"),
          text("home.about.yearsLabel", "Badge caption", "years of compassionate service"),
        ],
      },
      {
        title: "Mission and vision",
        fields: [
          text("home.purpose.title", "Section title", "Why we exist, and where we're going."),
          text(
            "home.mission.body",
            "Mission",
            "Accessible healthcare, quality education, enterprise support and dignified infrastructure for underserved Nigerian communities.",
            { long: true },
          ),
          text(
            "home.vision.body",
            "Vision",
            "A Nigeria where every individual is empowered to live with dignity, opportunity and the freedom to thrive.",
            { long: true },
          ),
        ],
      },
      {
        title: "Four pillars",
        fields: [
          text("home.pillars.title", "Section title", "Four pillars."),
          text("home.pillars.highlight", "Section title, gold part", "One mission."),
          ...card(
            "home.pillars.1",
            "First",
            "Healthcare",
            "improving access to quality healthcare through medical outreach, health education and emergency support for individuals and communities in need",
          ),
          ...card(
            "home.pillars.2",
            "Second",
            "Infrastructure",
            "Financial support for Dignified accommodation and development and improvement of community facilities.",
          ),
          ...card(
            "home.pillars.3",
            "Third",
            "Education",
            "Scholarships, support for school clubs and digital skills training",
          ),
          ...card(
            "home.pillars.4",
            "Fourth",
            "Social Support",
            "provision of financial and material assistance to widows and elderly persons, helping them meet essential needs and live with greater dignity.security and hope.",
          ),
        ],
      },
      testimonial("testimonials.1", "Testimonial 1", {
        image: "/assets/pastorgodgift.jpeg",
        name: "Pastor Godgift",
        role: "Community member, Delta",
        quote:
          "Their medical outreach reached our village when no one else would. My grandmother is alive today because of their care.",
      }),
      testimonial("testimonials.2", "Testimonial 2", {
        image: "/assets/msdeborah.jpeg",
        name: "MS Deborah",
        role: "Entrepreneur, Delta",
        quote:
          "The micro-grant gave my tailoring business a real start. Two years later I employ three other women from my street.",
      }),
      testimonial("testimonials.3", "Testimonial 3", {
        image: "/assets/mr morfort.jpeg",
        name: "Mr morfort",
        role: "Partner, Delta",
        quote:
          "Partnering with SONRU ISELE has been one of the most transparent and impact-focused experiences of my career.",
      }),
      {
        title: "Closing banner",
        fields: [
          image("home.cta.image", "Background photo", "/assets/gallery-4.jpg", null),
          text("home.cta.title", "Title", "Lend a hand."),
          text("home.cta.highlight", "Title, gold part", "Light a life."),
          text("home.cta.body", "Text", "Every gift writes a new chapter for a family in Nigeria.", { long: true }),
        ],
      },
    ],
  },
  {
    id: "about",
    title: "About",
    path: "/about",
    groups: [
      pageHeader("about", {
        image: "/assets/hero-community.jpg",
        alt: "SONRU ISELE volunteers gathered with community members in Nigeria",
        eyebrow: "Who We Are",
        title: "A movement of",
        highlight: "quiet, daily compassion.",
        description:
          "Sonru Isele Charity Foundation began with a simple idea: that lifting one neighbor lifts a whole community. A decade later, that idea has become a Nigerian humanitarian movement.",
      }),
      {
        title: "Photo collage",
        fields: [
          image("about.collage.1", "Large photo", "/assets/impact-enterprise.jpg", "Volunteers in green t-shirts distributing food to villagers"),
          image("about.collage.2", "Tall photo", "/assets/gallery-3.jpg", "Mother holding her smiling baby at a free medical checkup"),
          image("about.collage.3", "Wide photo", "/assets/gallery-4.jpg", "Community gathering under a large tree at sunset"),
          text("about.years", "Badge number", "12+"),
          text("about.yearsLabel", "Badge caption", "years of compassionate service across Nigeria"),
        ],
      },
      {
        title: "Our story",
        fields: [
          text("about.story.title", "Title", "A foundation built on"),
          text("about.story.highlight", "Title, gold part", "love, dignity"),
          text("about.story.titleEnd", "Title, ending", "and lasting impact."),
          text(
            "about.story.body",
            "Text",
            "Sonru Isele Charity Foundation is a Nigerian humanitarian organization committed to advancing inclusive human development. From quiet beginnings — one family lifting another we have grown into a movement that brings healthcare, education, enterprise support, and dignified accommodation to underserved communities.",
            { long: true },
          ),
          text(
            "about.quote.body",
            "Quote",
            "“We do not ask how big our help can be. We ask how deeply it can heal one life, one home, one community at a time.”",
            { long: true },
          ),
          text("about.quote.author", "Quote credit", "— Founder's note, Sonru Isele Charity Foundation"),
        ],
      },
      {
        title: "At a glance",
        fields: [
          text("about.facts.title", "Section title", "The foundation, in numbers."),
          text("about.facts.location", "Based in", "Ogulagha Delta State, Nigeria"),
          text("about.facts.team", "Team & volunteers", "180+"),
          text("about.facts.founded", "Founded", "2025"),
          text("about.facts.programs", "Active programs", "12"),
        ],
      },
      {
        title: "Closing banner",
        fields: [text("about.cta.title", "Title", "Want to learn how we work, and where every gift goes?")],
      },
    ],
  },
  {
    id: "impact",
    title: "Impact",
    path: "/impact",
    groups: [
      pageHeader("impact", {
        image: "/assets/impact-health.jpg",
        alt: "Healthcare workers tending to patients at a SONRU ISELE medical outreach",
        eyebrow: "Our Impact",
        title: "Measured by lives changed,",
        highlight: "not dollars spent.",
        description:
          "Every program is built around real outcomes and every outcome is verified at the community level.",
      }),
      {
        title: "Four pillars",
        fields: [
          text("impact.pillars.title", "Section title", "Four pillars."),
          text("impact.pillars.highlight", "Section title, gold part", "One mission."),
          text(
            "impact.pillars.body",
            "Section text",
            "Every programme is designed to create meaningful and lasting impact. Here’s how your support helps transform lives across Nigeria.",
            { long: true },
          ),
        ],
      },
      impactPillar("impact.pillars.1", "Pillar 1", {
        image: "/assets/impact-infrastructure.jpg",
        alt: "Nurse caring for an elderly patient during a community health outreach",
        title: "Healthcare Support",
        body: "Free medical outreach, healthcare support, and emergency assistance for communities in need.",
        metric: "120+",
        metricLabel: "patients treated",
      }),
      impactPillar("impact.pillars.2", "Pillar 2", {
        image: "/assets/impact-education.jpg",
        alt: "African schoolchildren smiling at their desks in a bright classroom",
        title: "Education & Skills",
        body: "School fees support, educational activities, scholarships, school clubs, and digital-skills training.",
        metric: "400+",
        metricLabel: "students supported",
      }),
      impactPillar("impact.pillars.3", "Pillar 3", {
        image: "/assets/impact-enterprise.jpg",
        alt: "Young African entrepreneur smiling beside her sewing machine in a tailoring shop",
        title: "Enterprise Support",
        body: "Micro-grants, mentorship and equipment for women and youth entrepreneurs.",
        metric: "30+",
        metricLabel: "businesses funded",
      }),
      impactPillar("impact.pillars.4", "Pillar 4", {
        image: "/assets/infraimg2.jpg",
        alt: "Newly built community housing in a Nigerian village with residents outside",
        title: "Widows & Elderly",
        body: "Provision of financial and material assistance to widows and elderly persons, helping them meet essential needs and live with greater dignity, security, and hope.",
        metric: "21+",
        metricLabel: "homes & facilities built",
      }),
      {
        title: "Stories from the field",
        fields: [text("impact.stories.title", "Section title", "Real lives. Real outcomes.")],
      },
      story(
        "impact.stories.1",
        "Story 1",
        "Healthcare",
        "Care When It Matters Most",
        "Through our free medical outreach and healthcare support, individuals and communities receive access to essential medical attention and emergency assistance where it is needed most.",
      ),
      story(
        "impact.stories.2",
        "Story 2",
        "Education",
        "Supporting Every Step of the Journey",
        "From school fees support and educational activities to scholarships, school clubs, and digitalskills training, we help create opportunities for students and young people to learn, grow, and build a brighter future..",
      ),
      story(
        "impact.stories.3",
        "Story 3",
        "Enterprise",
        "Turning Support into Opportunity",
        "Through micro-grants, business support, mentorship, and equipment, we help entrepreneurs strengthen their businesses, create livelihoods, and contribute to the wellbeing of their communiies..",
      ),
      {
        title: "Closing banner",
        fields: [text("impact.cta.title", "Title", "Your support builds the next story.")],
      },
    ],
  },
  {
    id: "gallery",
    title: "Gallery",
    path: "/gallery",
    groups: [
      pageHeader("gallery", {
        image: "/assets/gallery-3.jpg",
        alt: "Children laughing during a SONRU ISELE outreach program",
        eyebrow: "In Pictures",
        title: "Moments from",
        highlight: "the field.",
        description: "A growing archive of the people, partners and places that make this work possible.",
      }),
      {
        title: "Gallery section",
        fields: [
          text("gallery.section.title", "Section title", "Moments from the field."),
          text(
            "gallery.section.body",
            "Section text",
            "Photographs from outreach programs, youth empowerment and community development across Nigeria.",
            { long: true },
          ),
          text("gallery.cta.title", "Closing banner title", "Help us capture the next chapter."),
        ],
      },
    ],
  },
  {
    id: "get-involved",
    title: "Get Involved",
    path: "/get-involved",
    groups: [
      pageHeader("involved", {
        image: "/assets/impact-enterprise.jpg",
        alt: "A SONRU ISELE volunteer mentoring a young entrepreneur",
        eyebrow: "Join the Mission",
        title: "There's a place",
        highlight: "for every kind of helper.",
        description: "Whether you have an hour, a skill, or a business there's a meaningful way to lend a hand.",
      }),
      {
        title: "Ways to help",
        fields: [
          ...card(
            "involved.ways.1",
            "First",
            "Volunteer",
            "Individuals can volunteer their time, skills, expertise, and passion to support our programmes, serve communities, and contribute meaningfully to creating lasting change.",
          ),
          ...card(
            "involved.ways.2",
            "Second",
            "Partner",
            "Companies, NGOs, and faith-based organisations can collaborate with us to co-design impactful programmes, extend our reach, and create lasting change.",
          ),
          ...card(
            "involved.ways.3",
            "Third",
            "Corporate giving",
            "Corporate Giving Support meaningful impact through matched gifts, payroll giving, and CSR sponsorship of dedicate programmes.",
          ),
          ...card(
            "involved.ways.4",
            "Fourth",
            "Advocate",
            "Share our stories, champion our causes, host a fundraiser, and help amplify the voices of the communities we serve.",
          ),
        ],
      },
      {
        title: "Join the mission",
        fields: [
          text("involved.join.title", "Title", "Lend a hand."),
          text("involved.join.highlight", "Title, gold part", "Light a life."),
          text(
            "involved.join.body",
            "Text",
            "Whether you give your time, your skills, or your support — every contribution writes a new chapter for a family in Nigeria.",
            { long: true },
          ),
          text("involved.volunteerEmail", "Volunteer applications go to", "volunteer@sonruisele.org", {
            hint: "The email address the volunteer form writes to.",
          }),
        ],
      },
    ],
  },
  {
    id: "donate",
    title: "Donate",
    path: "/donate",
    groups: [
      pageHeader("donate", {
        image: "/assets/impact-infrastructure.jpg",
        alt: "A newly built community home funded by SONRU ISELE donors",
        eyebrow: "Lend a Hand",
        title: "Light a life",
        highlight: "today.",
        description:
          "Every gift large or small, one time or monthly translates directly into healthcare, education, enterprise and homes for Nigerian families.",
      }),
    ],
  },
  {
    id: "site",
    title: "Logo & contact",
    path: "/",
    groups: [
      {
        title: "Logo",
        fields: [image("site.logo", "Logo (top menu and footer)", "/assets/logo.png", null)],
      },
      {
        title: "Footer",
        fields: [
          text(
            "site.footer.about",
            "Short description",
            "A Nigerian humanitarian foundation lending a hand and lighting lives through healthcare, education, enterprise and dignified accommodation.",
            { long: true },
          ),
          text("site.footer.tagline", "Tagline", "“Lend a Hand, Light a Life.”"),
        ],
      },
      {
        title: "Contact details",
        fields: [
          text("site.address", "Address", "1,Letthemsay Country Home Kala Ogulagha Quarters, Delta State"),
          text("site.email", "Email", "sonruiselecharityfoundation@gmail.com"),
          text("site.phone1", "Phone 1", "+234 8181022649"),
          text("site.phone2", "Phone 2", "+234 8156710856", { hint: "Leave empty to hide it." }),
        ],
      },
    ],
  },
];

export type Field = (typeof sections)[number]["groups"][number]["fields"][number];
export type ImageField = Extract<Field, { kind: "image" }>;
export type TextField = Extract<Field, { kind: "text" }>;
export type ImageKey = ImageField["key"];
export type TextKey = TextField["key"];

export type GalleryItem = { src: string; alt: string; span: GallerySpan };
export type GallerySpan = "" | "row-span-2" | "col-span-2";
export const gallerySpans: { value: GallerySpan; label: string }[] = [
  { value: "", label: "Normal" },
  { value: "row-span-2", label: "Tall" },
  { value: "col-span-2", label: "Wide" },
];

const community = "Community members working together on a project";

export const defaultGallery: GalleryItem[] = [
  { src: "/assets/gallery-1.jpg", alt: "Outreach: distributing food packages to a village", span: "row-span-2" },
  { src: "/assets/gallery-2.jpg", alt: "Youth in a digital-skills training workshop", span: "" },
  { src: "/assets/gallery-3.jpg", alt: "Mother and baby at a free medical checkup", span: "" },
  { src: "/assets/gallery-4.jpg", alt: "Community gathering under a tree at sunset", span: "col-span-2" },
  { src: "/assets/WhatsApp Image 2026-09-14 at 11.11.25 AM.jpeg", alt: "Local leader addressing the community", span: "" },
  { src: "/assets/WhatsApp Image 2026-09-14 at 11.11.26 AM.jpeg", alt: "Volunteers helping with a community project", span: "row-span-2" },
  { src: "/assets/WhatsApp Image 2026-09-14 at 11.11.29 AM.jpeg", alt: "Local community members participating in a meeting", span: "" },
  { src: "/assets/WhatsApp Image 2026-09-14 at 11.11.30 AM.jpeg", alt: community, span: "" },
  { src: "/assets/WhatsApp Image 2026-09-14 at 11.11.31 AM.jpeg", alt: community, span: "col-span-2" },
  { src: "/assets/gallery-14.jpeg", alt: community, span: "col-span-2" },
  { src: "/assets/gallery-19.jpeg", alt: community, span: "col-span-2" },
  { src: "/assets/gallery-20.jpeg", alt: community, span: "" },
  { src: "/assets/gallery-21.jpeg", alt: community, span: "row-span-2" },
  { src: "/assets/gallery-22.jpeg", alt: community, span: "" },
  { src: "/assets/gallery-23.jpeg", alt: community, span: "col-span-2" },
  { src: "/assets/impact-health.jpg", alt: "Children walking with joy after receiving school materials", span: "" },
  { src: "/assets/impact-enterprise.jpg", alt: "the education of young children is our priority", span: "row-span-2" },
  { src: "/assets/impact-education.jpg", alt: "Children smiling in a classroom", span: "" },
];
