import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        {/* Photo */}
        <div className="relative aspect-[3/4] w-full max-w-md mx-auto md:mx-0">
          <Image
            src="https://images.squarespace-cdn.com/content/v1/6690a76fea78de03931abc51/f9870f29-0d04-48ee-92e1-6c1d5840a2fb/Headshot+21.JPG"
            alt="Yelisey Kazakevich"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 border border-[var(--color-gold)]/20" />
        </div>

        {/* Bio */}
        <div>
          <p className="text-[var(--color-gold)] text-sm tracking-widest uppercase mb-4">
            About
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-8">
            Yelisey Kazakevich
          </h2>
          <div className="space-y-5 text-[var(--color-light-text)] leading-relaxed text-base md:text-lg">
            <p>
              Yelisey Kazakevich is an award-winning <strong className="text-white">actor</strong>,{" "}
              <strong className="text-white">film producer</strong> and{" "}
              <strong className="text-white">writer/director</strong>. As an actor, he has over
              13 years of experience on-stage and screen, including feature film,
              short film, theater, commercial work and more. He is based in{" "}
              <strong className="text-white">Los Angeles</strong> and{" "}
              <strong className="text-white">New York City</strong>.
            </p>
            <p>
              He is a graduate of{" "}
              <strong className="text-white">Boston University</strong> (COM
              &apos;25) with a BSc in Film &amp; Television. His formal acting
              training includes{" "}
              <strong className="text-white">
                The Royal Academy of Dramatic Art
              </strong>
              ,{" "}
              <strong className="text-white">
                New York University Tisch
              </strong>{" "}
              and{" "}
              <strong className="text-white">
                Boston University College of Fine Arts
              </strong>
              .
            </p>
            <p>
              In February 2022, he founded{" "}
              <strong className="text-white">11C Productions</strong>, an
              independent production company. During his time at Boston
              University, Yelisey appeared on-screen in over 50 projects, and
              directed or produced over 15 film projects.
            </p>
            <p>
              A storyteller at heart, Yelisey believes in the power of film to
              make an impact on people&apos;s lives; be it through being
              entertained or healed, laughing or crying — stories and experiences
              connect us to one another.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
