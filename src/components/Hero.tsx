import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.squarespace-cdn.com/content/v1/6690a76fea78de03931abc51/09cf0290-a78c-4df6-ae7e-ab80fd2443a7/Thumbnail_Collage.png"
          alt="Yelisey Kazakevich collage"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-dark)]/70 via-[var(--color-dark)]/40 to-[var(--color-dark)]" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 animate-fade-in-up">
          Yelisey Kazakevich
        </h1>
        <p className="text-lg md:text-xl tracking-[0.3em] uppercase text-[var(--color-gold)] mb-10 animate-fade-in-up animation-delay-200">
          Actor &bull; Producer &bull; Filmmaker
        </p>
        <div className="flex items-center justify-center gap-6 animate-fade-in-up animation-delay-400">
          <a
            href="#headshots"
            className="px-8 py-3 border border-[var(--color-gold)] text-[var(--color-gold)] text-sm tracking-widest uppercase hover:bg-[var(--color-gold)] hover:text-[var(--color-dark)] transition-all duration-300"
          >
            Headshots
          </a>
          <a
            href="#about"
            className="px-8 py-3 bg-[var(--color-gold)] text-[var(--color-dark)] text-sm tracking-widest uppercase font-semibold hover:bg-[var(--color-gold-light)] transition-all duration-300"
          >
            About
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <svg viewBox="0 0 24 24" fill="none" stroke="var(--color-gold)" strokeWidth="1.5" className="w-6 h-6">
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
