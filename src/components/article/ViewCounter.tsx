"use client";

import { useEffect, useState } from "react";
import { countView } from "@/app/actions/views";
import { EyeIcon } from "@/components/ui/EyeIcon";
import { ta } from "@/lib/i18n/ta";

/**
 * Read counter on the article page. The page itself is cached, so the live figure is fetched after
 * load. A read is counted once per browser tab session, so refreshing does not inflate it.
 */
export function ViewCounter({ category, slug, initial }: { category: string; slug: string; initial: number }) {
  const [views, setViews] = useState(initial);

  useEffect(() => {
    const key = `viewed:${category}/${slug}`;
    let record = true;
    try {
      record = !sessionStorage.getItem(key);
      sessionStorage.setItem(key, "1");
    } catch {
      /* storage blocked: count the read */
    }
    countView(category, slug, record)
      .then((total) => total !== null && setViews(total))
      .catch(() => {});
  }, [category, slug]);

  return (
    <span className="inline-flex items-center gap-1.5">
      <EyeIcon />
      {ta.mostRead.reads(views.toLocaleString("en-US"))}
    </span>
  );
}
