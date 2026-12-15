import { blogPosts } from '../data/portfolio';
import { ArrowRightIcon } from '../components/ui/Icons';
import { Reveal } from '../components/ui/Reveal';
import { Section } from '../components/ui/Section';
import { formatDate } from '../utils/date';

export function Blog() {
  if (blogPosts.length === 0) return null;
  return (
    <Section id="blog" eyebrow="Writing" title="Recent articles">
      <ul className="grid gap-6 md:grid-cols-3">
        {blogPosts.map((post, i) => (
          <Reveal as="li" key={post.url} delay={i * 80}>
            <article className="group relative flex h-full flex-col rounded-2xl border border-zinc-200 bg-white p-6 transition-colors hover:border-accent-300 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-accent-500/50">
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                <time dateTime={post.date}>{formatDate(post.date, true)}</time> · {post.readingTime}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-zinc-900 dark:text-white">
                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-accent-500"
                >
                  {post.title}
                </a>
              </h3>
              <p className="mt-2 flex-1 text-zinc-600 dark:text-zinc-400">{post.excerpt}</p>
              <span
                aria-hidden="true"
                className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent-600 dark:text-accent-400"
              >
                Read article
                <ArrowRightIcon width={16} height={16} className="transition-transform group-hover:translate-x-1" />
              </span>
            </article>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
