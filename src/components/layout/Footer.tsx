import { profile } from '../../data/portfolio';
import { ArrowUpIcon } from '../ui/Icons';
import { SocialLinks } from '../ui/SocialLinks';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-zinc-200 py-10 dark:border-zinc-800">
      <div className="container-page flex flex-col items-center justify-between gap-6 sm:flex-row">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          © {year} {profile.name}. All rights reserved.
        </p>
        <SocialLinks />
        <a
          href="#home"
          className="inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-zinc-600 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-accent-500 dark:text-zinc-400 dark:hover:text-white"
        >
          Back to top <ArrowUpIcon width={16} height={16} />
        </a>
      </div>
    </footer>
  );
}
