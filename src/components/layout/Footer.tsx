import { ArrowUp, Pause, Play } from 'lucide-react';
import { footer, profile, ui } from '../../data/content';
import { PAGE_ORDER, ROUTES } from '../../lib/router';
import { Link } from '../ui/Link';
import { useT } from '../../hooks/useT';
import { setPaused, usePaused } from '../../lib/prefs';

export function Footer() {
  const { t } = useT();
  const paused = usePaused();
  return (
    <footer className="relative isolate overflow-hidden border-t border-line">
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/2 -z-10 h-80 w-[60rem] max-w-full -translate-x-1/2 aura [--p:30%]"
      />
      <p
        aria-hidden
        className="ticker pointer-events-none flex items-center justify-center gap-[0.15em] pt-12 text-[clamp(2.5rem,11vw,10rem)] whitespace-nowrap select-none"
        data-reveal
      >
        <img
          src={`${import.meta.env.BASE_URL}assets/generated/logo-192.webp`}
          width={163}
          height={192}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-[0.9em] w-auto"
        />
        <span className="text-outline">{profile.shortName}</span>
        <span className="text-gradient">.</span>
      </p>
      <nav aria-label={t(ui.footerNav)} className="shell">
        <ul className="flex flex-wrap justify-center gap-x-6 border-b border-line pb-6 text-sm">
          {PAGE_ORDER.map((id) => (
            <li key={id}>
              <Link
                to={ROUTES[id]}
                className="inline-flex min-h-11 items-center text-muted transition-colors hover:text-accent"
              >
                {t(id === 'home' ? ui.home : ui.nav[id])}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="shell flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-lg font-semibold">{profile.shortName}</p>
          <p className="mt-1 text-sm text-muted">
            {t(footer.tagline)} © {new Date().getFullYear()}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            aria-pressed={paused}
            onClick={() => setPaused(!paused)}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-sm text-muted transition-[color,border-color,scale] duration-150 hover:border-accent hover:text-fg"
          >
            {paused ? (
              <Play className="size-4" aria-hidden />
            ) : (
              <Pause className="size-4" aria-hidden />
            )}
            {t(paused ? footer.play : footer.pause)}
          </button>
          <a
            href="#main"
            data-magnetic
            className="group inline-flex items-center self-start rounded-full border border-line-strong py-2 pr-2 pl-5 text-sm font-medium transition-colors hover:border-accent sm:self-auto"
          >
            <span data-magnetic-inner className="inline-flex items-center gap-3">
              {t(footer.backToTop)}
              <span className="grid size-9 place-items-center rounded-full bg-surface-2 transition-transform duration-300 group-hover:-translate-y-1">
                <ArrowUp className="size-4" aria-hidden />
              </span>
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
