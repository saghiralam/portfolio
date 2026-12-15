import { projects } from '../data/portfolio';
import { ProjectCard } from '../components/projects/ProjectCard';
import { Reveal } from '../components/ui/Reveal';
import { Section } from '../components/ui/Section';

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Selected work"
      description="A few things I’ve built recently. Each one taught me something new."
    >
      <ul className="grid gap-8 md:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal as="li" key={project.name} delay={(i % 2) * 100}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
