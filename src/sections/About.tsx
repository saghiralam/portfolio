import { profile } from '../data/portfolio';
import { Reveal } from '../components/ui/Reveal';
import { Section } from '../components/ui/Section';

export function About() {
  return (
    <Section id="about" eyebrow="About" title="A little about me">
      <div className="grid items-start gap-12 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <Reveal className="mx-auto w-full max-w-sm">
          <div className="relative">
            <div aria-hidden="true" className="absolute -inset-3 -z-10 rounded-3xl bg-accent-500/15 blur-2xl" />
            <img
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              width={480}
              height={560}
              loading="lazy"
              decoding="async"
              className="aspect-[6/7] w-full rounded-2xl border border-zinc-200 object-cover shadow-lg dark:border-zinc-800"
            />
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="space-y-4 text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
            {profile.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <dl className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {profile.quickFacts.map(({ label, value }) => (
              <div
                key={label}
                className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/60"
              >
                <dt className="text-sm text-zinc-500 dark:text-zinc-400">{label}</dt>
                <dd className="mt-1 text-xl font-semibold text-zinc-900 dark:text-white">{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
