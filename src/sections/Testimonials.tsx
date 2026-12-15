import { testimonials } from '../data/portfolio';
import { Card } from '../components/ui/Card';
import { Reveal } from '../components/ui/Reveal';
import { Section } from '../components/ui/Section';

export function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <Section id="testimonials" eyebrow="Testimonials" title="Kind words">
      <ul className="grid gap-6 md:grid-cols-2">
        {testimonials.map((t, i) => (
          <Reveal as="li" key={t.name} delay={i * 100}>
            <Card className="h-full">
              <figure>
                <blockquote className="text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
                  <p>“{t.quote}”</p>
                </blockquote>
                <figcaption className="mt-6">
                  <p className="font-semibold text-zinc-900 dark:text-white">{t.name}</p>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">{t.title}</p>
                </figcaption>
              </figure>
            </Card>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
