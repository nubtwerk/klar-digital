export default function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
      <div className="absolute -inset-4 rounded-2xl bg-primary/20 blur-3xl" />
      <div className="relative overflow-hidden rounded-xl border border-white/10 bg-brand-navy-light shadow-2xl">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <div className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-red-400/80" />
            <span className="size-2.5 rounded-full bg-amber-400/80" />
            <span className="size-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <div className="ml-2 flex-1 rounded-md bg-white/5 px-3 py-1 text-xs text-slate-400">
            klardigital.no
          </div>
        </div>
        <div className="space-y-4 p-6">
          <div className="h-8 w-3/4 rounded-md bg-white/10" />
          <div className="h-4 w-full rounded bg-white/5" />
          <div className="h-4 w-5/6 rounded bg-white/5" />
          <div className="mt-6 grid grid-cols-3 gap-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded-lg border border-white/5 bg-white/5 p-3"
              >
                <div className="mb-2 size-6 rounded bg-primary/40" />
                <div className="h-2 w-full rounded bg-white/10" />
                <div className="mt-1 h-2 w-2/3 rounded bg-white/5" />
              </div>
            ))}
          </div>
          <div className="flex gap-2 pt-2">
            <div className="h-9 w-28 rounded-lg bg-primary" />
            <div className="h-9 w-24 rounded-lg border border-white/20" />
          </div>
        </div>
      </div>

      <div className="absolute -bottom-4 -left-4 rounded-lg border border-border bg-card px-4 py-3 shadow-lg">
        <p className="text-xs font-medium text-muted-foreground">Lighthouse</p>
        <p className="text-2xl font-bold text-brand-success">95+</p>
      </div>

      <div className="absolute -right-2 -top-2 rounded-lg border border-border bg-card px-4 py-3 shadow-lg">
        <p className="text-xs font-medium text-muted-foreground">Levering</p>
        <p className="text-2xl font-bold text-brand-navy">7 dager</p>
      </div>
    </div>
  );
}
