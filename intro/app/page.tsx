import Image from "next/image";

export default function Home() {
  return (
    <div className="grid min-h-screen place-items-center bg-slate-100 p-4">
      <main className="w-full max-w-lg">
        <article className="overflow-hidden rounded-3xl border-2 border-rose-500 bg-white shadow-lg">
          <div className="relative h-56 w-full sm:h-64">
            <Image
              src="https://static.vecteezy.com/system/resources/previews/001/882/528/non_2x/beautiful-landscape-pine-forest-with-mesmerizing-mountain-views-free-vector.jpg"
              alt="Paisaje de montanas y bosque"
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, 640px"
            />
          </div>

          <section className="p-6">
            <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Red Heaven</h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatibus quia, nulla!
              Maiores et perferendis eaque, exercitationem praesentium nihil.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <span className="rounded-full bg-rose-500 px-4 py-1.5 text-sm font-semibold text-white sm:text-base">
                #tailwind
              </span>
              <span className="rounded-full bg-rose-500 px-4 py-1.5 text-sm font-semibold text-white sm:text-base">
                #frontdeverything
              </span>
            </div>
          </section>
        </article>
      </main>
    </div>
  );
}