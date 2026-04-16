import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yelisey Kazakevich | Actor • Producer • Filmmaker",
  description:
    "Yelisey Kazakevich is an award-winning actor, film producer and writer/director based in Los Angeles and New York City.",
  openGraph: {
    title: "Yelisey Kazakevich | Actor • Producer • Filmmaker",
    description:
      "Award-winning actor, film producer and writer/director. Based in LA & NYC.",
    url: "https://www.yeliseykazakevich.com",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
