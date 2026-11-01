import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Container } from "@/components/ui/Container";
import { FlameStripe } from "@/components/ui/FlameStripe";
import { ta } from "@/lib/i18n/ta";
import { urls } from "@/lib/urls";

export const instant = false;

export const metadata: Metadata = {
  title: ta.loginPage.title,
  robots: { index: false, follow: false },
};

const fieldClass =
  "min-h-12 w-full border-2 border-line-strong bg-page px-4 text-ink focus-visible:border-ink focus-visible:outline-none";

/** Staff sign-in screen (design only). The real authentication, rate limiting and 2FA come with the CMS build. */
export default function LoginPage() {
  const t = ta.loginPage;
  return (
    <>
      <Header active="" />
      <main>
        <Container className="flex justify-center py-12 sm:py-20">
          <div className="w-full max-w-md border border-line">
            <FlameStripe className="h-1" />
            <form className="flex flex-col gap-5 p-6 sm:p-8">
              <div>
                <h1 className="font-serif text-3xl font-bold">{t.title}</h1>
                <p className="mt-2 text-ink-2">{t.intro}</p>
              </div>
              <label className="flex flex-col gap-1.5 text-sm font-semibold">
                {t.email}
                <input type="email" name="email" autoComplete="username" className={fieldClass} />
              </label>
              <label className="flex flex-col gap-1.5 text-sm font-semibold">
                {t.password}
                <input type="password" name="password" autoComplete="current-password" className={fieldClass} />
              </label>
              <button
                type="button"
                disabled
                className="min-h-12 rounded-[0_14px_0_14px] bg-flame px-6 font-bold text-white disabled:cursor-not-allowed disabled:opacity-70"
              >
                {t.submit}
              </button>
              <p className="text-[13px] text-muted">{t.notice}</p>
              <Link href={urls.home()} className="text-sm font-semibold text-flame-text">
                {t.back}
              </Link>
            </form>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
