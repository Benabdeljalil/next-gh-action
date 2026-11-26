export default function Home() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-6 py-16 text-white">
      <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-violet-500/20 blur-3xl" />

      <section id="decouvrir" className="relative w-full max-w-2xl text-center">
        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-violet-300">
          Bienvenue
        </p>
        <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
          Votre prochaine idée commence ici.
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-slate-300">
          Une page simple, moderne et responsive, prête à accueillir votre projet.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#decouvrir"
            className="rounded-full bg-violet-500 px-6 py-3 font-semibold text-white transition hover:bg-violet-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400"
          >
            Commencer
          </a>
          <a
            href="#decouvrir"
            className="rounded-full border border-white/15 px-6 py-3 font-semibold text-slate-200 transition hover:border-white/30 hover:bg-white/5"
          >
            En savoir plus
          </a>
        </div>
      </section>
    </main>
  );
}
