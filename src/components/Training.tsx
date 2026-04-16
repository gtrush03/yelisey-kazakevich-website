export default function Training() {
  return (
    <section id="training" className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-[var(--color-gold)] text-sm tracking-widest uppercase mb-4">
            Education
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white">
            Training
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16">
          {/* RADA */}
          <div className="border border-[var(--color-dark-border)] p-8 md:p-10 hover:border-[var(--color-gold)]/30 transition-colors duration-500">
            <h3 className="font-serif text-2xl font-bold text-white mb-6">
              The Royal Academy of Dramatic Art
            </h3>
            <ul className="space-y-3 text-[var(--color-light-text)]">
              {[
                ["Improvisation", "Alice Robinson"],
                ["Contemporary Monologues", "Edmund Wiseman"],
                ["Classic Monologues", "Edmund Wiseman"],
                ["Shakespeare", "Brigid Panet"],
                ["Dance", "Faye Maughan & Francesca Roche"],
                ["Acting Techniques", "Matthew Wainwright"],
                ["Voice", "Suzanne West"],
                ["Movement", "Katya Benjamin"],
                ["Acting For Camera", "Ian Henderson"],
                ["Scene Study", "Phil Sheppard"],
                ["Singing", "Tom Wakeley"],
                ["Text Analysis", "Brigid Panet"],
              ].map(([course, instructor]) => (
                <li key={course} className="flex justify-between items-baseline gap-4">
                  <span className="font-medium text-white">{course}</span>
                  <span className="text-sm text-[var(--color-muted-text)] shrink-0">
                    {instructor}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* NYU Tisch */}
          <div className="border border-[var(--color-dark-border)] p-8 md:p-10 hover:border-[var(--color-gold)]/30 transition-colors duration-500">
            <h3 className="font-serif text-2xl font-bold text-white mb-2">
              New York University Tisch
            </h3>
            <p className="text-[var(--color-muted-text)] text-sm mb-6">
              Stonestreet Film &amp; Television Studio
            </p>
            <ul className="space-y-3 text-[var(--color-light-text)]">
              {[
                ["Directing The Actor", "Malcolm Mills, Alex Berg & Michael Kirshner"],
                ["Character & Imagination", "Alana Barrett-Adkins"],
                ["Creating Your Own Material", "Gabriel Frye-Behar"],
                ["Legit Audition Technique", "Gil Zabarsky"],
                ["Master Class", "Chris Modoono"],
                ["On-Screen Acting", "Cormac Bluestone"],
                ["Producing Your Career", "Rebecca Yarsin"],
              ].map(([course, instructor]) => (
                <li key={course} className="flex justify-between items-baseline gap-4">
                  <span className="font-medium text-white">{course}</span>
                  <span className="text-sm text-[var(--color-muted-text)] shrink-0 text-right max-w-[50%]">
                    {instructor}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-10 pt-8 border-t border-[var(--color-dark-border)]">
              <h3 className="font-serif text-2xl font-bold text-white mb-4">
                Boston University College of Fine Arts
              </h3>
              <p className="text-[var(--color-light-text)]">
                <span className="font-medium text-white">Training by:</span>{" "}
                Clay Hopper, Rani O&apos;Brien and Shamus McCarty
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-[var(--color-dark-border)]">
              <h3 className="font-serif text-2xl font-bold text-white mb-4">
                English College in Prague
              </h3>
              <ul className="space-y-3 text-[var(--color-light-text)]">
                <li className="flex justify-between items-baseline gap-4">
                  <span className="font-medium text-white">
                    International Baccalaureate HL Theater
                  </span>
                  <span className="text-sm text-[var(--color-muted-text)]">
                    Logan Hillier
                  </span>
                </li>
                <li className="flex justify-between items-baseline gap-4">
                  <span className="font-medium text-white">IGCSE Theater</span>
                  <span className="text-sm text-[var(--color-muted-text)]">
                    Logan Hillier
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
