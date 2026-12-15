import { experience } from '../data/portfolio';
import { Reveal } from '../components/ui/Reveal';
import { Section } from '../components/ui/Section';
import { formatDate, toDateTime } from '../utils/date';

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Where I’ve worked"
    >
      <ol className="relative ml-3 border-l border-zinc-300 dark:border-zinc-700">
        {experience.map((job, i) => (
          <Reveal as="li" key={`${job.company}-${job.start}`} delay={i * 80} className="relative pb-12 pl-8 last:pb-0">
            <span
              aria-hidden="true"
              className="absolute -left-[7px] top-1.5 size-3.5 rounded-full border-2 border-white bg-accent-600 ring-4 ring-accent-100 dark:border-zinc-950 dark:bg-accent-400 dark:ring-accent-500/20"
            />
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
                {job.role}{' '}
                <span className="text-zinc-500 dark:text-zinc-400">·</span>{' '}
                {job.companyUrl ? (
                  <a
                    href={job.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent-600 underline-offset-4 hover:underline dark:text-accent-400"
                  >
                    {job.company}
                  </a>
                ) : (
                  <span className="text-accent-600 dark:text-accent-400">{job.company}</span>
                )}
              </h3>
              <p className="shrink-0 text-sm font-medium text-zinc-500 dark:text-zinc-400">
                <time dateTime={toDateTime(job.start)}>{formatDate(job.start)}</time> –{' '}
                <time dateTime={toDateTime(job.end)}>{formatDate(job.end)}</time>
              </p>
            </div>
            {job.location && <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{job.location}</p>}
            <ul className="mt-4 list-disc space-y-2 pl-5 text-zinc-700 marker:text-accent-500 dark:text-zinc-300">
              {job.achievements.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
