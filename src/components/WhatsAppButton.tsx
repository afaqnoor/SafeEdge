"use client";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/923181999166"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full shadow-lg transition-transform hover:scale-110 hover:shadow-[0_0_25px_rgba(37,211,102,0.6)]"
      style={{ backgroundColor: "#25D366" }}
    >
      {/* Pulse ring */}
      <span className="absolute inline-flex h-full w-full rounded-full opacity-60 animate-ping" style={{ backgroundColor: "#25D366" }} />
      {/* WhatsApp SVG icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        className="w-8 h-8 relative z-10 fill-white"
      >
        <path d="M16 3C9.373 3 4 8.373 4 15c0 2.385.668 4.61 1.832 6.5L4 29l7.75-1.813A11.93 11.93 0 0 0 16 28c6.627 0 12-5.373 12-12S22.627 3 16 3zm5.894 16.567c-.246.692-1.438 1.323-1.963 1.375-.494.05-1.025.225-3.438-.718-2.9-1.12-4.757-4.082-4.9-4.274-.143-.19-1.163-1.548-1.163-2.953s.73-2.094.99-2.38a1.07 1.07 0 0 1 .775-.363c.194 0 .387.003.556.01.18.008.42-.068.66.503.245.58.83 2.012.902 2.158.072.146.12.316.023.508-.097.19-.146.308-.29.474-.144.167-.302.372-.432.5-.144.14-.294.292-.126.573.169.281.747 1.232 1.604 1.995 1.103.983 2.034 1.288 2.315 1.432.282.144.447.12.612-.072.165-.194.706-.822.895-1.104.189-.282.378-.235.637-.142.26.094 1.65.778 1.932.92.281.143.47.213.54.331.07.12.07.694-.175 1.386z" />
      </svg>
    </a>
  );
}
