const consultationAreas = [
  "Bóle głowy",
  "Padaczka",
  "Choroba Parkinsona",
  "Bóle kręgosłupa",
  "Zawroty głowy",
  "Migrena",
  "Choroba Alzheimera",
  "Udar mózgu",
  "Stwardnienie rozsiane",
  "Polineuropatia",
  "Choroby neurologiczne",
];

export default function Consultations() {
  return (
    <section
      id="konsultacje"
      aria-labelledby="consultations-heading"
      className="bg-mint text-deep-green"
    >
      <div className="mx-auto max-w-6xl px-6 py-12 md:px-10 md:py-16 lg:py-20">
        <header className="text-center">
          <p className="mx-auto inline-flex rounded-full border border-sage/25 bg-white/70 px-3 py-1 font-inter text-xs font-medium uppercase tracking-[0.2em] text-sage md:text-sm">
            Obszary konsultacji
          </p>
          <h2
            id="consultations-heading"
            className="mt-3 font-lora text-2xl leading-tight md:text-3xl"
          >
            Zakres konsultacji neurologicznych
          </h2>
        </header>

        <ol className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:mt-10 md:gap-5 lg:grid-cols-3 lg:gap-6">
          {consultationAreas.map((area, index) => (
            <li
              key={area}
              className="flex min-h-20 items-center gap-3 rounded-xl bg-white px-4 py-4 transition duration-200 ease-out hover:-translate-y-1 hover:shadow-md md:min-h-20 md:px-5"
            >
              <span className="h-8 w-0.5 shrink-0 rounded-full bg-sage/50" />
              <div>
                <span className="block font-inter text-xs tracking-[0.16em] text-sand">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="mt-0.5 block font-lora text-sm leading-snug text-sage md:text-base">
                  {area}
                </span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
