import { certifications, education } from '../data/portfolio';
import { Card } from '../components/ui/Card';
import { ExternalLinkIcon } from '../components/ui/Icons';
import { Reveal } from '../components/ui/Reveal';
import { Section } from '../components/ui/Section';

export function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Education & certifications">
      <div className="grid gap-6 md:grid-cols-2">
        <Reveal>
          <Card className="h-full">
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">Education</h3>
            <ul className="mt-4 space-y-5">
              {education.map((ed) => (
                <li key={ed.degree}>
                  <p className="font-medium text-zinc-900 dark:text-zinc-100">{ed.degree}</p>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    {ed.school} · {ed.start} – {ed.end}
                  </p>
                  {ed.note && <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{ed.note}</p>}
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>

        <Reveal delay={100}>
          <Card className="h-full">
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">Certifications</h3>
            <ul className="mt-4 space-y-5">
              {certifications.map((cert) => (
                <li key={cert.name}>
                  <p className="font-medium text-zinc-900 dark:text-zinc-100">
                    {cert.url ? (
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 underline-offset-4 hover:text-accent-600 hover:underline dark:hover:text-accent-400"
                      >
                        {cert.name}
                        <ExternalLinkIcon width={14} height={14} />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    ) : (
                      cert.name
                    )}
                  </p>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    {cert.issuer} · {cert.year}
                  </p>
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}
