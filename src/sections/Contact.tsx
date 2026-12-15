import { socials } from '../data/portfolio';
import { ContactForm } from '../components/contact/ContactForm';
import { Card } from '../components/ui/Card';
import { socialIcons } from '../components/ui/socialIcons';
import { Reveal } from '../components/ui/Reveal';
import { Section } from '../components/ui/Section';

/** Email, LinkedIn and GitHub are shown here; other socials appear in the hero and footer. */
const contactPlatforms = ['email', 'linkedin', 'github'];

export function Contact() {
  const links = socials.filter((s) => contactPlatforms.includes(s.platform));
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let’s work together"
      description="Have a project in mind, a role to fill, or just want to say hi? My inbox is always open."
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <Reveal>
          <ul className="space-y-4">
            {links.map(({ platform, label, href, handle }) => {
              const Icon = socialIcons[platform];
              const external = href.startsWith('http');
              return (
                <li key={platform}>
                  <a
                    href={href}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="group flex items-center gap-4 rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:border-accent-300 focus-visible:outline-2 focus-visible:outline-accent-500 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-accent-500/50"
                  >
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent-50 text-accent-700 dark:bg-accent-500/10 dark:text-accent-300">
                      <Icon />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm text-zinc-500 dark:text-zinc-400">{label}</span>
                      <span className="block truncate font-medium text-zinc-900 group-hover:text-accent-600 dark:text-white dark:group-hover:text-accent-400">
                        {handle}
                      </span>
                      {external && <span className="sr-only">(opens in a new tab)</span>}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal delay={100}>
          <Card className="sm:p-8">
            <h3 className="mb-6 text-lg font-semibold text-zinc-900 dark:text-white">Send me a message</h3>
            <ContactForm />
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}
