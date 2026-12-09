"use server";

import { getArticle } from "@/lib/data/content";
import { addView, getRecordedViews } from "@/lib/data/views";

/** Returns the article's total reads, counting this one when `record` is true. */
export async function countView(categorySlug: string, slug: string, record: boolean): Promise<number | null> {
  const article = await getArticle(String(categorySlug), String(slug));
  if (!article) return null;
  const key = `${article.category.slug}/${article.slug}`;
  const recorded = record ? await addView(key) : await getRecordedViews(key);
  // `article.views` is the sample starting figure; with the database it is the column itself.
  return article.views + recorded;
}
