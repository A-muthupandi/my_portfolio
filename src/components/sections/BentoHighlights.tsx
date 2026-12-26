import { SectionHeading } from '@/components/ui/SectionHeading';
import { achievements, education, profile } from '@/data/portfolio';

const diploma = education.find((entry) => entry.qualification.startsWith('Diploma'));
const academy = education.find((entry) => entry.status === 'current');
const hackathon = achievements.find((entry) => entry.title === 'VCET HackElite 2K25');

export function BentoHighlights() {
  return (
    <section className="section-shell content-section" id="highlights" aria-labelledby="highlights-title">
      <SectionHeading
        index="01 / HIGHLIGHTS"
        id="highlights-title"
        title="A quick introduction"
        description="A few verified highlights from my learning journey and work."
      />
      <div className="bento-grid">
        {hackathon ? (
          <article className="bento-card bento-card-award">
            <p className="bento-label">Recognition</p>
            <p className="bento-value">{hackathon.distinction}</p>
            <h3>{hackathon.title}</h3>
            <p>{hackathon.date}</p>
          </article>
        ) : null}
        {diploma ? (
          <article className="bento-card bento-card-education">
            <p className="bento-label">Diploma · Computer Science Engineering</p>
            <p className="bento-value">{diploma.result}</p>
            <h3>{diploma.institution}</h3>
            <p>{diploma.period}</p>
          </article>
        ) : null}
        {academy ? (
          <article className="bento-card">
            <p className="bento-label">Learning now</p>
            <h3>{academy.institution}</h3>
            <p>{academy.qualification} · {academy.period}</p>
          </article>
        ) : null}
        <article className="bento-card">
          <p className="bento-label">Based in</p>
          <h3>{profile.location}</h3>
          <p>Open to opportunities and freelance projects.</p>
        </article>
      </div>
    </section>
  );
}
