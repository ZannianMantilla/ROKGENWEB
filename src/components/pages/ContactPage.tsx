import { useState } from 'react';
import { Check, MapPin } from 'lucide-react';
import { detail, profile, services, whatsappLink, type ServiceIcon } from '../../data/content';
import { useT } from '../../hooks/useT';
import { serviceIcons } from '../../lib/catalog';
import { Contact } from '../sections/Contact';
import { BrandIcon } from '../ui/BrandIcon';
import { Paw } from '../ui/Paw';
import { buttonClasses } from '../ui/buttonStyles';

/** Contacto: formulario y canales directos, un armador de mensaje para WhatsApp y la ubicación. */
export function ContactPage() {
  const { t, lang } = useT();
  const [picked, setPicked] = useState<ServiceIcon[]>([]);
  const [when, setWhen] = useState<number | null>(null);
  const toggle = (id: ServiceIcon) =>
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const titles = services.items.filter((s) => picked.includes(s.icon)).map((s) => t(s.title));
  // Solo la inicial en minúscula: "diseño UI/UX", "sitios web y WordPress" conservan sus siglas.
  const lower = (x: string) => x[0].toLowerCase() + x.slice(1);
  const list = new Intl.ListFormat(lang, { type: 'conjunction' }).format(titles.map(lower));
  const message = [
    titles.length ? `${t(detail.quoteFor)} ${list}.` : t(detail.genericText),
    when !== null ? `${t(detail.whenText)} ${lower(t(detail.when[when]))}.` : '',
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <>
      <Contact level={1} />
      <div
        className="shell grid grid-cols-[minmax(0,1fr)] gap-4 pb-24 md:pb-32 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]"
        data-stagger
      >
        <section aria-labelledby="contact-by-service" className="gradient-ring card p-7 sm:p-10">
          <h2 id="contact-by-service" className="text-2xl font-semibold sm:text-3xl">
            {t(detail.byService)}
          </h2>
          <p className="mt-3 text-muted">{t(detail.byServiceIntro)}</p>

          <fieldset className="mt-7">
            <legend className="mb-3 text-sm font-semibold text-muted">
              {t(detail.servicesLabel)}
            </legend>
            <ul className="grid gap-3 sm:grid-cols-2">
              {services.items.map((s) => {
                const Icon = serviceIcons[s.icon];
                const on = picked.includes(s.icon);
                return (
                  <li key={s.icon}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggle(s.icon)}
                      className="group flex min-h-16 w-full items-center gap-3 rounded-2xl border border-line bg-surface-2/40 p-3.5 text-left transition-[border-color,background-color,scale] duration-200 hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent/10"
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-surface-2 text-accent transition-colors duration-200 group-aria-pressed:bg-brand group-aria-pressed:text-white">
                        <Icon className="size-5" aria-hidden />
                      </span>
                      <span className="font-semibold">{t(s.title)}</span>
                      <span
                        aria-hidden
                        className="ml-auto grid size-6 shrink-0 place-items-center rounded-full border border-line-strong text-white transition-[background-color,border-color] duration-200 group-aria-pressed:border-transparent group-aria-pressed:bg-brand"
                      >
                        <Check
                          className="size-3.5 scale-50 opacity-0 transition-[opacity,scale] duration-200 group-aria-pressed:scale-100 group-aria-pressed:opacity-100"
                          strokeWidth={3}
                        />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </fieldset>

          <fieldset className="mt-7">
            <legend className="mb-3 text-sm font-semibold text-muted">{t(detail.whenLabel)}</legend>
            <div className="flex flex-wrap gap-2">
              {detail.when.map((w, i) => (
                <button
                  key={i}
                  type="button"
                  aria-pressed={when === i}
                  onClick={() => setWhen(when === i ? null : i)}
                  className="min-h-11 rounded-full border border-line px-4 text-sm font-medium text-muted transition-[border-color,background-color,color,scale] duration-200 hover:border-accent hover:text-fg aria-pressed:border-accent-3/70 aria-pressed:bg-accent-3/10 aria-pressed:text-accent-3"
                >
                  {t(w)}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mt-8 rounded-3xl border border-line bg-bg/60 p-4 sm:p-5">
            <div className="mb-4 flex items-center gap-3 border-b border-line pb-3">
              <img
                src={`${import.meta.env.BASE_URL}assets/generated/logo-96.webp`}
                alt=""
                width={36}
                height={36}
                className="size-9 shrink-0 rounded-full bg-surface-2 object-contain p-1"
              />
              <div className="min-w-0">
                <p className="text-sm font-semibold">{profile.shortName}</p>
                <p className="flex items-center gap-1.5 text-xs text-muted">
                  <Paw className="size-3 -rotate-12 text-accent-3" />
                  {t(detail.previewLabel)}
                </p>
              </div>
            </div>
            <p
              aria-live="polite"
              className="ml-auto w-fit max-w-[92%] rounded-2xl rounded-br-md bg-[#1f6f54] px-4 py-3 text-[0.95rem] leading-relaxed text-white shadow-[0_12px_30px_-18px_#25d366]"
            >
              {message}
            </p>
          </div>

          <a
            href={whatsappLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            data-magnetic
            className={`${buttonClasses('primary')} mt-6 w-full sm:w-auto`}
          >
            <span data-magnetic-inner className="inline-flex items-center gap-2 whitespace-nowrap">
              <BrandIcon name="whatsapp" className="size-4" />
              {t(detail.sendBuilt)}
            </span>
          </a>
        </section>

        <section aria-labelledby="contact-where" className="gradient-ring card p-7 sm:p-10">
          <h2 id="contact-where" className="text-2xl font-semibold sm:text-3xl">
            {t(detail.whereIAm)}
          </h2>
          <ul className="mt-7 space-y-4">
            {profile.locations.map((place) => (
              <li key={place} className="flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-surface-2">
                  <MapPin className="size-4 text-accent" aria-hidden />
                </span>
                {place}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted">{profile.country}</p>
        </section>
      </div>
    </>
  );
}
