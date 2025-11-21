export default function Home() {
  const highlights = [
    "Bass-heavy drops sculpted by BeatsByNava",
    "Kannada punchlines forged in Dharwad",
    "Darkwave sitar textures meeting 808 grit",
  ];

  const schedule = [
    { label: "Release", value: "14 • 07 • 24" },
    { label: "Venue", value: "The Asura Yard, Bengaluru" },
    { label: "Gates", value: "18:30" },
  ];

  return (
    <div className="relative flex min-h-screen items-center justify-center px-4 py-16 sm:px-10 lg:px-14">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 top-1/3 h-64 w-64 rotate-12 rounded-full bg-gradient-to-br from-orange-500/40 via-pink-500/20 to-purple-600/30 blur-3xl" />
        <div className="absolute right-[-10%] top-[12%] h-72 w-72 rounded-full bg-gradient-to-br from-yellow-400/40 via-red-500/30 to-fuchsia-600/40 blur-[120px]" />
        <div className="absolute right-[18%] bottom-[-15%] h-80 w-80 rounded-full bg-gradient-to-tl from-emerald-400/20 via-sky-500/10 to-indigo-500/30 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.06),transparent_45%),radial-gradient(circle_at_80%_10%,rgba(255,0,128,0.08),transparent_55%),radial-gradient(circle_at_50%_80%,rgba(0,128,255,0.06),transparent_50%)]" />
      </div>

      <main className="relative z-10 flex w-full max-w-5xl justify-center">
        <div className="relative aspect-[3/4] w-full max-w-3xl overflow-hidden rounded-[3rem] border border-white/15 bg-white/5 p-[clamp(1.6rem,3vw,3rem)] text-white shadow-[0_24px_100px_-30px_rgba(0,0,0,0.75)] backdrop-blur-3xl">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_20%,rgba(255,255,255,0.08),transparent_58%),radial-gradient(circle_at_65%_75%,rgba(244,114,182,0.22),transparent_52%)]" />
          <div className="absolute inset-3 rounded-[2.5rem] border border-white/5" />

          <div className="relative flex h-full flex-col">
            <header className="flex items-center justify-between uppercase tracking-[0.4em] text-xs text-white/70">
              <span>Urban Mahakavya</span>
              <span>Rudra × BeatsByNava</span>
            </header>

            <div className="mt-8 flex flex-col gap-6">
              <span className="text-sm uppercase tracking-[0.6em] text-amber-200/70">Kannada Rap Single</span>
              <h1
                className="text-[clamp(4.5rem,17vw,8.5rem)] leading-none tracking-[0.12em] text-transparent drop-shadow-[0_20px_45px_rgba(255,42,91,0.55)]"
                style={{ fontFamily: "var(--font-poster)" }}
              >
                KARMA
              </h1>
              <p className="max-w-lg text-base leading-relaxed text-white/80 md:text-lg">
                A thunderous ode to street justice. Metres soaked in tradition, flows sharpened by the city. Karma breathes Bengaluru after-hours—moonlit rooftops, bike engines, and glimmering monsoon asphalt.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-[1.15fr_0.85fr]">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.45em] text-white/65">
                  <span className="h-px w-10 bg-gradient-to-r from-white/0 via-white/70 to-white/0" />
                  Featured Vibes
                  <span className="h-px w-10 bg-gradient-to-r from-white/70 via-white/0 to-white/0" />
                </div>
                <ul className="space-y-4 text-sm text-white/80">
                  {highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 rounded-2xl bg-white/5 px-5 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur">
                      <span className="mt-1 inline-flex h-2 w-2 shrink-0 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(255,193,7,0.9)]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <aside className="flex flex-col justify-between rounded-2xl border border-white/10 bg-black/30 p-6 backdrop-blur">
                <div className="flex flex-col gap-4">
                  <h2 className="text-sm uppercase tracking-[0.55em] text-white/70">Drop Details</h2>
                  <dl className="space-y-4 text-sm text-white/85">
                    {schedule.map((item) => (
                      <div key={item.label} className="flex flex-col">
                        <dt className="uppercase tracking-[0.3em] text-xs text-white/45">{item.label}</dt>
                        <dd className="mt-1 text-lg font-semibold text-white">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <div className="mt-8 rounded-2xl border border-amber-300/40 bg-gradient-to-br from-amber-500/10 via-orange-500/10 to-transparent p-5 text-xs uppercase tracking-[0.4em] text-amber-200">
                  Limited vinyl press. First 200 attendees get an exclusive lyric zine signed by Rudra.
                </div>
              </aside>
            </div>

            <footer className="mt-auto flex items-end justify-between gap-6 pt-10 text-xs uppercase tracking-[0.45em] text-white/55">
              <div className="flex flex-col gap-2">
                <span>Presented By</span>
                <span className="text-white">Nocturnal Cartel</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="h-px w-12 bg-gradient-to-r from-transparent via-white/50 to-transparent" />
                <span>Scan &amp; RSVP</span>
                <span className="h-px w-12 bg-gradient-to-r from-transparent via-white/50 to-transparent" />
              </div>
              <div className="flex flex-col items-end gap-2">
                <span>Soundcheck</span>
                <span className="text-white">16:00 • Invite Only</span>
              </div>
            </footer>
          </div>

          <div className="pointer-events-none absolute -left-24 top-1/2 hidden -translate-y-1/2 rotate-90 text-[0.95rem] uppercase tracking-[0.75em] text-white/20 lg:block">
            karma is the echo
          </div>
          <div className="pointer-events-none absolute -right-16 bottom-16 hidden rotate-90 text-[0.8rem] uppercase tracking-[0.6em] text-white/25 sm:block">
            Kannada rap renaissance
          </div>
        </div>
      </main>
    </div>
  );
}
