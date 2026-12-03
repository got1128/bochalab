import Link from "next/link";
import { getSeriesPosts, shortTitle, type Post } from "@/lib/posts";

// 系列導覽：列出同一個系列的所有文章（依 seriesOrder 排序），標出目前這篇。
// 正式網站只會列出已發布的文章（草稿不會出現）。

/** 文章標題上方的小標籤：「如何建立自己的網站」系列・第 1 篇 */
export function SeriesBadge({ post }: { post: Post }) {
  if (!post.series) return null;
  return (
    <a
      href="#series"
      className="mb-3 inline-flex items-center gap-2 rounded-full border border-brand/40 px-3 py-1 text-sm font-bold text-brand hover:bg-brand hover:text-paper"
    >
      「{post.seriesTitle}」系列・第 {post.seriesOrder} 篇
    </a>
  );
}

/** 文章最後的完整系列目錄＋上一篇／下一篇 */
export function SeriesNav({ post }: { post: Post }) {
  if (!post.series) return null;
  const list = getSeriesPosts(post.series);
  const i = list.findIndex((p) => p.url === post.url);
  const prev = i > 0 ? list[i - 1] : undefined;
  const next = i >= 0 && i < list.length - 1 ? list[i + 1] : undefined;

  return (
    <nav id="series" aria-labelledby="series-title" className="scroll-mt-6 rounded-xl border border-ink/15 bg-paper-deep/60 p-6">
      <p className="font-serif text-sm tracking-[0.25em] text-ink-muted">SERIES</p>
      <h2 id="series-title" className="mt-1 text-xl font-bold">
        {post.seriesTitle}
      </h2>

      <ol className="mt-4 space-y-2">
        {list.map((p) => {
          const current = p.url === post.url;
          return (
            <li key={p.url} className="flex gap-3">
              <span className="w-6 shrink-0 text-right font-mono text-ink-muted">{p.seriesOrder}.</span>
              {current ? (
                <span aria-current="page" className="font-bold">
                  {shortTitle(p)}
                  <span className="ml-2 rounded bg-brand px-1.5 py-0.5 text-xs text-paper">這一篇</span>
                </span>
              ) : (
                <Link href={p.url} className="text-brand underline-offset-4 hover:underline">
                  {shortTitle(p)}
                </Link>
              )}
            </li>
          );
        })}
      </ol>

      {(prev || next) && (
        <div className="mt-6 grid gap-3 border-t border-ink/15 pt-5 sm:grid-cols-2">
          {prev ? (
            <Link href={prev.url} className="rounded-lg border border-ink/15 bg-paper p-4 hover:border-brand">
              <span className="text-sm text-ink-muted">← 上一篇</span>
              <span className="mt-1 block font-bold">{shortTitle(prev)}</span>
            </Link>
          ) : (
            <span className="hidden sm:block" />
          )}
          {next && (
            <Link href={next.url} className="rounded-lg border border-ink/15 bg-paper p-4 text-right hover:border-brand">
              <span className="text-sm text-ink-muted">下一篇 →</span>
              <span className="mt-1 block font-bold">{shortTitle(next)}</span>
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
