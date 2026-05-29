export const metadata = {
  title: "About Us | SafeEdge",
  description:
    "Learn about our mission to teach practical modern technologies.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col items-center py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
            About{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              SafeEdge
            </span>
          </h1>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="space-y-16">
          <section className="bg-card border border-border rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary to-secondary"></div>
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Who We Are</h2>
            <p className="text-lg text-foreground/80 leading-relaxed">
              We help students learn practical modern technologies like React,
              Next.js, Graphic Designing, and AI tools. Our goal is to bridge
              the gap between traditional education and industry requirements by
              providing hands-on, project-based training.
            </p>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-background/50 border border-border rounded-2xl p-8 hover:border-primary/50 transition-colors">
              <h3 className="text-2xl font-bold mb-4 text-primary">
                Our Mission
              </h3>
              <p className="text-foreground/70">
                To empower the next generation of tech professionals with the
                skills they need to succeed in a rapidly evolving digital
                landscape. We believe in quality, accessible, and practical
                education for everyone.
              </p>
            </div>

            <div className="bg-background/50 border border-border rounded-2xl p-8 hover:border-primary/50 transition-colors">
              <h3 className="text-2xl font-bold mb-4 text-primary">
                Our Teaching Style
              </h3>
              <p className="text-foreground/70">
                We believe in "learning by doing". Our courses are heavily
                project-oriented, meaning you won't just learn theory, but you
                will build real-world applications that you can show off in your
                portfolio.
              </p>
            </div>
          </section>

          <section className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-8">
              Our Experience
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                "5+ Years Industry Experience",
                "100+ Successful Projects",
                "Top-rated Instructors",
                "Industry-standard Curriculum",
              ].map((item, i) => (
                <div
                  key={i}
                  className="px-6 py-3 rounded-full bg-primary/10 border border-primary/30 text-foreground font-medium"
                >
                  {item}
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
