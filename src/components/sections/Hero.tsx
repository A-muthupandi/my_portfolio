import { HeroPortrait } from '@/components/ui/HeroPortrait';
import { profile, socialProfiles } from '@/data/portfolio';

interface HeroProps {
  hasProfileImage: boolean;
}

const githubProfile = socialProfiles.find(({ id }) => id === 'github');

const profileMarks: Record<(typeof socialProfiles)[number]['id'], string> = {
  github: 'GH',
  linkedin: 'in',
  leetcode: 'LC',
  hackerrank: 'HR',
  codechef: 'CC',
};

export function Hero({ hasProfileImage }: HeroProps) {
  return (
    <section className="hero section-shell" id="hero" aria-labelledby="hero-title">
      <div className="hero-content">
        <div className="hero-tools">
          <span className="hero-kicker">PORTFOLIO <span aria-hidden="true">/</span> 2026</span>
        </div>
        <p className="availability-badge">
          <span className="availability-dot" aria-hidden="true" />
          {profile.availability}
        </p>
        <p className="hero-location">{profile.location}</p>
        <h1 id="hero-title">{profile.fullName}</h1>
        <p className="hero-headline">{profile.headline}</p>
        <p className="hero-tagline">{profile.tagline}</p>
        <div className="hero-actions">
          {githubProfile ? (
            <a
              className="button button-primary"
              href="#projects"
            >
              View Projects <span aria-hidden="true">↗</span>
            </a>
          ) : null}
          <a className="button button-secondary" href={`mailto:${profile.email}`}>
            Hire / Contact <span aria-hidden="true">↗</span>
          </a>
          {profile.resumeUrl ? (
            <a className="button button-tertiary" href={profile.resumeUrl} download>
              Download Resume <span aria-hidden="true">↓</span>
            </a>
          ) : (
            <span className="button button-tertiary resume-unavailable" aria-disabled="true">
              Resume coming soon
            </span>
          )}
        </div>
        <nav className="hero-socials" aria-label="Social profiles">
          {socialProfiles.map((social) => (
            <a
              className="social-link"
              key={social.id}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${social.label}: ${social.description} (opens in a new tab)`}
            >
              <span aria-hidden="true">{profileMarks[social.id]}</span>
              <span>{social.label}</span>
            </a>
          ))}
        </nav>
      </div>
      <HeroPortrait hasProfileImage={hasProfileImage} />
    </section>
  );
}
