export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-[var(--color-gold)] text-sm tracking-widest uppercase mb-4">
          Get in Touch
        </p>
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-8">
          Contact
        </h2>
        <p className="text-[var(--color-light-text)] text-lg leading-relaxed mb-12">
          For booking inquiries, collaborations, or just to say hello — feel free
          to reach out through any of the platforms below.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="https://www.instagram.com/yelisey_k/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 border border-[var(--color-dark-border)] text-[var(--color-light-text)] text-sm tracking-widest uppercase hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-all duration-300"
          >
            Instagram
          </a>
          <a
            href="https://www.linkedin.com/in/yeliseyk/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 border border-[var(--color-dark-border)] text-[var(--color-light-text)] text-sm tracking-widest uppercase hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-all duration-300"
          >
            LinkedIn
          </a>
          <a
            href="https://www.imdb.com/name/nm12292525/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 border border-[var(--color-dark-border)] text-[var(--color-light-text)] text-sm tracking-widest uppercase hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-all duration-300"
          >
            IMDb
          </a>
          <a
            href="https://www.youtube.com/channel/UCe4XAf_Qm0wXuPm8Gv2Xsnw"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 border border-[var(--color-dark-border)] text-[var(--color-light-text)] text-sm tracking-widest uppercase hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-all duration-300"
          >
            YouTube
          </a>
        </div>
      </div>
    </section>
  );
}
