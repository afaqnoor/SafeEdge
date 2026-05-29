import Image from "next/image";

import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full relative overflow-hidden py-32 flex items-center justify-center min-h-[80vh]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-background to-background z-0 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8">
            Build Your Future With <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Modern Tech Skills
            </span>
          </h1>
          <p className="mt-6 text-xl md:text-2xl text-foreground/80 max-w-3xl mx-auto mb-10">
            Join the ultimate academy to learn practical modern technologies.
            Master React, Next.js, Graphic Design, and AI tools with industry
            experts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/courses"
              className="px-8 py-4 rounded-full bg-primary text-white text-lg font-semibold hover:bg-primary-hover transition-all shadow-[0_0_20px_rgba(37,99,235,0.6)] hover:scale-105"
            >
              Explore Courses
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 rounded-full bg-transparent border-2 border-primary text-primary text-lg font-semibold hover:bg-primary/10 transition-all hover:scale-105"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="w-full py-16 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6 rounded-2xl bg-background/50 border border-border shadow-lg transform hover:-translate-y-2 transition-all">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                500+
              </div>
              <div className="text-lg text-foreground/70">
                Students Enrolled
              </div>
            </div>
            <div className="p-6 rounded-2xl bg-background/50 border border-border shadow-lg transform hover:-translate-y-2 transition-all">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                20+
              </div>
              <div className="text-lg text-foreground/70">Expert Courses</div>
            </div>
            <div className="p-6 rounded-2xl bg-background/50 border border-border shadow-lg transform hover:-translate-y-2 transition-all">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                95%
              </div>
              <div className="text-lg text-foreground/70">
                Satisfaction Rate
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses Preview */}
      <section className="w-full py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Featured Courses
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                id: "rigger-1",
                title: "RIGGER 1",
                duration: "Flexible",
                fee: "60,000 PKR",
                level: "Advanced",
              },
              {
                id: "osha-level-3",
                title: "OSHA Level 3 Risk Assessment",
                duration: "Flexible",
                fee: "Contact Us",
                level: "All Levels",
              },
              {
                id: "iso-45001",
                title: "ISO 45001:2018 Health & Safety",
                duration: "Flexible",
                fee: "Contact Us",
                level: "Professional",
              },
            ].map((course, i) => (
              <div
                key={i}
                className="group rounded-2xl bg-card border border-border overflow-hidden hover:border-primary/50 transition-all hover:shadow-[0_0_30px_rgba(37,99,235,0.15)] flex flex-col"
              >
                <div className="h-48 bg-background relative overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent z-0 group-hover:scale-110 transition-transform duration-500"></div>
                  <span className="relative z-10 text-2xl font-bold text-foreground/50">
                    {course.title.split(" ")[0]}
                  </span>
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {course.title}
                  </h3>
                  <div className="space-y-2 mb-6 text-foreground/70">
                    <p className="flex justify-between">
                      <span>Duration:</span>{" "}
                      <span className="text-foreground">{course.duration}</span>
                    </p>
                    <p className="flex justify-between">
                      <span>Level:</span>{" "}
                      <span className="text-foreground">{course.level}</span>
                    </p>
                    <p className="flex justify-between">
                      <span>Fee:</span>{" "}
                      <span className="text-primary font-bold">
                        {course.fee}
                      </span>
                    </p>
                  </div>
                  <Link
                    href={`/courses/${course.id}`}
                    className="mt-auto w-full block text-center py-3 rounded-xl bg-background border border-border hover:bg-primary hover:text-white hover:border-primary transition-all"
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
              className="text-primary hover:text-primary-hover font-semibold inline-flex items-center group"
            >
              View All Courses
              <span className="ml-2 group-hover:translate-x-1 transition-transform">
                →
              </span>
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
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Student Reviews
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 rounded-2xl bg-background border border-border relative">
              <div className="text-4xl text-primary opacity-20 absolute top-4 right-4">
                "
              </div>
              <p className="text-lg text-foreground/80 italic mb-6">
                "The Next.js course completely transformed my career. The
                instructors are top-notch and the practical approach makes
                complex topics easy to understand."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold mr-4">
                  A
                </div>
                <div>
                  <h4 className="font-bold">Ahmed Khan</h4>
                  <p className="text-sm text-foreground/60">
                    Frontend Developer
                  </p>
                </div>
              </div>
            </div>
            <div className="p-8 rounded-2xl bg-background border border-border relative">
              <div className="text-4xl text-primary opacity-20 absolute top-4 right-4">
                "
              </div>
              <p className="text-lg text-foreground/80 italic mb-6">
                "Learning Graphic Design and AI tools here gave me the edge I
                needed. Highly recommend SafeEdge to anyone looking to upgrade
                their skills."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold mr-4">
                  S
                </div>
                <div>
                  <h4 className="font-bold">Sara Ali</h4>
                  <p className="text-sm text-foreground/60">
                    Creative Designer
                  </p>
                </div>
              </div>
            </div>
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
                q: "Do I need prior experience?",
                a: "Not at all! We have courses designed for absolute beginners as well as advanced learners.",
              },
              {
                q: "Will I get a certificate?",
                a: "Yes, upon successful completion of any course, you will receive a verified certificate.",
              },
              {
                q: "Are the classes online or physical?",
                a: "We offer both online and physical classes depending on the course you choose.",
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
