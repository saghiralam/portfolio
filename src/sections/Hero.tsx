import { profile } from '../data/portfolio';
import { Button } from '../components/ui/Button';
import { ArrowRightIcon, MapPinIcon } from '../components/ui/Icons';
import { SocialLinks } from '../components/ui/SocialLinks';

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="home-heading"
      className="relative isolate flex min-h-[min(calc(100svh-4rem),56rem)] items-center overflow-hidden py-20"
    >
      {/* Decorative background */}
      <div aria-hidden="true" className="hero-glow absolute inset-0 -z-10" />

      <div className="container-page">
        <div className="max-w-3xl animate-fade-up">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-3 py-1 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            {profile.availability}
          </p>

          <h1 id="home-heading" className="text-4xl font-extrabold tracking-tight text-zinc-900 sm:text-6xl dark:text-white">
            Hi, I’m <span className="text-accent-600 dark:text-accent-400">{profile.name}</span>
          </h1>
          <p className="mt-4 text-xl font-medium text-zinc-700 sm:text-2xl dark:text-zinc-300">{profile.role}</p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            {profile.valueStatement}
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href="#projects" size="lg">
              View Projects <ArrowRightIcon width={18} height={18} />
            </Button>
            <Button href="#contact" variant="secondary" size="lg">
              Contact Me
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
            <p className="inline-flex items-center gap-1.5 text-sm text-zinc-600 dark:text-zinc-400">
              <MapPinIcon width={16} height={16} /> {profile.location}
            </p>
            <SocialLinks className="-ml-2" />
          </div>
        </div>
      </div>
    </section>
  );
}
