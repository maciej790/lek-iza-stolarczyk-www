import Image from "next/image";

export default function AboutMe() {
  return (
    <section
      id="o-mnie"
      aria-labelledby="about-me-heading"
      className="bg-white text-deep-green"
    >
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] md:items-start md:gap-12 md:px-10 md:py-16 lg:gap-14 lg:py-20">
        <div className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-[1.75rem] md:mx-0 md:max-w-none">
          <Image
            src="/acaf21f0-abfc-4d76-90f9-42b51e9a2f58.png"
            alt="Lekarka Izabela Stolarczyk"
            fill
            sizes="(min-width: 768px) 36vw, 90vw"
            className="object-cover"
          />
        </div>

        <div>
          <p className="inline-flex rounded-full border border-sage/25 bg-pale-sage/50 px-3 py-1 font-inter text-xs font-medium uppercase tracking-[0.2em] text-sage md:text-sm">
            Poznaj lekarkę
          </p>
          <h2
            id="about-me-heading"
            className="mt-2 font-lora text-2xl leading-tight md:text-3xl"
          >
            Poznaj mnie bliżej
          </h2>
          <p className="mt-5 text-justify font-inter text-sm leading-relaxed md:mt-6 md:text-base">
            <strong className="font-semibold">Lorem ipsum</strong> dolor sit
            amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt
            ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis
            nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
            consequat. Duis aute irure dolor in reprehenderit in voluptate
            velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
            occaecat cupidatat non proident, sunt in culpa qui officia deserunt
            mollit anim id est laborum.
          </p>
          <p className="mt-6 border-l-2 border-sage pl-4 font-inter text-sm leading-relaxed text-sage md:mt-7 md:pl-5 md:text-base">
            Indywidualne podejście, rzetelna diagnoza i troska o pacjenta.
          </p>
        </div>
      </div>
    </section>
  );
}
