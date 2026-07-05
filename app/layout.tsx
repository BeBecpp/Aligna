import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aligna — Turn team chaos into a clear project direction",
  description:
    "Aligna is an AI decision workspace for teams. Paste a messy discussion and get a clear direction, MVP roadmap, role assignment and pitch-ready strategy.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // Dark mode is the default; ThemeToggle flips the class at runtime.
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Loaded via <link> so the app still runs offline with system fallbacks. */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <script
          // Apply saved theme before paint to avoid a flash.
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("aligna-theme")==="light")document.documentElement.classList.remove("dark")}catch(e){}`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
