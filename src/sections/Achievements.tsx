import { achievements } from '../data/portfolio';
import { Card } from '../components/ui/Card';
import { StarIcon } from '../components/ui/Icons';
import { Reveal } from '../components/ui/Reveal';
import { Section } from '../components/ui/Section';

export function Achievements() {
  if (achievements.length === 0) return null;
  return (
    <Section id="achievements" eyebrow="Achievements" title="Highlights">
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {achievements.map((a, i) => (
          <Reveal as="li" key={a.title} delay={i * 80}>
            <Card className="h-full">
              <StarIcon className="text-accent-600 dark:text-accent-400" />
              <h3 className="mt-4 font-semibold text-zinc-900 dark:text-white">{a.title}</h3>
              <p className="mt-1 text-zinc-600 dark:text-zinc-400">{a.description}</p>
            </Card>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
