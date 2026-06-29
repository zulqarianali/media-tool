import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Media Processor",
  description: "Personal media processing and analysis tool.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen antialiased text-slate-100 selection:bg-blue-500/30">
        <main className="max-w-4xl mx-auto p-6 md:p-12">
          <header className="mb-12 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-2 bg-gradient-to-r from-blue-400 to-indigo-500 text-transparent bg-clip-text">
              Media Processor
            </h1>
            <p className="text-slate-400 text-lg">Analyze and process your media links.</p>
          </header>
          {children}
        </main>
      </body>
    </html>
  );
}
