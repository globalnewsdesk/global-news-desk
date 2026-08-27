const stories = [
  {
    category: "WORLD",
    title: "The world at a glance",
    description:
      "Follow important international developments, major events and stories shaping the world.",
  },
  {
    category: "PAKISTAN",
    title: "Pakistan in focus",
    description:
      "Stay informed about the latest national developments, communities and important stories.",
  },
  {
    category: "BUSINESS",
    title: "Business & markets",
    description:
      "Explore business news, markets, technology companies and economic developments.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <header className="border-b border-white/10 bg-slate-950/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div>
            <div className="text-2xl font-bold tracking-tight">
              Global <span className="text-cyan-400">News Desk</span>
            </div>
            <div className="mt-1 text-xs text-slate-400">
              NEWS • EXPLAINED • CONNECTED
            </div>
          </div>

          <button className="rounded-full border border-white/15 px-4 py-2 text-sm text-slate-200 hover:bg-white/10">
            EN
          </button>
        </div>

        <nav className="mx-auto flex max-w-7xl gap-7 overflow-x-auto px-6 pb-4 text-sm font-medium text-slate-300">
          <a href="#" className="text-cyan-400">
            Home
          </a>
          <a href="#world" className="hover:text-white">
            World
          </a>
          <a href="#pakistan" className="hover:text-white">
            Pakistan
          </a>
          <a href="#business" className="hover:text-white">
            Business
          </a>
          <a href="#technology" className="hover:text-white">
            Technology
          </a>
          <a href="#sports" className="hover:text-white">
            Sports
          </a>
        </nav>
      </header>

      {/* Breaking news */}
      <div className="border-b border-red-500/20 bg-red-950/30">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-6 py-3 text-sm">
          <span className="rounded bg-red-500 px-2 py-1 text-xs font-bold">
            BREAKING
          </span>
          <span className="text-slate-300">
            Global News Desk is being built — live news coverage coming soon.
          </span>
        </div>
      </div>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-4xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Your window to the world
          </p>

          <h1 className="text-5xl font-bold leading-tight tracking-tight sm:text-7xl">
            World news,
            <br />
            <span className="text-cyan-400">clearly delivered.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-400">
            Global News Desk brings important stories together in one modern,
            accessible and multilingual news platform.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#latest"
              className="rounded-full bg-cyan-400 px-6 py-3 font-semibold text-slate-950 hover:bg-cyan-300"
            >
              Explore latest news
            </a>

            <a
              href="#languages"
              className="rounded-full border border-white/15 px-6 py-3 font-semibold hover:bg-white/10"
            >
              Explore languages
            </a>
          </div>
        </div>
      </section>

      {/* Main stories */}
      <section id="latest" className="mx-auto max-w-7xl px-6 pb-20">
        <div className="mb-8">
          <p className="text-sm font-semibold tracking-widest text-cyan-400">
            LATEST
          </p>
          <h2 className="mt-2 text-3xl font-bold">Stories that matter</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {stories.map((story) => (
            <article
              key={story.category}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition hover:-translate-y-1 hover:bg-white/[0.07]"
            >
              <div className="text-xs font-bold tracking-widest text-cyan-400">
                {story.category}
              </div>

              <h3 className="mt-4 text-2xl font-bold">{story.title}</h3>

              <p className="mt-4 leading-7 text-slate-400">
                {story.description}
              </p>

              <button className="mt-6 text-sm font-semibold text-white hover:text-cyan-400">
                Read more →
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Technology */}
      <section id="technology" className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <p className="text-sm font-semibold tracking-widest text-cyan-400">
            COMING NEXT
          </p>
          <h2 className="mt-3 text-3xl font-bold">
            A smarter way to follow the news
          </h2>
          <p className="mt-5 max-w-2xl leading-8 text-slate-400">
            Search, trusted sources, categories, article pages, translations,
            personalized feeds and live news infrastructure will be added
            step by step.
          </p>
        </div>
      </section>

      {/* Languages */}
      <section id="languages" className="mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-3xl border border-cyan-400/20 bg-cyan-400/[0.04] p-8 sm:p-12">
          <p className="text-sm font-semibold tracking-widest text-cyan-400">
            MULTILINGUAL
          </p>

          <h2 className="mt-3 text-3xl font-bold">
            News for readers around the world.
          </h2>

          <p className="mt-5 max-w-2xl leading-8 text-slate-400">
            Global News Desk is designed from the beginning to support
            multiple languages and localized experiences.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {["English", "اردو", "العربية", "Español", "Français"].map(
              (language) => (
                <span
                  key={language}
                  className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300"
                >
                  {language}
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Global News Desk</span>
          <span>World news, clearly delivered.</span>
        </div>
      </footer>
    </main>
  );
}