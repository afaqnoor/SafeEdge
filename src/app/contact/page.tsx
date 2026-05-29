export const metadata = {
  title: "Contact Us | SafeEdge",
  description:
    "Get in touch with SafeEdge Training Center for course inquiries, admissions, and corporate training packages.",
};

export default function ContactPage() {
  return (
    <div className="flex flex-col items-center py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
            Get in{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Touch
            </span>
          </h1>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto mb-8">
            Have questions about our courses or admissions? We&apos;d love to
            hear from you. Reach us instantly on WhatsApp!
          </p>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        {/* Quick contact strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          <a
            href="https://wa.me/923181999166"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-5 rounded-2xl border border-green-500/30 bg-green-500/10 hover:bg-green-500/20 hover:border-green-500/60 transition-all group"
          >
            <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl flex-shrink-0" style={{ backgroundColor: "#25D366" }}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" className="w-7 h-7 fill-white">
                <path d="M16 3C9.373 3 4 8.373 4 15c0 2.385.668 4.61 1.832 6.5L4 29l7.75-1.813A11.93 11.93 0 0 0 16 28c6.627 0 12-5.373 12-12S22.627 3 16 3zm5.894 16.567c-.246.692-1.438 1.323-1.963 1.375-.494.05-1.025.225-3.438-.718-2.9-1.12-4.757-4.082-4.9-4.274-.143-.19-1.163-1.548-1.163-2.953s.73-2.094.99-2.38a1.07 1.07 0 0 1 .775-.363c.194 0 .387.003.556.01.18.008.42-.068.66.503.245.58.83 2.012.902 2.158.072.146.12.316.023.508-.097.19-.146.308-.29.474-.144.167-.302.372-.432.5-.144.14-.294.292-.126.573.169.281.747 1.232 1.604 1.995 1.103.983 2.034 1.288 2.315 1.432.282.144.447.12.612-.072.165-.194.706-.822.895-1.104.189-.282.378-.235.637-.142.26.094 1.65.778 1.932.92.281.143.47.213.54.331.07.12.07.694-.175 1.386z" />
              </svg>
            </div>
            <div>
              <p className="text-xs text-foreground/50 mb-0.5">WhatsApp</p>
              <p className="font-bold text-green-400 group-hover:underline text-lg">03181999166</p>
            </div>
          </a>

          <a
            href="mailto:info@isdc.uk"
            className="flex items-center gap-4 p-5 rounded-2xl border border-primary/30 bg-primary/10 hover:bg-primary/20 hover:border-primary/60 transition-all group"
          >
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-2xl flex-shrink-0">
              ✉️
            </div>
            <div>
              <p className="text-xs text-foreground/50 mb-0.5">Email Us</p>
              <p className="font-bold text-primary group-hover:underline">info@isdc.uk</p>
            </div>
          </a>

          <a
            href="https://www.isdc.uk"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-5 rounded-2xl border border-primary/30 bg-primary/10 hover:bg-primary/20 hover:border-primary/60 transition-all group"
          >
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-2xl flex-shrink-0">
              🌐
            </div>
            <div>
              <p className="text-xs text-foreground/50 mb-0.5">Website</p>
              <p className="font-bold text-primary group-hover:underline">www.isdc.uk</p>
            </div>
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <h2 className="text-3xl font-bold mb-8">Contact Information</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <a
                href="https://wa.me/923181999166"
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 bg-card border border-border rounded-2xl flex flex-col hover:border-green-500/50 transition-colors group cursor-pointer"
              >
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl mb-4" style={{ backgroundColor: "#25D366" }}>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" className="w-7 h-7 fill-white">
                    <path d="M16 3C9.373 3 4 8.373 4 15c0 2.385.668 4.61 1.832 6.5L4 29l7.75-1.813A11.93 11.93 0 0 0 16 28c6.627 0 12-5.373 12-12S22.627 3 16 3zm5.894 16.567c-.246.692-1.438 1.323-1.963 1.375-.494.05-1.025.225-3.438-.718-2.9-1.12-4.757-4.082-4.9-4.274-.143-.19-1.163-1.548-1.163-2.953s.73-2.094.99-2.38a1.07 1.07 0 0 1 .775-.363c.194 0 .387.003.556.01.18.008.42-.068.66.503.245.58.83 2.012.902 2.158.072.146.12.316.023.508-.097.19-.146.308-.29.474-.144.167-.302.372-.432.5-.144.14-.294.292-.126.573.169.281.747 1.232 1.604 1.995 1.103.983 2.034 1.288 2.315 1.432.282.144.447.12.612-.072.165-.194.706-.822.895-1.104.189-.282.378-.235.637-.142.26.094 1.65.778 1.932.92.281.143.47.213.54.331.07.12.07.694-.175 1.386z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">
                  WhatsApp
                </h3>
                <p className="text-green-400 font-bold group-hover:underline">
                  03181999166
                </p>
                <p className="text-foreground/50 text-sm mt-1">
                  Tap to open chat →
                </p>
              </a>

              <a
                href="mailto:info@isdc.uk"
                className="p-6 bg-card border border-border rounded-2xl flex flex-col hover:border-primary/50 transition-colors group cursor-pointer"
              >
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary text-2xl mb-4">
                  ✉️
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">
                  Email
                </h3>
                <p className="text-primary font-bold group-hover:underline">
                  info@isdc.uk
                </p>
                <p className="text-foreground/50 text-sm mt-1">
                  We reply within 24 hours
                </p>
              </a>

              <a
                href="https://www.isdc.uk"
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 bg-card border border-border rounded-2xl flex flex-col hover:border-primary/50 transition-colors group cursor-pointer"
              >
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary text-2xl mb-4">
                  🌐
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">
                  Website
                </h3>
                <p className="text-primary font-bold group-hover:underline">
                  www.isdc.uk
                </p>
                <p className="text-foreground/50 text-sm mt-1">
                  Visit ISDC official site
                </p>
              </a>

              <div className="p-6 bg-card border border-border rounded-2xl flex flex-col hover:border-primary/50 transition-colors">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary text-2xl mb-4">
                  🕐
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">
                  Office Hours
                </h3>
                <p className="text-foreground/70 text-sm">
                  Mon – Sat: 9:00 AM – 6:00 PM
                  <br />
                  Sunday: Closed
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-card border border-border rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
            <h2 className="text-3xl font-bold mb-8 relative z-10">
              Send us a Message
            </h2>

            <form className="space-y-6 relative z-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="firstName"
                    className="block text-sm font-medium text-foreground/70 mb-2"
                  >
                    First Name
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label
                    htmlFor="lastName"
                    className="block text-sm font-medium text-foreground/70 mb-2"
                  >
                    Last Name
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-foreground/70 mb-2"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="course"
                  className="block text-sm font-medium text-foreground/70 mb-2"
                >
                  Interested Course
                </label>
                <select
                  id="course"
                  className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all appearance-none"
                >
                  <option value="">Select a course...</option>
                  <option value="rigger-1">RIGGER 1 (ISDC)</option>
                  <option value="rigger-2">RIGGER 2 (ISDC)</option>
                  <option value="rigger-3">RIGGER 3 (ISDC)</option>
                  <option value="osha-level-3">OSHA Level 3 Risk Assessment</option>
                  <option value="osha-train-trainer">OSHA Train and Trainer</option>
                  <option value="iosh">IOSH (Managing Safely)</option>
                  <option value="osha-30">OSHA 30 Hours (General Industry)</option>
                  <option value="osha-48">OSHA 48 Hours (Train & Trainer)</option>
                  <option value="fire-safety">Fire Safety (Level 2)</option>
                  <option value="risk-assessment">Risk Assessment (Level 2)</option>
                  <option value="first-aid">First Aid (Level 2)</option>
                  <option value="confined-space">Confined Space (Level 2)</option>
                  <option value="wpr">WPR (Work Permit Receiver)</option>
                  <option value="iso-lead-auditor">ISO Lead Auditor 45001</option>
                  <option value="ptw">Permit to Work (PTW)</option>
                  <option value="iso-9001">ISO 9001:2015 Quality Management</option>
                  <option value="iso-14001">ISO 14001:2015 Environmental Mgt.</option>
                  <option value="iso-45001">ISO 45001:2018 Health &amp; Safety</option>
                  <option value="bundle">📦 Bundle Package (111,000 PKR)</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-foreground/70 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>

              <a
                href="https://wa.me/923181999166?text=Hello%20SafeEdge%2C%20I%20am%20interested%20in%20your%20courses."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 rounded-xl font-bold text-lg transition-all shadow-[0_0_15px_rgba(37,211,102,0.4)] hover:shadow-[0_0_25px_rgba(37,211,102,0.6)] hover:-translate-y-1 flex items-center justify-center gap-3 text-white"
                style={{ backgroundColor: "#25D366" }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" className="w-6 h-6 fill-white">
                  <path d="M16 3C9.373 3 4 8.373 4 15c0 2.385.668 4.61 1.832 6.5L4 29l7.75-1.813A11.93 11.93 0 0 0 16 28c6.627 0 12-5.373 12-12S22.627 3 16 3zm5.894 16.567c-.246.692-1.438 1.323-1.963 1.375-.494.05-1.025.225-3.438-.718-2.9-1.12-4.757-4.082-4.9-4.274-.143-.19-1.163-1.548-1.163-2.953s.73-2.094.99-2.38a1.07 1.07 0 0 1 .775-.363c.194 0 .387.003.556.01.18.008.42-.068.66.503.245.58.83 2.012.902 2.158.072.146.12.316.023.508-.097.19-.146.308-.29.474-.144.167-.302.372-.432.5-.144.14-.294.292-.126.573.169.281.747 1.232 1.604 1.995 1.103.983 2.034 1.288 2.315 1.432.282.144.447.12.612-.072.165-.194.706-.822.895-1.104.189-.282.378-.235.637-.142.26.094 1.65.778 1.932.92.281.143.47.213.54.331.07.12.07.694-.175 1.386z" />
                </svg>
                Chat on WhatsApp
              </a>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
