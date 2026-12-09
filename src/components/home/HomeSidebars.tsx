import Link from "next/link";
import { Thumb } from "@/components/ui/Thumb";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ta } from "@/lib/i18n/ta";
import { facebookPage } from "@/lib/site";
import type { AdBanner, GreetingItem, Story } from "@/lib/types";
import { urls } from "@/lib/urls";

const t = ta.homeSidebar;

function AllLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="mt-3 inline-block text-sm font-semibold text-flame-text">
      {children}
    </Link>
  );
}

/**
 * Right sidebar, top: image-only banners. Every banner is the same fixed 6:5 box (300x250), so
 * whatever an advertiser uploads can never push the layout around. Styled apart from the news
 * (tinted frame and a small "advertisement" caption instead of a section heading).
 */
export function AdvertsPanel({ items }: { items: AdBanner[] }) {
  return (
    <section aria-label={t.advertisements} className="border border-line-strong bg-wash p-3">
      <div className="mb-3 flex items-center gap-3 text-[11px] font-semibold tracking-[2px] text-muted">
        <span className="h-px flex-1 bg-line-strong" />
        {t.adLabel}
        <span className="h-px flex-1 bg-line-strong" />
      </div>
      <ul className="flex flex-col gap-3">
        {items.map((ad) => (
          <li key={ad.id}>
            <a
              href={ad.href}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="relative block aspect-[6/5] overflow-hidden bg-line shadow-[0_2px_10px_rgba(31,41,55,0.10)]"
            >
              <Thumb photo={ad.image} sizes="(min-width: 1280px) 280px, (min-width: 640px) 50vw, 100vw" />
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[13px] font-semibold">
        <Link href={urls.category("advertisements")} className="text-flame-text">
          {t.advertisementsAll}
        </Link>
        <Link href={urls.page("advertise")} className="text-muted hover:text-ink">
          {t.adPlace}
        </Link>
      </div>
    </section>
  );
}

/**
 * Right sidebar, below the banners. A dark panel with gold type (like the footer and video
 * section): the newest greeting is shown large, the rest as compact lines.
 */
export function GreetingsPanel({ items }: { items: GreetingItem[] }) {
  return (
    <section aria-label={t.greetings} className="bg-charcoal px-4 pb-4 pt-3.5 text-mist">
      <h2 className="mb-1 border-t-[3px] border-golden pt-3 font-serif text-xl font-bold text-white">{t.greetings}</h2>
      <ul>
        {items.map((g, i) => {
          const featured = i === 0;
          return (
            <li key={g.id} className={`border-b border-slate ${featured ? "pb-5 pt-3" : "py-3.5 last:border-b-0"}`}>
              <div className="flex items-center gap-3">
                {g.portrait && (
                  <span className={`relative block shrink-0 overflow-hidden rounded-full border-2 border-golden ${featured ? "size-16" : "size-11"}`}>
                    <Thumb photo={g.portrait} box={featured ? [64, 64] : [44, 44]} />
                  </span>
                )}
                <div className="min-w-0">
                  <span className="text-[11px] font-bold tracking-[1px] text-golden">{ta.greetingOccasions[g.occasion]}</span>
                  <h3 className={`font-serif font-bold text-white ${featured ? "mt-1.5 text-[22px] leading-[1.4]" : "text-[17px] leading-[1.5]"}`}>
                    <Link href={g.href}>{g.recipient}</Link>
                  </h3>
                </div>
              </div>
              {featured && g.message && <p className="mt-1.5 text-[13px] leading-[1.7] text-fog">{g.message}</p>}
            </li>
          );
        })}
      </ul>
      <Link href={urls.category("greetings")} className="mt-3 inline-block text-sm font-semibold text-golden">
        {t.greetingsAll}
      </Link>
    </section>
  );
}

/** Left sidebar: plain, quiet notices with a dark rule. */
export function ObituariesPanel({ items }: { items: Story[] }) {
  return (
    <section aria-label={t.obituaries}>
      <SectionHeading title={t.obituaries} tone="charcoal" compact />
      <ul>
        {items.map((s) => (
          <li key={s.id} className="flex items-start gap-3 border-b border-line py-3 first:pt-0">
            {s.image && (
              <Link href={s.href} tabIndex={-1} aria-hidden="true" className="relative h-[60px] w-[45px] shrink-0 overflow-hidden border border-ink bg-line">
                <Thumb photo={s.image} box={[45, 60]} />
              </Link>
            )}
            <div className="min-w-0">
              <h3 className="font-serif text-base font-bold leading-[1.5]">
                <Link href={s.href}>{s.title}</Link>
              </h3>
              {s.summary && <p className="mt-0.5 text-[13px] text-ink-2">{s.summary}</p>}
              <span className="mt-1 block text-xs text-muted">{s.timeLabel}</span>
            </div>
          </li>
        ))}
      </ul>
      <AllLink href={urls.category("obituaries")}>{t.obituariesAll}</AllLink>
    </section>
  );
}

/**
 * Facebook Page plugin. The iframe is lazy-loaded, so Facebook's scripts never compete with the
 * main content (LCP) and nothing loads until the visitor scrolls near it.
 */
export function FacebookWidget() {
  const src =
    "https://www.facebook.com/plugins/page.php?" +
    new URLSearchParams({
      href: facebookPage.url,
      tabs: "timeline",
      width: "260",
      height: "500",
      small_header: "false",
      adapt_container_width: "true",
      hide_cover: "false",
      show_facepile: "true",
    });
  return (
    <section aria-label={t.facebook}>
      <SectionHeading title={t.facebook} tone="flame" compact />
      <div className="flex justify-center border border-line bg-white">
        <iframe
          title={t.facebookFrame}
          src={src}
          width="260"
          height="500"
          loading="lazy"
          referrerPolicy="origin-when-cross-origin"
          allow="encrypted-media"
          className="block max-w-full border-0"
        />
      </div>
      <a href={facebookPage.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-semibold text-flame-text">
        {t.facebookOpen}
      </a>
    </section>
  );
}
