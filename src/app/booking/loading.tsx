/* Shown instantly while /booking renders on the server */
export default function BookingLoading() {
  return (
    <main className="min-h-screen bg-white" aria-busy="true" aria-label="Đang tải trang đặt vé">
      {/* Hero placeholder — same footprint as PageHero size="compact" */}
      <section className="relative flex min-h-[46vh] overflow-hidden bg-ink md:min-h-[420px]">
        <div className="ds-container-wide relative z-10 flex flex-1 flex-col justify-end pb-12 pt-32 md:pb-16">
          <div className="mb-5 h-4 w-40 animate-pulse rounded-full bg-white/15" />
          <h1 className="font-display text-[clamp(2.4rem,6vw,4.75rem)] font-medium leading-[1.02] tracking-[-0.025em] text-white">
            Đặt Vé Tham Quan
          </h1>
          <div className="mt-5 h-5 w-full max-w-md animate-pulse rounded-full bg-white/15" />
        </div>
      </section>

      {/* Form skeleton */}
      <div className="mx-auto max-w-5xl px-4 py-10">
        <div className="mb-8 flex gap-3">
          {[0, 1, 2].map(i => (
            <div key={i} className="h-10 flex-1 animate-pulse rounded-full bg-sand-100" />
          ))}
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map(i => (
            <div key={i} className="rounded-[28px] p-2 ring-1 ring-ink/[0.07]">
              <div className="aspect-[4/3] animate-pulse rounded-[22px] bg-sand-100" />
              <div className="space-y-3 px-3 pb-3 pt-4">
                <div className="h-5 w-3/4 animate-pulse rounded-full bg-sand-100" />
                <div className="h-4 w-full animate-pulse rounded-full bg-sand-100" />
                <div className="h-4 w-1/2 animate-pulse rounded-full bg-sand-100" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
