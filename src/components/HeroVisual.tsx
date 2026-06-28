export default function HeroVisual() {
  return (
    <div className="relative aspect-[4/5] w-full max-w-md lg:max-w-none">
      <div className="absolute inset-0 bg-[linear-gradient(160deg,#1e3a5f_0%,#0f2b46_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(37,99,235,0.25),transparent_55%)]" />
      <div className="relative flex h-full flex-col justify-between p-8 text-white">
        <div>
          <p className="eyebrow text-slate-400">Eksempel fra Hansen Bakeri</p>
          <p className="mt-6 max-w-xs text-2xl font-semibold leading-snug">
            &ldquo;Profesjonell nettside levert på 6 dager.&rdquo;
          </p>
        </div>
        <dl className="grid grid-cols-2 gap-6 border-t border-white/10 pt-8">
          <div>
            <dt className="text-xs uppercase tracking-wide text-slate-400">
              Levering
            </dt>
            <dd className="mt-1 text-3xl font-bold tabular-nums">7 d</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-slate-400">
              Lighthouse
            </dt>
            <dd className="mt-1 text-3xl font-bold tabular-nums text-brand-warm">
              95+
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
