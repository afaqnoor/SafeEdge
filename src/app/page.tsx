import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full relative overflow-hidden py-32 flex items-center justify-center min-h-[80vh]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-background to-background z-0 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="inline-block px-5 py-2 rounded-full bg-primary/15 border border-primary/30 text-primary text-sm font-semibold mb-6">
            🛡️ ISDC &amp; IOSH Accredited Training Center
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8">
            Your Safety Career{" "}<br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Starts Here
            </span>
          </h1>
          <p className="mt-6 text-xl md:text-2xl text-foreground/80 max-w-3xl mx-auto mb-10">
            Internationally recognised HSE certifications — IOSH, OSHA, ISO,
            Fire Safety, First Aid &amp; more. Protecting lives through
            world-class safety training.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/courses"
              className="px-8 py-4 rounded-full bg-primary text-white text-lg font-semibold hover:bg-primary-hover transition-all shadow-[0_0_20px_rgba(37,99,235,0.6)] hover:scale-105"
            >
              Explore Courses
            </Link>
            <a
              href="https://wa.me/923181999166"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full font-semibold text-lg text-white hover:scale-105 transition-all flex items-center justify-center gap-2"
              style={{ backgroundColor: "#25D366" }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" className="w-5 h-5 fill-white">
                <path d="M16 3C9.373 3 4 8.373 4 15c0 2.385.668 4.61 1.832 6.5L4 29l7.75-1.813A11.93 11.93 0 0 0 16 28c6.627 0 12-5.373 12-12S22.627 3 16 3zm5.894 16.567c-.246.692-1.438 1.323-1.963 1.375-.494.05-1.025.225-3.438-.718-2.9-1.12-4.757-4.082-4.9-4.274-.143-.19-1.163-1.548-1.163-2.953s.73-2.094.99-2.38a1.07 1.07 0 0 1 .775-.363c.194 0 .387.003.556.01.18.008.42-.068.66.503.245.58.83 2.012.902 2.158.072.146.12.316.023.508-.097.19-.146.308-.29.474-.144.167-.302.372-.432.5-.144.14-.294.292-.126.573.169.281.747 1.232 1.604 1.995 1.103.983 2.034 1.288 2.315 1.432.282.144.447.12.612-.072.165-.194.706-.822.895-1.104.189-.282.378-.235.637-.142.26.094 1.65.778 1.932.92.281.143.47.213.54.331.07.12.07.694-.175 1.386z" />
              </svg>
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="w-full py-16 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="p-6 rounded-2xl bg-background/50 border border-border shadow-lg transform hover:-translate-y-2 transition-all">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">1000+</div>
              <div className="text-lg text-foreground/70">Professionals Certified</div>
            </div>
            <div className="p-6 rounded-2xl bg-background/50 border border-border shadow-lg transform hover:-translate-y-2 transition-all">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">18+</div>
              <div className="text-lg text-foreground/70">HSE Courses</div>
            </div>
            <div className="p-6 rounded-2xl bg-background/50 border border-border shadow-lg transform hover:-translate-y-2 transition-all">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">98%</div>
              <div className="text-lg text-foreground/70">Pass Rate</div>
            </div>
            <div className="p-6 rounded-2xl bg-background/50 border border-border shadow-lg transform hover:-translate-y-2 transition-all">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">5★</div>
              <div className="text-lg text-foreground/70">Student Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses Preview */}
      <section className="w-full py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Featured{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                Courses
              </span>
            </h2>
            <p className="text-foreground/60 mt-3 max-w-xl mx-auto">
              Industry-recognised HSE &amp; safety certifications trusted by
              professionals worldwide.
            </p>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full mt-6"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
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
            ].map((course) => (
              <div
                key={course.id}
                className="group rounded-2xl bg-card border border-border overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(37,99,235,0.15)] flex flex-col"
              >
                {/* Banner Thumbnail */}
                <div
                  className={`relative h-52 bg-gradient-to-br ${course.gradient} overflow-hidden flex flex-col justify-between p-4`}
                >
                  {/* Top row */}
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
                  {/* Title */}
                  <div className="z-10 relative">
                    <span className="text-3xl">{course.icon}</span>
                    <h3 className="text-white font-black text-xl leading-tight mt-1">
                      International Award in
                    </h3>
                    <p className="text-white font-black text-2xl leading-tight">{course.title}</p>
                    <p className="font-black text-xl leading-tight" style={{ color: course.accent }}>
                      {course.subtitle}
                    </p>
                  </div>
                  {/* Decorative circles */}
                  <div className="absolute -bottom-6 -right-6 w-28 h-28 rounded-full opacity-10" style={{ backgroundColor: course.accent }} />
                  <div className="absolute -top-4 -left-4 w-20 h-20 rounded-full opacity-10" style={{ backgroundColor: course.accent }} />
                </div>

                {/* Highlights */}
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

                {/* Footer */}
                <div className="p-5 flex-grow flex flex-col gap-4">
                  <div className="flex items-center justify-between text-sm text-foreground/60">
                    <span>⏱️ {course.duration}</span>
                    <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-semibold border border-primary/20">
                      {course.level}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-foreground/50 text-sm">💰 Fee:</span>
                    <span className="text-primary font-black text-lg">{course.fee}</span>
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

          <div className="text-center mt-12">
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-white font-bold hover:bg-primary-hover transition-all hover:shadow-[0_0_20px_rgba(37,99,235,0.5)] hover:-translate-y-0.5"
            >
              View All 18 Courses
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="w-full py-24 bg-card border-y border-border relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">What Our Graduates Say</h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                text: "The IOSH Managing Safely course at SafeEdge was outstanding. The trainers have real industry experience and the practical sessions prepared me perfectly for my new safety manager role.",
                name: "Ahmed Khan",
                role: "HSE Manager – Oil & Gas",
                initial: "A",
                stars: 5,
              },
              {
                text: "I completed the OSHA 30 Hours course and landed a job within 2 weeks. SafeEdge's training is world-class and the certificate is recognised internationally. Highly recommended!",
                name: "Sara Malik",
                role: "Safety Officer – Construction",
                initial: "S",
                stars: 5,
              },
              {
                text: "The Bundle Package at 111,000 PKR is incredible value. I'm now certified in Fire Safety, First Aid, Confined Space and more. SafeEdge changed my career completely.",
                name: "Usman Raza",
                role: "HSE Coordinator – Manufacturing",
                initial: "U",
                stars: 5,
              },
            ].map((review, i) => (
              <div key={i} className="p-8 rounded-2xl bg-background border border-border relative hover:border-primary/30 transition-colors">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: review.stars }).map((_, s) => (
                    <span key={s} className="text-yellow-400 text-lg">★</span>
                  ))}
                </div>
                <div className="text-4xl text-primary opacity-20 absolute top-4 right-4">&ldquo;</div>
                <p className="text-foreground/80 italic mb-6">&ldquo;{review.text}&rdquo;</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold mr-4">
                    {review.initial}
                  </div>
                  <div>
                    <h4 className="font-bold">{review.name}</h4>
                    <p className="text-sm text-foreground/60">{review.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
          </div>
          <div className="space-y-6">
            {[
              {
                q: "Are the certificates internationally recognised?",
                a: "Yes! All our certifications are internationally recognised — including IOSH, OSHA, ISO, HABC, and ISDC qualifications accepted worldwide.",
              },
              {
                q: "What is the Bundle Package and what does it include?",
                a: "The Bundle Package for 111,000 PKR includes all 18 HSE courses: IOSH, OSHA 30H, OSHA 48H, Fire Safety, Risk Assessment, First Aid, Confined Space, WPR, ISO Lead Auditor 45001, PTW, and more.",
              },
              {
                q: "Do I need prior experience to enroll?",
                a: "Most of our courses have no prerequisites. Beginner and intermediate courses are open to everyone. Some professional-level courses may require basic HSE knowledge.",
              },
              {
                q: "Are classes online or in-person?",
                a: "We offer both classroom-based and online training depending on the course. Contact us on WhatsApp (03181999166) for scheduling details.",
              },
              {
                q: "How do I enroll or get more information?",
                a: "Simply WhatsApp us at 03181999166, email info@isdc.uk, or visit our Contact page. Our team responds within a few hours.",
              },
            ].map((faq, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors"
              >
                <h3 className="text-xl font-bold mb-2 flex items-center">
                  <span className="text-primary mr-3 text-2xl">•</span> {faq.q}
                </h3>
                <p className="text-foreground/70 ml-7">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
