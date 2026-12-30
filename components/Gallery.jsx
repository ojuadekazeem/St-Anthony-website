const photos = [
  {
    src: "/images/woman-firewood.jpg",
    alt: "A smiling woman carrying firewood on her head, with a boy behind her",
    position: "object-center",
  },
  {
    src: "/images/women-gathering.jpg",
    alt: "Women in colorful headwraps gathered together",
    position: "object-[50%_70%]",
  },
  {
    src: "/images/smiling-man.jpg",
    alt: "A smiling man carrying a bundle on his shoulder",
    position: "object-center",
  },
  {
    src: "/images/mother-child.jpg",
    alt: "A mother smiling at her young child",
    position: "object-[60%_50%]",
  },
  {
    src: "/images/two-elders.jpg",
    alt: "Two elderly men sitting together in a field",
    position: "object-center",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-purple-600">
            Gallery
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-purple-950 sm:text-4xl">
            Moments from our work
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Glimpses of community, care, and the people at the heart of what we
            do.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {photos.map((photo, i) => (
            <figure
              key={photo.src}
              className={`group relative overflow-hidden rounded-3xl bg-purple-100 shadow-md shadow-purple-900/5 ${
                i === 0
                  ? "row-span-2 aspect-[3/4] sm:aspect-auto"
                  : "aspect-[4/3]"
              }`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${photo.position}`}
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
