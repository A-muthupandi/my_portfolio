import { profile, socialProfiles } from '@/data/portfolio';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-inner">
        <div>
          <a className="nav-wordmark" href="#hero">Muthu Pandi<span aria-hidden="true">.</span></a>
          <p>Building practical, thoughtful software in Madurai.</p>
        </div>
        <div className="footer-links">
          <a href={`mailto:${profile.email}`}>Email</a>
          {socialProfiles.filter(({ id }) => id === 'github' || id === 'linkedin').map((social) => (
            <a key={social.id} href={social.url} target="_blank" rel="noopener noreferrer">{social.label}</a>
          ))}
          <a href="#hero">Back to top ↑</a>
        </div>
        <small>© {new Date().getFullYear()} {profile.fullName}</small>
      </div>
    </footer>
  );
}
