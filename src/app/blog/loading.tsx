export default function BlogLoading() {
  return (
    <main className="min-h-screen bg-white" aria-busy="true" aria-label="Đang tải cẩm nang">
      {/* Hero placeholder — same footprint as PageHero size="compact" */}
      <section className="relative flex min-h-[46vh] overflow-hidden bg-ink md:min-h-[420px]">
        <div className="ds-container-wide relative z-10 flex flex-1 flex-col justify-end pb-12 pt-32 md:pb-16">
          <div className="mb-5 h-4 w-40 animate-pulse rounded-full bg-white/15" />
          <div className="h-12 w-full max-w-lg animate-pulse rounded-2xl bg-white/15" />
          <div className="mt-5 h-5 w-full max-w-md animate-pulse rounded-full bg-white/10" />
        </div>
      </section>

      <div className="ds-container-wide pb-24 pt-10 md:pt-12">
        <div className="mb-12 flex gap-2">
          {[88, 104, 96, 92].map((w, i) => (
            <div key={i} className="h-11 animate-pulse rounded-full bg-sand-100" style={{ width: w }} />
          ))}
        </div>
        <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="aspect-[4/3] rounded-[22px] bg-sand-100" />
              <div className="mt-4 h-6 w-24 rounded-full bg-sand-100" />
              <div className="mt-3 h-5 w-full rounded-full bg-sand-100" />
              <div className="mt-2 h-5 w-4/5 rounded-full bg-sand-100" />
              <div className="mt-3 h-4 w-2/3 rounded-full bg-sand-100" />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
