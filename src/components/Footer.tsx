import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full border-t border-border bg-card mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-4">
              SafeEdge
            </h3>
            <p className="text-foreground/70 max-w-sm">
              Internationally recognised HSE &amp; safety training centre. We help
              individuals and organisations achieve world-class safety
              certifications.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4 text-foreground">
              Quick Links
            </h4>
            <ul className="space-y-2 text-foreground/70">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/courses" className="hover:text-primary transition-colors">
                  Courses
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4 text-foreground">
              Contact Info
            </h4>
            <ul className="space-y-3 text-foreground/70">
              <li>
                <a
                  href="https://wa.me/923181999166"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-green-400 transition-colors group"
                >
                  <span className="text-green-400 text-lg">💬</span>
                  <span className="group-hover:underline">03181999166</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@isdc.uk"
                  className="flex items-center gap-2 hover:text-primary transition-colors group"
                >
                  <span className="text-primary text-lg">✉️</span>
                  <span className="group-hover:underline">info@isdc.uk</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.isdc.uk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-primary transition-colors group"
                >
                  <span className="text-primary text-lg">🌐</span>
                  <span className="group-hover:underline">www.isdc.uk</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border text-center text-foreground/70">
          <p>
            &copy; {new Date().getFullYear()} SafeEdge Training Center. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
