import Image from "next/image";

const headshots = [
  {
    src: "https://images.squarespace-cdn.com/content/v1/6690a76fea78de03931abc51/a51c6371-9786-4ea8-9584-5cc968825068/Headshot+29-2.jpg",
    alt: "Headshot 1",
  },
  {
    src: "https://images.squarespace-cdn.com/content/v1/6690a76fea78de03931abc51/8ce1ba42-cc60-4b3b-b092-a86af8e471c5/Headshot+37.JPG",
    alt: "Headshot 2",
  },
  {
    src: "https://images.squarespace-cdn.com/content/v1/6690a76fea78de03931abc51/183a94c4-f16d-4155-8b14-a9086539e122/Headshot+1.JPG",
    alt: "Headshot 3",
  },
  {
    src: "https://images.squarespace-cdn.com/content/v1/6690a76fea78de03931abc51/9e93e976-5c68-4666-9dfc-f2cd21065f60/Headshot+25.JPG",
    alt: "Headshot 4",
  },
  {
    src: "https://images.squarespace-cdn.com/content/v1/6690a76fea78de03931abc51/95b66fe3-f5df-4c72-959c-43dbfcb10bbd/Headshot+41.JPG",
    alt: "Headshot 5",
  },
  {
    src: "https://images.squarespace-cdn.com/content/v1/6690a76fea78de03931abc51/41b308a8-3d99-483f-99c3-d5e4246ebe16/Headshot+21.JPG",
    alt: "Headshot 6",
  },
  {
    src: "https://images.squarespace-cdn.com/content/v1/6690a76fea78de03931abc51/0f612239-f0f5-4b71-93a5-7b7be91369e7/Headshot+30.JPG",
    alt: "Headshot 7",
  },
  {
    src: "https://images.squarespace-cdn.com/content/v1/6690a76fea78de03931abc51/7b0b9d32-9ff9-4933-bbe4-ceb5cd4f5283/Headshot+32.JPG",
    alt: "Headshot 8",
  },
  {
    src: "https://images.squarespace-cdn.com/content/v1/6690a76fea78de03931abc51/71097b04-06c0-4e6f-bb9d-3cb445609893/Headshot+19JPG.JPG",
    alt: "Headshot 9",
  },
];

export default function Headshots() {
  return (
    <section id="headshots" className="py-24 md:py-32 px-6 bg-[var(--color-dark-card)]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-[var(--color-gold)] text-sm tracking-widest uppercase mb-4">
            Portfolio
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white">
            Headshots
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {headshots.map((shot, i) => (
            <div
              key={i}
              className="group relative aspect-[3/4] overflow-hidden cursor-pointer"
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-[var(--color-dark)]/0 group-hover:bg-[var(--color-dark)]/20 transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
