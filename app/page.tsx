export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <header className="border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-6 py-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-red-600">
                Global News Desk
              </p>
              <h1 className="mt-1 text-3xl font-bold tracking-tight">
                World news, clearly delivered.
              </h1>
            </div>

            <nav className="flex flex-wrap gap-4 text-sm font-medium text-gray-600">
              <a href="#" className="hover:text-red-600">World</a>
              <a href="#" className="hover:text-red-600">Pakistan</a>
              <a href="#" className="hover:text-red-600">Business</a>
              <a href="#" className="hover:text-red-600">Technology</a>
              <a href="#" className="hover:text-red-600">Sports</a>
            </nav>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="rounded-3xl bg-gray-100 p-8 md:p-12">
          <p className="text-sm font-semibold uppercase tracking-wider text-red-600">
            Welcome
          </p>

          <h2 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">
            Your multilingual window to the world.
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-600">
            Global News Desk is being built to bring important stories from
            around the world together in one fast, modern and accessible place.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button className="rounded-full bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-700">
              Latest News
            </button>

            <button className="rounded-full border border-gray-300 bg-white px-6 py-3 font-semibold hover:bg-gray-50">
              Explore Languages
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-12">
        <div className="grid gap-6 md:grid-cols-3">
          <article className="rounded-2xl border border-gray-200 p-6">
            <p className="text-sm font-semibold text-red-600">WORLD</p>
            <h3 className="mt-3 text-xl font-bold">
              News from around the globe
            </h3>
            <p className="mt-3 text-gray-600">
              Follow major international stories as they develop.
            </p>
          </article>

          <article className="rounded-2xl border border-gray-200 p-6">
            <p className="text-sm font-semibold text-red-600">LANGUAGES</p>
            <h3 className="mt-3 text-xl font-bold">
              Built for multilingual readers
            </h3>
            <p className="mt-3 text-gray-600">
              Our platform will support multiple languages and localized
              experiences.
            </p>
          </article>

          <article className="rounded-2xl border border-gray-200 p-6">
            <p className="text-sm font-semibold text-red-600">COMING NEXT</p>
            <h3 className="mt-3 text-xl font-bold">
              Live news infrastructure
            </h3>
            <p className="mt-3 text-gray-600">
              Search, categories, sources, articles and more will be added
              step by step.
            </p>
          </article>
        </div>
      </section>

      <footer className="border-t border-gray-200">
        <div className="mx-auto max-w-7xl px-6 py-8 text-sm text-gray-500">
          © {new Date().getFullYear()} Global News Desk. All rights reserved.
        </div>
      </footer>
    </main>
  );
}