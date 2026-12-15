import { profile } from '../data/portfolio';
import { DownloadIcon, ExternalLinkIcon } from '../components/ui/Icons';
import { Reveal } from '../components/ui/Reveal';

export function Resume() {
  return (
    <section id="resume" aria-labelledby="resume-heading" className="py-20 sm:py-24">
      <div className="container-page">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-3xl bg-accent-600 px-6 py-14 text-center shadow-xl sm:px-12 dark:bg-accent-500/15 dark:ring-1 dark:ring-accent-500/30">
            <div aria-hidden="true" className="absolute -top-24 left-1/2 -z-10 size-96 -translate-x-1/2 rounded-full bg-white/20 blur-3xl dark:bg-accent-400/20" />
            <h2 id="resume-heading" className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Want the full picture?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-accent-100 dark:text-zinc-300">
              Download my resume for a complete overview of my experience, skills and education.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={profile.resumeUrl}
                download
                className="inline-flex items-center gap-2 rounded-lg bg-white px-7 py-3.5 text-base font-semibold text-accent-700 shadow-md transition hover:bg-accent-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <DownloadIcon /> Download Resume
                <span className="sr-only">(PDF)</span>
              </a>
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg px-6 py-3 text-base font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                View online <ExternalLinkIcon width={18} height={18} />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
