import Image from "next/image";

const awards = [
  {
    festival: "Redstone Film Festival 2024",
    items: [
      { type: "winner", text: 'Best Picture (3rd Place) — "The Notice" dir. Yelisey Kazakevich' },
      { type: "nominee", text: 'Best Actor — "The Notice" dir. Yelisey Kazakevich' },
      { type: "nominee", text: 'Best Actor — "Runner\'s Blood" dir. Leo Yana Romero' },
      { type: "nominee", text: 'Best Screenplay — "The Notice" dir. Yelisey Kazakevich' },
    ],
  },
  {
    festival: "Commonwealth Film Festival",
    items: [
      { type: "winner", text: '2023 — Best Performance — "Antidote" dir. Sam Amado' },
      { type: "nominee", text: '2024 — Best Performance — "Runner\'s Blood" dir. Leo Yana Romero' },
      { type: "nominee", text: '2024 — Best Performance — "Miss Fortune" dir. Ellie Pink' },
    ],
  },
  {
    festival: "Jan Grossman Prize",
    items: [
      { type: "winner", text: '2021 — Best Dramatic Performance — "Little Shop of Horrors" (Dentist)' },
      { type: "winner", text: '2020 — Best Dramatic Performance — "God of Carnage" (Alain)' },
      { type: "winner", text: '2019 — Best Dramatic Performance — "Gaslight" (Sidney)' },
    ],
  },
  {
    festival: "London Academy of Dramatic Arts",
    items: [
      { type: "winner", text: "Distinction — Gold Solo Acting 2021" },
      { type: "winner", text: "Distinction — Silver Solo Acting 2020" },
      { type: "winner", text: "Distinction — Silver Group Acting 2020" },
    ],
  },
];

export default function Awards() {
  return (
    <section id="awards" className="py-24 md:py-32 px-6 bg-[var(--color-dark-card)]">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Awards list */}
          <div>
            <p className="text-[var(--color-gold)] text-sm tracking-widest uppercase mb-4">
              Recognition
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-12">
              Awards
            </h2>

            <div className="space-y-10">
              {awards.map((group) => (
                <div key={group.festival}>
                  <h3 className="font-serif text-xl font-bold text-white mb-4">
                    {group.festival}
                  </h3>
                  <ul className="space-y-2">
                    {group.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span
                          className={`shrink-0 text-xs font-bold tracking-wider uppercase mt-1 px-2 py-0.5 ${
                            item.type === "winner"
                              ? "bg-[var(--color-gold)] text-[var(--color-dark)]"
                              : "border border-[var(--color-muted-text)] text-[var(--color-muted-text)]"
                          }`}
                        >
                          {item.type === "winner" ? "Winner" : "Nominee"}
                        </span>
                        <span className="text-[var(--color-light-text)] text-sm leading-relaxed">
                          {item.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Laurels image */}
          <div className="relative w-full">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="https://images.squarespace-cdn.com/content/v1/6690a76fea78de03931abc51/45ddd528-f50a-4d09-ba66-fe3ea539e157/Laurels+Card.jpeg"
                alt="Film festival laurels"
                fill
                className="object-contain"
              />
            </div>
            <div className="mt-8 relative aspect-[4/3] w-full">
              <Image
                src="https://images.squarespace-cdn.com/content/v1/6690a76fea78de03931abc51/8a27151b-cff6-452a-9b5b-fb62212b1202/DSCF2035.jpeg"
                alt="Yelisey Kazakevich on set"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
