"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Headshots", href: "#headshots" },
  { label: "Training", href: "#training" },
  { label: "Awards", href: "#awards" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/yelisey_k/",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/yeliseyk/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/channel/UCe4XAf_Qm0wXuPm8Gv2Xsnw",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    label: "IMDb",
    href: "https://www.imdb.com/name/nm12292525/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M14.31 9.588v.005c-.077-.048-.227-.07-.42-.07v4.815c.27 0 .44-.06.5-.165.062-.104.092-.405.092-.903v-2.86c0-.407-.013-.67-.04-.792-.028-.12-.073-.2-.132-.23zm-3.543-.04c-.142 0-.25.048-.324.144-.074.095-.112.252-.112.47v4.083c0 .23.04.393.118.49.078.098.192.147.34.147.172 0 .293-.068.36-.205.068-.136.102-.403.102-.8V10.04c0-.373-.037-.633-.112-.778-.075-.146-.197-.22-.372-.22v.005zM24 4.5v15c0 2.485-2.018 4.5-4.5 4.5h-15C2.015 24 0 21.985 0 19.5v-15C0 2.015 2.015 0 4.5 0h15C21.982 0 24 2.015 24 4.5zM5.372 17.036h1.988V6.86H5.372v10.176zm7.288-5.168c0-.672-.03-1.143-.09-1.41-.062-.267-.193-.492-.395-.678-.2-.186-.47-.278-.813-.278-.344 0-.622.107-.835.32-.212.214-.348.5-.406.86V6.86H8.147v10.176h1.974v-.572c.087.122.162.216.223.278.062.062.16.14.294.234.135.094.29.16.465.198a2.6 2.6 0 0 0 .556.058c.353 0 .645-.09.876-.27.23-.178.39-.408.478-.687.087-.278.13-.69.13-1.238V11.87l.517-.002zm4.246-.907c0-.695-.037-1.19-.11-1.49-.072-.298-.238-.558-.496-.775-.26-.218-.59-.326-.996-.326-.346 0-.643.083-.893.248-.248.166-.44.396-.578.692V6.86h-1.974v10.176h1.974v-.565c.142.204.31.36.503.468.195.106.407.16.638.16.39 0 .705-.103.943-.308.237-.204.393-.465.467-.78.073-.317.11-.77.11-1.36v-2.87l-.588-.003v.003zm3.554.137c0-.257-.008-.443-.024-.558a.86.86 0 0 0-.1-.337.578.578 0 0 0-.258-.247c-.114-.062-.296-.092-.545-.092h-.262v3.195h.262c.25 0 .43-.028.54-.084.11-.056.19-.136.238-.24a.87.87 0 0 0 .1-.345c.015-.14.024-.41.024-.81v-1.283l.025-.2zm1.974.675v.887c0 .565-.006.952-.02 1.16a3.11 3.11 0 0 1-.124.698 1.87 1.87 0 0 1-.312.575c-.14.176-.336.318-.59.43-.255.11-.555.166-.9.166H17.51V6.86h3.39c.416 0 .738.06.966.177.227.118.407.282.538.493.13.21.215.428.252.65.037.222.055.582.055 1.082v.827c0 .37-.033.652-.1.846-.065.194-.194.377-.383.548-.19.17-.453.283-.788.34v.005z"/>
      </svg>
    ),
  },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[var(--color-dark)]/95 backdrop-blur-md border-b border-[var(--color-dark-border)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="#" className="text-xl font-serif font-bold tracking-wide text-white hover:text-[var(--color-gold)] transition-colors">
          Yelisey Kazakevich<span className="text-[var(--color-gold)]">.</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-medium tracking-widest uppercase text-[var(--color-muted-text)] hover:text-[var(--color-gold)] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Social icons - desktop */}
        <div className="hidden md:flex items-center gap-3">
          {socialLinks.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-muted-text)] hover:text-[var(--color-gold)] transition-colors"
              aria-label={s.label}
            >
              {s.icon}
            </a>
          ))}
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-white"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
            {menuOpen ? (
              <path d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[var(--color-dark)]/98 backdrop-blur-md border-t border-[var(--color-dark-border)]">
          <nav className="flex flex-col items-center gap-6 py-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium tracking-widest uppercase text-[var(--color-light-text)] hover:text-[var(--color-gold)] transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="flex items-center gap-4 pt-4 border-t border-[var(--color-dark-border)]">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-muted-text)] hover:text-[var(--color-gold)] transition-colors"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
