import type { Project } from '../../types';
import { Button } from '../ui/Button';
import { ExternalLinkIcon, GithubIcon } from '../ui/Icons';
import { Tag } from '../ui/Tag';

export function ProjectCard({ project }: { project: Project }) {
  const { name, description, image, imageAlt, tags, liveUrl, repoUrl } = project;
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:transform-none dark:border-zinc-800 dark:bg-zinc-900/60">
      <div className="aspect-video overflow-hidden border-b border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-800">
        <img
          src={image}
          alt={imageAlt}
          width={800}
          height={450}
          loading="lazy"
          decoding="async"
          className="size-full object-cover transition duration-500 group-hover:scale-105 motion-reduce:transform-none"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold text-zinc-900 dark:text-white">{name}</h3>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">{description}</p>

        <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${name} tech stack`}>
          {tags.map((tag) => (
            <li key={tag}>
              <Tag>{tag}</Tag>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          {liveUrl && (
            <Button href={liveUrl} size="sm" aria-label={`Live demo of ${name} (opens in a new tab)`}>
              <ExternalLinkIcon width={16} height={16} /> Live demo
            </Button>
          )}
          {repoUrl && (
            <Button
              href={repoUrl}
              size="sm"
              variant="secondary"
              aria-label={`${name} source code on GitHub (opens in a new tab)`}
            >
              <GithubIcon width={16} height={16} /> GitHub
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
