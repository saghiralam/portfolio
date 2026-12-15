import { skillGroups } from '../data/portfolio';
import { Card } from '../components/ui/Card';
import { Reveal } from '../components/ui/Reveal';
import { Section } from '../components/ui/Section';

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Tech stack"
      description="The tools and technologies I use to design, build and ship products."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group, i) => (
          <Reveal key={group.category} delay={i * 80}>
            <Card className="h-full">
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">{group.category}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-sm text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800/60 dark:text-zinc-300"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
