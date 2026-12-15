import { openSource } from '../data/portfolio';
import { GithubIcon } from '../components/ui/Icons';
import { Reveal } from '../components/ui/Reveal';
import { Section } from '../components/ui/Section';

export function OpenSource() {
  if (openSource.length === 0) return null;
  return (
    <Section id="open-source" eyebrow="Open source" title="Contributions">
      <ul className="divide-y divide-zinc-200 overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/60">
        {openSource.map((c) => (
          <Reveal as="li" key={c.repo}>
            <a
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 p-5 transition-colors hover:bg-zinc-50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent-500 dark:hover:bg-zinc-800/60"
            >
              <GithubIcon className="mt-0.5 shrink-0 text-zinc-500" />
              <span>
                <span className="block font-mono text-sm font-semibold text-zinc-900 dark:text-white">{c.repo}</span>
                <span className="mt-1 block text-zinc-600 dark:text-zinc-400">{c.description}</span>
                <span className="sr-only">(opens in a new tab)</span>
              </span>
            </a>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
