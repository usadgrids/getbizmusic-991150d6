import { Music2, Pause } from "lucide-react";

export function ProjectPaused() {
  return (
    <main className="gbm-navy-scope min-h-screen bg-background text-foreground">
      <div className="mx-auto flex min-h-screen w-full max-w-3xl flex-col items-center justify-center px-5 py-12 text-center sm:px-8">
        <div className="mb-8 flex items-center justify-center gap-3" aria-label="Get Biz Music">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg">
            <Music2 className="h-6 w-6" aria-hidden="true" />
          </span>
          <span className="text-left text-sm font-bold tracking-[0.22em] text-foreground">
            GET BIZ MUSIC
          </span>
        </div>

        <section className="w-full rounded-3xl border border-border bg-card p-7 shadow-2xl sm:p-12">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-primary">
            <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
            Project paused
          </div>

          <h1 className="text-balance font-serif text-4xl font-bold leading-tight text-card-foreground sm:text-5xl">
            This project is currently paused.
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
            Get Biz Music is taking a temporary break. All website pages and services are unavailable, and we are not accepting new orders, claims, or submissions right now.
          </p>

          <div className="mt-8 border-t border-border pt-7">
            <p className="text-sm font-medium leading-7 text-card-foreground sm:text-base">
              Thank you for your understanding. Please check back later.
            </p>
          </div>
        </section>

        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          San Diego County, California
        </p>
      </div>
    </main>
  );
}
