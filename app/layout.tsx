import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sneha Manna — Data Scientist & ML Engineer",
  description:
    "Portfolio of Sneha Manna, an aspiring Data Scientist and Machine Learning Engineer building intelligent AI solutions. ECE student at Arya College, Jaipur.",
  keywords: [
    "Sneha Manna",
    "Data Scientist",
    "Machine Learning Engineer",
    "AI",
    "Python",
    "Portfolio",
    "Jaipur",
  ],
  authors: [{ name: "Sneha Manna", url: "https://github.com/Sneha-manna" }],
  openGraph: {
    title: "Sneha Manna — Data Scientist & ML Engineer",
    description:
      "Building intelligent AI solutions through data, analytics, and modern AI technologies.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sneha Manna — Data Scientist & ML Engineer",
    description: "Building intelligent AI solutions.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
