export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-dark-border)] py-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-[var(--color-muted-text)] text-sm">
          &copy; {new Date().getFullYear()} Yelisey Kazakevich. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          {[
            { label: "Instagram", href: "https://www.instagram.com/yelisey_k/" },
            { label: "LinkedIn", href: "https://www.linkedin.com/in/yeliseyk/" },
            { label: "YouTube", href: "https://www.youtube.com/channel/UCe4XAf_Qm0wXuPm8Gv2Xsnw" },
            { label: "IMDb", href: "https://www.imdb.com/name/nm12292525/" },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-muted-text)] text-sm hover:text-[var(--color-gold)] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
