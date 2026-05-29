import Link from "next/link";

export const metadata = {
  title: "Course Details | SafeEdge",
  description: "Learn more about our practical tech courses.",
};

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const coursesData: Record<
    string,
    {
      title: string;
      duration: string;
      fee: string;
      level: string;
      requirements: string;
    }
  > = {
    "rigger-1": {
      title: "RIGGER 1",
      duration: "Flexible",
      fee: "60,000 PKR",
      level: "Advanced",
      requirements: "Basic Knowledge",
    },
    "rigger-2": {
      title: "RIGGER 2",
      duration: "Flexible",
      fee: "45,000 PKR",
      level: "Intermediate",
      requirements: "Basic Knowledge",
    },
    "rigger-3": {
      title: "RIGGER 3",
      duration: "Flexible",
      fee: "35,000 PKR",
      level: "Beginner",
      requirements: "None",
    },
    "osha-level-3": {
      title: "OSHA Level 3 (Risk Assessment)",
      duration: "Flexible",
      fee: "Contact Us",
      level: "All Levels",
      requirements: "None",
    },
    "osha-train-trainer": {
      title: "OSHA Train and Trainer",
      duration: "48 hours",
      fee: "25,000 PKR",
      level: "Professional",
      requirements: "OSHA Basics",
    },
    "iso-9001": {
      title: "ISO 9001:2015 (Quality Management System)",
      duration: "Flexible",
      fee: "Contact Us",
      level: "Professional",
      requirements: "Management Basics",
    },
    "iso-14001": {
      title: "ISO 14001:2015 (Environmental Management System)",
      duration: "Flexible",
      fee: "Contact Us",
      level: "Professional",
      requirements: "Management Basics",
    },
    "iso-45001": {
      title: "ISO 45001:2018 (Occupational Health & Safety)",
      duration: "Flexible",
      fee: "Contact Us",
      level: "Professional",
      requirements: "Management Basics",
    },
    "iosh-managing-safely": {
      title: "IOSH (Managing Safely)",
      duration: "Flexible",
      fee: "Contact Us",
      level: "Professional",
      requirements: "None",
    },
    "osha-30-hours": {
      title: "OSHA 30 Hours (General Industry)",
      duration: "30 Hours",
      fee: "Contact Us",
      level: "Professional",
      requirements: "None",
    },
    "osha-48-hours": {
      title: "OSHA 48 Hours (Train & Trainer)",
      duration: "48 Hours",
      fee: "Contact Us",
      level: "Professional",
      requirements: "OSHA Basics",
    },
    "fire-safety-level-2": {
      title: "Fire Safety (Level 2)",
      duration: "Flexible",
      fee: "Contact Us",
      level: "Intermediate",
      requirements: "None",
    },
    "risk-assessment-level-2": {
      title: "Risk Assessment (Level 2)",
      duration: "Flexible",
      fee: "Contact Us",
      level: "Intermediate",
      requirements: "None",
    },
    "first-aid-level-2": {
      title: "First Aid (Level 2)",
      duration: "Flexible",
      fee: "Contact Us",
      level: "Intermediate",
      requirements: "None",
    },
    "confined-space-level-2": {
      title: "Confined Space (Level 2)",
      duration: "Flexible",
      fee: "Contact Us",
      level: "Intermediate",
      requirements: "None",
    },
    "wpr": {
      title: "WPR (Work Permit Receiver)",
      duration: "Flexible",
      fee: "Contact Us",
      level: "Professional",
      requirements: "None",
    },
    "iso-lead-auditor-45001": {
      title: "ISO Lead Auditor 45001",
      duration: "Flexible",
      fee: "Contact Us",
      level: "Professional",
      requirements: "ISO 45001 Knowledge",
    },
    "permit-to-work": {
      title: "Permit to Work (PTW)",
      duration: "Flexible",
      fee: "Contact Us",
      level: "Professional",
      requirements: "None",
    },
  };

  const course = coursesData[id] || {
    title: "Course Details",
    duration: "TBD",
    fee: "Contact Us",
    level: "All Levels",
    requirements: "None",
  };

  return (
    <div className="flex flex-col items-center py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="mb-12">
          <Link
            href="/courses"
            className="text-foreground/70 hover:text-primary transition-colors inline-flex items-center mb-6"
          >
            <span className="mr-2">←</span> Back to all courses
          </Link>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              {course.title}
            </span>{" "}
            Course
          </h1>
          <div className="w-24 h-1 bg-primary rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="text-3xl font-bold mb-6 flex items-center">
                <span className="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center mr-4 text-lg">
                  1
                </span>
                Course Overview
              </h2>
              <div className="bg-card border border-border rounded-2xl p-6 text-foreground/80 leading-relaxed">
                <p>
                  This comprehensive {course.title} course is designed to take
                  you from fundamentals to advanced concepts. You'll learn the
                  industry best practices, modern tools, and techniques required
                  to build professional-grade applications and projects. Our
                  hands-on approach ensures you're ready for the job market.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-6 flex items-center">
                <span className="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center mr-4 text-lg">
                  2
                </span>
                What You'll Learn
              </h2>
              <div className="bg-card border border-border rounded-2xl p-6">
                <ul className="space-y-4">
                  {[
                    `Core concepts of ${course.title}`,
                    "Modern industry workflows and tools",
                    "Building real-world, production-ready projects",
                    "Optimization and best practices",
                    "Deployment and portfolio building",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start text-foreground/80">
                      <span className="text-primary mr-3 mt-1">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-6 flex items-center">
                <span className="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center mr-4 text-lg">
                  3
                </span>
                Projects & Certificate
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-background border border-border rounded-2xl p-6">
                  <h3 className="text-xl font-bold mb-3 text-foreground">
                    Real-world Projects
                  </h3>
                  <p className="text-foreground/70 text-sm">
                    Build 3-5 portfolio-ready projects that solve real problems,
                    showcasing your practical knowledge to future employers.
                  </p>
                </div>
                <div className="bg-background border border-border rounded-2xl p-6">
                  <h3 className="text-xl font-bold mb-3 text-foreground">
                    Verified Certificate
                  </h3>
                  <p className="text-foreground/70 text-sm">
                    Receive a highly recognized certificate of completion that
                    you can share on your LinkedIn and resume.
                  </p>
                </div>
              </div>
            </section>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-3xl p-8 sticky top-24 shadow-2xl">
              <h3 className="text-2xl font-bold mb-6 border-b border-border pb-4">
                Course Details
              </h3>
              <ul className="space-y-6 mb-8">
                <li className="flex justify-between items-center">
                  <span className="text-foreground/70">Duration</span>
                  <span className="font-bold text-foreground">
                    {course.duration}
                  </span>
                </li>
                <li className="flex justify-between items-center">
                  <span className="text-foreground/70">Requirements</span>
                  <span className="font-bold text-foreground text-right max-w-[150px]">
                    {course.requirements}
                  </span>
                </li>
                <li className="flex justify-between items-center">
                  <span className="text-foreground/70">Access</span>
                  <span className="font-bold text-foreground">
                    Lifetime Access
                  </span>
                </li>
                <li className="flex justify-between items-center pt-4 border-t border-border">
                  <span className="text-xl text-foreground/90">Fee</span>
                  <span className="text-2xl font-bold text-primary text-right max-w-[150px]">
                    {course.fee}
                  </span>
                </li>
              </ul>
              <Link
                href="/contact"
                className="w-full py-4 rounded-xl bg-primary text-white font-bold text-lg hover:bg-primary-hover transition-all text-center block shadow-[0_0_15px_rgba(37,99,235,0.4)] hover:shadow-[0_0_25px_rgba(37,99,235,0.6)] hover:-translate-y-1"
              >
                Apply Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
