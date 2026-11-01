import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import { FlameStripe } from "@/components/ui/FlameStripe";
import { Container } from "@/components/ui/Container";
import { HeaderControls } from "@/components/layout/HeaderControls";
import { MoreNav } from "@/components/layout/MoreNav";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { formatMastheadDate } from "@/lib/i18n/date";
import { ta } from "@/lib/i18n/ta";
import { getNavigation } from "@/lib/data/navigation";
import { socialLinks } from "@/lib/site";
import { urls } from "@/lib/urls";

async function getTodayLabel() {
  "use cache";
  cacheLife("hours");
  return formatMastheadDate(new Date());
}

export async function Header({ active = "home" }: { active?: string }) {
  const [today, navItems] = await Promise.all([getTodayLabel(), getNavigation()]);

  return (
    <>
      <div data-header-bar className="border-b border-line">
        <Container className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-x-6 py-3 text-[13px] text-ink-2 md:py-4">
          <div className="flex flex-col items-start gap-2 justify-self-start">
            <span className="hidden font-serif text-lg font-bold text-ink md:block">{today}</span>
            <div className="flex items-center gap-5">
              <HeaderControls items={navItems} today={today} active={active} />
            </div>
          </div>
          <Link href={urls.home()} className="block">
            <Image
              src="/logo/sangathe-logo-dark.png"
              alt={ta.site.logoAlt}
              width={156}
              height={84}
              priority
              className="block h-14 w-auto sm:h-16 md:h-[84px] dark:hidden"
            />
            <Image
              src="/logo/sangathe-logo-light.png"
              alt={ta.site.logoAlt}
              width={156}
              height={84}
              className="hidden h-14 w-auto sm:h-16 md:h-[84px] dark:block"
            />
          </Link>
          <span className="flex items-center gap-3 justify-self-end">
            <span className="hidden items-center gap-1.5 md:flex">
              {socialLinks.map((s) => (
                <a
                  key={s.id}
                  href={s.href}
                  aria-label={s.label}
                  className="flex size-9 items-center justify-center"
                >
                  <SocialIcon id={s.id} variant="dark" context="header" />
                </a>
              ))}
            </span>
            <Link
              href={urls.login()}
              className="flex min-h-10 items-center gap-2 rounded-[0_12px_0_12px] bg-flame px-4 text-sm font-bold text-white hover:bg-flame-text sm:px-5 sm:text-[15px]"
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="max-sm:hidden">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21a8 8 0 0116 0" />
              </svg>
              {ta.header.login}
            </Link>
          </span>
        </Container>
      </div>

      <Container as="header" className="text-center">
        <nav
          aria-label={ta.site.categoriesNav}
          className="flex gap-x-1 overflow-x-auto text-base font-semibold [&>:first-child]:ml-auto [&>:last-child]:mr-auto"
        >
          {navItems.filter((item) => !item.menuOnly && !item.more).map((item) => {
            const isActive = item.slug === active;
            return (
              <Link
                key={item.slug}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`whitespace-nowrap border-b-[3px] px-3 pb-2 pt-3.5 ${
                  isActive ? "border-transparent text-flame-text" : "border-transparent"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
          <MoreNav items={navItems.filter((item) => item.more)} active={active} />
        </nav>
        <FlameStripe />
      </Container>
    </>
  );
}
