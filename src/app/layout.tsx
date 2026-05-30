import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";
import WhatsAppButton from "@/components/WhatsAppButton";
import GlobalScrollAnimator from "@/components/GlobalScrollAnimator";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SafeEdge | Learn Modern Skills",
  description: "Build Your Future With Modern Tech Skills",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <Sidebar />

          {/* Main Content Area */}
          <div className="flex flex-col flex-1 pb-16 md:pb-0 min-h-screen w-full transition-all duration-300 min-w-0">
            <main className="flex-grow w-full overflow-x-hidden p-4 md:p-8">
              {children}
            </main>
            <Footer />
          </div>
          <WhatsAppButton />
          <GlobalScrollAnimator />
        </ThemeProvider>
      </body>
    </html>
  );
}
