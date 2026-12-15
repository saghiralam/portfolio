import { socials } from '../../data/portfolio';
import { socialIcons } from './socialIcons';

/** Row of icon-only social links. Each link has an accessible name. */
export function SocialLinks({ className = '' }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {socials.map(({ platform, label, href }) => {
        const Icon = socialIcons[platform];
        const external = href.startsWith('http');
        return (
          <li key={platform}>
            <a
              href={href}
              aria-label={label}
              title={label}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="inline-flex size-10 items-center justify-center rounded-lg text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-accent-500 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
            >
              <Icon />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
