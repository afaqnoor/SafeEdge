import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";

export default function Navbar() {
  return (
    <nav className="w-full border-b border-border bg-background/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center">
            <Link
              href="/"
              className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent"
            >
              SafeEdge
            </Link>
          </div>
          <div className="hidden md:flex space-x-8 items-center">
            <Link
              href="/"
              className="text-foreground hover:text-primary transition-colors"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="text-foreground hover:text-primary transition-colors"
            >
              About
            </Link>
            <Link
              href="/courses"
              className="text-foreground hover:text-primary transition-colors"
            >
              Courses
            </Link>
            <ThemeToggle />
            <Link
              href="/contact"
              className="px-4 py-2 rounded-full bg-primary text-white hover:bg-primary-hover transition-colors shadow-[0_0_15px_rgba(37,99,235,0.5)]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
