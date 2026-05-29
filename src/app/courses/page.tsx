import Link from "next/link";

export const metadata = {
  title: "Courses | SafeEdge",
  description:
    "Explore our HSE & safety courses including IOSH, OSHA, ISO, Fire Safety, First Aid, Confined Space, and more. Certified training for a safer workplace.",
};

const courses = [
  {
    id: "rigger-1",
    title: "RIGGER 1",
    subtitle: "ISDC Qualification",
    duration: "Flexible",
    fee: "60,000 PKR",
    level: "Advanced",
    badge: "ISDC",
    icon: "🏗️",
    gradient: "from-[#0a2a4a] via-[#1a4a7a] to-[#0d3b6e]",
    accent: "#f97316",
    highlights: [
      "Advanced rigging operations",
      "Load calculation & sling angles",
      "ISDC internationally recognised",
      "Practical assessment included",
    ],
  },
  {
    id: "rigger-2",
    title: "RIGGER 2",
    subtitle: "ISDC Qualification",
    duration: "Flexible",
    fee: "45,000 PKR",
    level: "Intermediate",
    badge: "ISDC",
    icon: "⛓️",
    gradient: "from-[#0a2a4a] via-[#1a4a7a] to-[#0d3b6e]",
    accent: "#f97316",
    highlights: [
      "Intermediate rigging techniques",
      "Signal & communication skills",
      "ISDC certification awarded",
      "Hands-on practical training",
    ],
  },
  {
    id: "rigger-3",
    title: "RIGGER 3",
    subtitle: "ISDC Qualification",
    duration: "Flexible",
    fee: "35,000 PKR",
    level: "Beginner",
    badge: "ISDC",
    icon: "🔩",
    gradient: "from-[#0a2a4a] via-[#1a4a7a] to-[#0d3b6e]",
    accent: "#f97316",
    highlights: [
      "Rigging fundamentals & basics",
      "Equipment inspection skills",
      "Entry-level ISDC certification",
      "No prior experience required",
    ],
  },
  {
    id: "osha-level-3",
    title: "OSHA Level 3",
    subtitle: "Risk Assessment",
    duration: "Flexible",
    fee: "Contact Us",
    level: "All Levels",
    badge: "OSHA",
    icon: "📋",
    gradient: "from-[#0d2137] via-[#1a3a5c] to-[#0a2a4a]",
    accent: "#f97316",
    highlights: [
      "Internationally recognised program",
      "Identify & evaluate workplace risks",
      "Develop risk control strategies",
      "Ideal for safety professionals",
    ],
  },
  {
    id: "osha-train-trainer",
    title: "OSHA Train",
    subtitle: "and Trainer",
    duration: "48 Hours",
    fee: "25,000 PKR",
    level: "Professional",
    badge: "OSHA",
    icon: "🎓",
    gradient: "from-[#0d2137] via-[#1a3a5c] to-[#0a2a4a]",
    accent: "#f97316",
    highlights: [
      "Become a certified OSHA trainer",
      "Train-the-trainer methodology",
      "48-hour intensive program",
      "Workplace safety leadership",
    ],
  },
  {
    id: "iso-9001",
    title: "ISO 9001:2015",
    subtitle: "Quality Management",
    duration: "Flexible",
    fee: "Contact Us",
    level: "Professional",
    badge: "ISO",
    icon: "🏆",
    gradient: "from-[#0d2137] via-[#16325a] to-[#091e3a]",
    accent: "#22c55e",
    highlights: [
      "QMS implementation & auditing",
      "Process improvement techniques",
      "Customer satisfaction focus",
      "Globally recognised standard",
    ],
  },
  {
    id: "iso-14001",
    title: "ISO 14001:2015",
    subtitle: "Environmental Mgt.",
    duration: "Flexible",
    fee: "Contact Us",
    level: "Professional",
    badge: "ISO",
    icon: "🌿",
    gradient: "from-[#0a2e1a] via-[#0f3d22] to-[#0d2a18]",
    accent: "#22c55e",
    highlights: [
      "Environmental management system",
      "Reduce environmental impact",
      "Legal compliance framework",
      "ISO lead auditor pathway",
    ],
  },
  {
    id: "iso-45001",
    title: "ISO 45001:2018",
    subtitle: "Health & Safety",
    duration: "Flexible",
    fee: "Contact Us",
    level: "Professional",
    badge: "ISO",
    icon: "🛡️",
    gradient: "from-[#0d1f4a] via-[#1a2f6a] to-[#0a1a40]",
    accent: "#3b82f6",
    highlights: [
      "OH&S management system",
      "Hazard identification & control",
      "Worker participation framework",
      "Internationally recognised",
    ],
  },
  {
    id: "iosh-managing-safely",
    title: "IOSH",
    subtitle: "Managing Safely",
    duration: "Flexible",
    fee: "Contact Us",
    level: "Professional",
    badge: "IOSH",
    icon: "👷",
    gradient: "from-[#0a2a4a] via-[#0d3560] to-[#091e38]",
    accent: "#f97316",
    highlights: [
      "Internationally recognised cert.",
      "Safety management skills",
      "Suitable for managers & supervisors",
      "Globally accepted qualification",
    ],
  },
  {
    id: "osha-30-hours",
    title: "OSHA 30 Hours",
    subtitle: "General Industry",
    duration: "30 Hours",
    fee: "Contact Us",
    level: "Professional",
    badge: "OSHA",
    icon: "🏭",
    gradient: "from-[#0d2137] via-[#1a3a5c] to-[#0a2a4a]",
    accent: "#f97316",
    highlights: [
      "OSHA-accredited 30-hour program",
      "Hazard recognition & control",
      "Workplace safety regulations",
      "Certificate of completion awarded",
    ],
  },
  {
    id: "osha-48-hours",
    title: "OSHA 48 Hours",
    subtitle: "Train & Trainer",
    duration: "48 Hours",
    fee: "Contact Us",
    level: "Professional",
    badge: "OSHA",
    icon: "📢",
    gradient: "from-[#0d2137] via-[#1a3a5c] to-[#0a2a4a]",
    accent: "#f97316",
    highlights: [
      "Advanced trainer certification",
      "Deliver safety training sessions",
      "OSHA compliance expertise",
      "48-hour structured program",
    ],
  },
  {
    id: "fire-safety-level-2",
    title: "Fire Safety",
    subtitle: "Level 2",
    duration: "Flexible",
    fee: "Contact Us",
    level: "Intermediate",
    badge: "HABC",
    icon: "🔥",
    gradient: "from-[#3a0a00] via-[#5c1500] to-[#2a0800]",
    accent: "#f97316",
    highlights: [
      "Fire prevention & risk principles",
      "Emergency evacuation procedures",
      "Use of fire extinguishers",
      "Accredited Level 2 certification",
    ],
  },
  {
    id: "risk-assessment-level-2",
    title: "Risk Assessment",
    subtitle: "Level 2",
    duration: "Flexible",
    fee: "Contact Us",
    level: "Intermediate",
    badge: "HABC",
    icon: "⚠️",
    gradient: "from-[#0a2a4a] via-[#1a4060] to-[#0d3050]",
    accent: "#f97316",
    highlights: [
      "Internationally recognised program",
      "Identify & evaluate workplace risks",
      "Develop practical RA skills",
      "Ideal for safety beginners",
    ],
  },
  {
    id: "first-aid-level-2",
    title: "First Aid",
    subtitle: "Level 2",
    duration: "Flexible",
    fee: "Contact Us",
    level: "Intermediate",
    badge: "QA",
    icon: "🩺",
    gradient: "from-[#0a2e20] via-[#0f3d2a] to-[#091e18]",
    accent: "#22c55e",
    highlights: [
      "CPR & AED certified training",
      "Wound care & casualty management",
      "Emergency response procedures",
      "Internationally recognised cert.",
    ],
  },
  {
    id: "confined-space-level-2",
    title: "Confined Space",
    subtitle: "Level 2",
    duration: "Flexible",
    fee: "Contact Us",
    level: "Intermediate",
    badge: "HABC",
    icon: "🕳️",
    gradient: "from-[#1a1a2e] via-[#2a2a4a] to-[#111128]",
    accent: "#a78bfa",
    highlights: [
      "Confined space entry legislation",
      "Atmospheric monitoring skills",
      "Rescue & evacuation procedures",
      "Level 2 certificate awarded",
    ],
  },
  {
    id: "wpr",
    title: "WPR",
    subtitle: "Work Permit Receiver",
    duration: "Flexible",
    fee: "Contact Us",
    level: "Professional",
    badge: "PTW",
    icon: "📝",
    gradient: "from-[#0a2040] via-[#0f2d5a] to-[#091830]",
    accent: "#f97316",
    highlights: [
      "Permit to Work system mastery",
      "Hazardous work authorisation",
      "Isolation & lockout procedures",
      "Essential for oil & gas industry",
    ],
  },
  {
    id: "iso-lead-auditor-45001",
    title: "ISO Lead Auditor",
    subtitle: "45001",
    duration: "Flexible",
    fee: "Contact Us",
    level: "Professional",
    badge: "ISO",
    icon: "🔍",
    gradient: "from-[#0d1f4a] via-[#1a2f6a] to-[#0a1a40]",
    accent: "#3b82f6",
    highlights: [
      "Lead audit teams confidently",
      "OH&S audit planning & reporting",
      "ISO 45001 in-depth expertise",
      "Globally recognised credential",
    ],
  },
  {
    id: "permit-to-work",
    title: "Permit to Work",
    subtitle: "(PTW)",
    duration: "Flexible",
    fee: "Contact Us",
    level: "Professional",
    badge: "PTW",
    icon: "🔐",
    gradient: "from-[#0a2040] via-[#0f2d5a] to-[#091830]",
    accent: "#f97316",
    highlights: [
      "PTW system design & management",
      "Hot work & cold work permits",
      "Safety critical task control",
      "Industry-standard compliance",
    ],
  },
];

