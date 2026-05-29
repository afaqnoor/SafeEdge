"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ThemeToggle } from "./ThemeToggle";

export default function Sidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const navItems = [
    {
      name: "Dashboard",
      href: "/",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
          />
        </svg>
      ),
    },
    {
      name: "About",
      href: "/about",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },
    {
      name: "Courses",
      href: "/courses",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
          />
        </svg>
      ),
    },
    {
      name: "Contact",
      href: "/contact",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      ),
    },
  ];

  return (
    <>
      {/* Desktop Sidebar (Floating Style) */}
      <aside
        className={`hidden md:flex flex-col sticky top-4 h-[calc(100vh-2rem)] ml-4 bg-sidebar backdrop-blur-md border border-border rounded-3xl z-50 transition-all duration-300 ease-in-out ${isCollapsed ? "w-[88px]" : "w-[280px]"}`}
      >
        {/* Header (Logo + Toggle) */}
        <div
          className={`flex items-center h-24 transition-all duration-300 ${isCollapsed ? "justify-center" : "justify-between px-6"}`}
        >
          <Link href="/" className="flex items-center justify-center">
            <div className="w-10 h-10 flex-shrink-0 rounded-full bg-gradient-to-br from-[#06b6d4] to-[#3b82f6] flex items-center justify-center text-white font-bold text-xl shadow-[0_0_15px_rgba(6,182,212,0.5)]">
              T
            </div>
            <span
              className={`text-xl font-bold text-foreground tracking-wide whitespace-nowrap overflow-hidden transition-all duration-300 ease-in-out ${isCollapsed ? "w-0 opacity-0 ml-0" : "w-16 opacity-100 ml-3"}`}
            >
              SafeEdge
            </span>
          </Link>

          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className={`w-8 h-8 flex-shrink-0 flex items-center justify-center bg-foreground/10 rounded-lg text-foreground hover:bg-foreground hover:text-background transition-all duration-300 ${isCollapsed ? "absolute -right-4 top-8 shadow-lg border border-border bg-background text-foreground" : ""}`}
          >
            <svg
              className={`w-4 h-4 transition-transform duration-300 ${isCollapsed ? "rotate-180" : ""}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto overflow-x-hidden">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.name}
                href={item.href}
                title={isCollapsed ? item.name : ""}
                className={`flex items-center rounded-xl transition-all duration-300 group ${
                  isActive
                    ? "bg-foreground text-background shadow-[0_0_20px_rgba(0,0,0,0.1)] dark:shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                    : "text-foreground/60 hover:text-foreground hover:bg-foreground/10"
                } ${isCollapsed ? "justify-center p-3" : "px-4 py-3"}`}
              >
                <div
                  className={`flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${isActive ? "scale-110" : "group-hover:scale-110"}`}
                >
                  {item.icon}
                </div>
                <span
                  className={`font-semibold whitespace-nowrap overflow-hidden transition-all duration-300 ease-in-out ${
                    isCollapsed ? "w-0 opacity-0 ml-0" : "w-32 opacity-100 ml-4"
                  }`}
                >
                  {item.name}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom Section (Profile / Pro Access) */}
        {/* <div className="p-4 mt-auto flex flex-col gap-4">
          <div
            className={`flex items-center ${isCollapsed ? "justify-center" : "justify-between px-2"}`}
          >
            {!isCollapsed && (
              <span className="text-sm font-medium text-foreground/80">
                Theme
              </span>
            )}
            <ThemeToggle />
          </div>

          {!isCollapsed ? (
            <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/20 relative overflow-hidden group hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all">
              <div className="absolute top-0 right-0 w-16 h-16 bg-primary/30 rounded-full blur-2xl group-hover:bg-primary/50 transition-colors"></div>
              <h4 className="font-bold text-black mb-2 relative z-10">
                Pro Access
              </h4>
              <p className="text-xs text-black mb-3 relative z-10">
                Get lifetime access.
              </p>
              <Link
                href="/courses"
                className="block text-center py-2 text-sm rounded-lg bg-primary text-white font-bold hover:bg-primary-hover transition-colors relative z-10"
              >
                Upgrade
              </Link>
            </div>
          ) : (
            <Link
              href="/courses"
              className="w-12 h-12 mx-auto rounded-full bg-primary flex items-center justify-center text-white hover:bg-primary-hover transition-colors shadow-[0_0_15px_rgba(6,182,212,0.4)]"
              title="Upgrade to Pro"
            >
              ⭐
            </Link>
          )}
        </div> */}
      </aside>

      {/* Mobile Bottom Navigation (remains unchanged) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-sidebar/90 backdrop-blur-md border-t border-border z-50 flex items-center justify-around px-2">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href));

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-all ${
                isActive
                  ? "text-foreground"
                  : "text-foreground/50 hover:text-foreground/80"
              }`}
            >
              <div
                className={`${isActive ? "scale-110 bg-foreground text-background p-1.5 rounded-lg" : ""} transition-all`}
              >
                {item.icon}
              </div>
              <span className="text-[10px] font-semibold">{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
