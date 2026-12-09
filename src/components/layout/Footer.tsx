import { Github, Linkedin, Mail } from 'lucide-react';
import { useProfileData } from '@/data/profile';
import { useT } from '@/i18n/LanguageContext';

export function Footer() {
  const t = useT();
  const { profile } = useProfileData();
  const links = [
    { href: profile.linkedin, label: 'LinkedIn', icon: Linkedin, external: true },
    { href: `mailto:${profile.email}`, label: 'Email', icon: Mail, external: false },
    { href: profile.github, label: 'GitHub', icon: Github, external: true },
  ];
  return (
    <footer className="border-t border-border px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="font-mono text-xs text-muted-foreground">
          © {new Date().getFullYear()} {profile.name} · {t('footer.rights')}
          <span className="ml-2 text-muted-foreground/60">Lausanne, CH</span>
        </div>
        <div className="flex items-center gap-1">
          {links.map(({ href, label, icon: Icon, external }) => (
            <a
              key={label}
              href={href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="rounded-md p-2 text-muted-foreground transition-colors hover:text-foreground"
              aria-label={label}
            >
              <Icon className="size-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
