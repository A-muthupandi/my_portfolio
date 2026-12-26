import { SectionHeading } from '@/components/ui/SectionHeading';
import { education, profile } from '@/data/portfolio';

export function About() {
  return (
    <section className="section-shell content-section about-section" id="about" aria-labelledby="about-title">
      <SectionHeading
        index="02 / ABOUT"
        id="about-title"
        title="Learning, building, and growing"
        description="My path so far"
      />
      <div className="about-layout">
        <p className="about-bio">{profile.bio}</p>
        <div className="learning-journey">
          <h3>Learning journey</h3>
          <ol className="education-timeline">
            {education.map((entry) => (
              <li className="education-entry" key={`${entry.institution}-${entry.qualification}`}>
                <span className="timeline-marker" aria-hidden="true" />
                <div>
                  <p className="timeline-period">{entry.period}</p>
                  <h4>{entry.institution}</h4>
                  <p className="timeline-qualification">{entry.qualification}</p>
                  {entry.result ? <p className="timeline-result">{entry.result}</p> : null}
                  {entry.status === 'current' ? <span className="current-learning">Current learner</span> : null}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