export default function CoursesPage() {
  return (
    <div className="flex flex-col items-center py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
            Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Courses
            </span>
          </h1>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto mb-8">
            Industry-recognised HSE &amp; safety certifications designed to
            protect lives and meet regulatory standards.
          </p>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        {/* ── Package Deal Banner ── */}
        <div className="relative mb-16 rounded-3xl overflow-hidden border border-primary/40 shadow-[0_0_60px_rgba(37,99,235,0.2)]">
          <div
            className="absolute inset-0 bg-gradient-to-r from-primary/30 via-secondary/20 to-primary/30 animate-pulse"
            style={{ animationDuration: "4s" }}
          ></div>
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 p-8 md:p-10">
            <div className="flex-1 text-center md:text-left">
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 text-primary text-sm font-semibold mb-4 border border-primary/30">
                🎯 Special Bundle Package
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold mb-3">
                All 18 Courses –{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                  One Price
                </span>
              </h2>
              <p className="text-foreground/70 max-w-xl">
                Enroll in our complete HSE training bundle and get certified
                across all major safety disciplines. Perfect for individuals and
                corporate teams.
              </p>
              <ul className="mt-4 flex flex-wrap gap-2 justify-center md:justify-start">
                {[
                  "IOSH",
                  "OSHA 30H",
                  "OSHA 48H",
                  "Fire Safety",
                  "Risk Assessment",
                  "First Aid",
                  "Confined Space",
                  "WPR",
                  "ISO 45001 LA",
                  "PTW",
                  "+8 more",
                ].map((tag) => (
                  <li
                    key={tag}
                    className="px-3 py-1 rounded-full bg-background/60 border border-border text-foreground/60 text-xs font-medium"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col items-center gap-4">
              <div className="text-center">
                <p className="text-foreground/50 text-sm line-through mb-1">
                  Individual Total: ~350,000 PKR
                </p>
                <p className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-primary to-secondary">
                  111,000
                </p>
                <p className="text-xl font-bold text-foreground/80 -mt-1">
                  PKR
                </p>
                <p className="text-green-400 text-sm font-semibold mt-1">
                  Save over 68%!
                </p>
              </div>
              <Link
                href="/contact"
                className="px-8 py-4 rounded-2xl bg-primary text-white font-bold text-lg hover:bg-primary-hover transition-all shadow-[0_0_20px_rgba(37,99,235,0.5)] hover:shadow-[0_0_35px_rgba(37,99,235,0.7)] hover:-translate-y-1"
              >
                Enroll in Bundle
              </Link>
            </div>
          </div>
        </div>

        {/* ── Course Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <div
              key={course.id}
              className="group rounded-2xl bg-card border border-border overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(37,99,235,0.15)] flex flex-col"
            >
              {/* ── Banner Thumbnail ── */}
              <div
                className={`relative h-52 bg-gradient-to-br ${course.gradient} overflow-hidden flex flex-col justify-between p-4`}
              >
                {/* Top row: badge left, SafeEdge right */}
                <div className="flex items-start justify-between z-10 relative">
                  <span
                    className="px-3 py-1.5 rounded-md text-white text-xs font-black tracking-widest"
                    style={{ backgroundColor: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)" }}
                  >
                    {course.badge}
                  </span>
                  <div className="flex items-center gap-1.5 bg-white/10 border border-white/20 rounded-xl px-2.5 py-1.5 backdrop-blur-sm">
                    <span className="text-white text-xs">🛡️</span>
                    <div>
                      <p className="text-white text-[9px] font-black leading-none">SafeEdge</p>
                      <p className="text-white/70 text-[8px] leading-none">Training Center</p>
                    </div>
                  </div>
                </div>

                {/* Centre: big icon + course name */}
                <div className="z-10 relative">
                  <span className="text-3xl">{course.icon}</span>
                  <h3 className="text-white font-black text-xl leading-tight mt-1">
                    International Award in
                  </h3>
                  <p className="text-white font-black text-2xl leading-tight">
                    {course.title}
                  </p>
                  <p
                    className="font-black text-xl leading-tight"
                    style={{ color: course.accent }}
                  >
                    {course.subtitle}
                  </p>
                </div>

                {/* bg decorative circles */}
                <div
                  className="absolute -bottom-6 -right-6 w-28 h-28 rounded-full opacity-10"
                  style={{ backgroundColor: course.accent }}
                />
                <div
                  className="absolute -top-4 -left-4 w-20 h-20 rounded-full opacity-10"
                  style={{ backgroundColor: course.accent }}
                />
              </div>

              {/* ── Highlights strip ── */}
              <div className="bg-background/60 border-b border-border px-4 py-3">
                <ul className="space-y-1">
                  {course.highlights.map((h, i) => (
                    <li key={i} className="flex items-center text-xs text-foreground/70">
                      <span className="mr-2" style={{ color: course.accent }}>•</span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              {/* ── Card footer ── */}
              <div className="p-5 flex-grow flex flex-col gap-4">
                <div className="flex items-center justify-between text-sm text-foreground/60">
                  <span>⏱️ {course.duration}</span>
                  <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-semibold border border-primary/20">
                    {course.level}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-foreground/50 text-sm">💰 Fee:</span>
                  <span className="text-primary font-black text-lg">
                    {course.fee}
                  </span>
                </div>
                <Link
                  href={`/courses/${course.id}`}
                  className="mt-auto w-full block text-center py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary-hover transition-all hover:-translate-y-0.5 hover:shadow-[0_4px_15px_rgba(37,99,235,0.4)]"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
