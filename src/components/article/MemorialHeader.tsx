import Image from "next/image";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { CopyLinkButton } from "@/components/ui/CopyLinkButton";
import { Petal } from "@/components/ui/Petal";
import { ShareButtons } from "@/components/ui/ShareButtons";
import { ta } from "@/lib/i18n/ta";
import { siteUrl } from "@/lib/site";
import type { ArticlePageData } from "@/lib/types";

/**
 * Header for obituary notices: the family's portrait in a dark frame, the name and the notice
 * line, in a quiet centred card. Replaces the news headline and hero photo.
 */
export function MemorialHeader({ article }: { article: ArticlePageData }) {
  return (
    <header>
      <Breadcrumb items={article.breadcrumb} />
      <div className="mt-5 border-t-4 border-ink bg-wash px-5 pb-8 pt-8 text-center sm:px-10">
        {article.image && (
          <div className="mx-auto w-fit border border-ink bg-page p-1.5">
            <div className="relative h-[200px] w-[150px] overflow-hidden bg-line">
              <Image
                src={article.image.src}
                alt={article.image.alt}
                width={150}
                height={200}
                priority
                className="size-full object-cover"
              />
            </div>
          </div>
        )}
        <p className="mt-6 text-[13px] font-bold tracking-[3px] text-muted">{ta.homeSidebar.obituaries}</p>
        <h1 className="mt-2 font-serif text-[30px] font-bold leading-[1.45] sm:text-[40px]">{article.title}</h1>
        <Petal className="my-4 size-2.5 bg-ink" />
        {article.summary && <p className="text-lg leading-[1.8] text-ink-2">{article.summary}</p>}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[13px] text-muted">
        <span>{`${ta.article.published}: ${article.publishedLabel}`}</span>
        <div className="flex items-center gap-2">
          <ShareButtons url={`${siteUrl}${article.path}`} title={article.title} className="text-[13px] font-semibold text-ink-2" />
          <CopyLinkButton url={`${siteUrl}${article.path}`} />
        </div>
      </div>
    </header>
  );
}
