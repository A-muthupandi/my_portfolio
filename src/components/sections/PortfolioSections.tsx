'use client';

import { useState } from 'react';
import { ProjectCard } from '@/components/sections/ProjectCard';
import { ProjectDetails } from '@/components/sections/ProjectDetails';
import { achievements, compactProjectGroups, featuredProjects, focusAreas, lifeSkillProjects, lifeSkills, profile, services, skillGroups, socialProfiles } from '@/data/portfolio';
import { SectionHeading } from '@/components/ui/SectionHeading';

const filters = ['All projects', 'Technical projects', 'Life skill projects'] as const;
type Filter = (typeof filters)[number];

function Icon({ name }: { name: string }) {
  const marks: Record<string, string> = { Frontend: '↗', 'Full-Stack': '⌘', 'UI/UX': '◈', 'Responsive Websites': '◌', 'Full-Stack Web Apps': '⌘', 'Dashboards / UI Redesign': '▤' };
  return <span className="card-icon" aria-hidden="true">{marks[name] ?? '✳'}</span>;
}

export function PortfolioSections() {
  const [filter, setFilter] = useState<Filter>('All projects');
  const [phoneRevealed, setPhoneRevealed] = useState(false);
  const [copied, setCopied] = useState(false);
  const showTechnicalProjects = filter !== 'Life skill projects';
  const showLifeSkillProjects = filter !== 'Technical projects';
  const showCompactProjects = filter !== 'Life skill projects';

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  return <>
    <section className="section-shell content-section" id="skills" aria-labelledby="skills-title">
      <SectionHeading index="03 / CAPABILITIES" id="skills-title" title="What I bring to a team" description="A practical mix of interface craft, full-stack fundamentals, and a steady problem-solving mindset." />
      <div className="focus-grid">
        {focusAreas.map((area, index) => <article className="focus-card" key={area.title}>
          <span className="focus-number">0{index + 1}</span><Icon name={area.title.includes('Frontend') ? 'Frontend' : area.title.includes('Full-Stack') ? 'Full-Stack' : 'UI/UX'} />
          <h3>{area.title}</h3><p>{area.description}</p>
        </article>)}
      </div>
      <div className="skills-panel">
        <div><p className="section-index">TOOLS & TECHNOLOGIES</p><h3>My toolkit</h3></div>
        <div className="skill-groups">{skillGroups.map((group) => <div className="skill-group" key={group.id}>
          <h4>{group.label}</h4><div className="skill-chips">{group.skills.map((skill) => <span className="skill-chip" key={skill}>{skill}</span>)}</div>
        </div>)}</div>
      </div>
    </section>

    <section className="section-shell content-section" id="projects" aria-labelledby="projects-title">
      <SectionHeading index="04 / SELECTED WORK" id="projects-title" title="A few things I have built" description="Software projects and life-skill work, each with a clear problem and a thoughtful approach." />
      <div className="project-toolbar"><p>Explore the work <span>({featuredProjects.length + lifeSkillProjects.length + compactProjectGroups.reduce((n, group) => n + group.items.length, 0)} projects)</span></p><div className="filter-tabs" role="group" aria-label="Filter project categories">{filters.map((item) => <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}</div></div>
      {showTechnicalProjects ? <div className="project-category">
        <div className="project-category-heading"><div><p className="section-index">01 / TECHNICAL PROJECTS</p><h3>Software &amp; web experiences</h3></div><p>Selected interfaces and application work.</p></div>
        <div className="project-grid">{featuredProjects.map((project, index) => <ProjectCard project={project} index={index} key={project.slug} />)}</div>
        {showCompactProjects ? <div className="compact-projects">{compactProjectGroups.map((group) => <article className="compact-group" key={group.id}><div className="compact-heading"><div><p className="section-index">{group.stackLabel}</p><h3>{group.title}</h3></div><span>{String(group.items.length).padStart(2, '0')} projects</span></div><div className="compact-items">{group.items.map((item, index) => <div className="compact-item" key={item.name}><span className="compact-item-icon" aria-hidden="true">{group.id === 'games' ? ['+', '*', '>'][index] : ['#', 'o'][index]}</span><div><h4>{item.name}</h4><p>{item.description}</p></div><span className="compact-arrow" aria-hidden="true">{'\u2197'}</span></div>)}</div></article>)}</div> : null}
      </div> : null}
      {showLifeSkillProjects ? <div className="project-category life-skill-category">
        <div className="project-category-heading"><div><p className="section-index">02 / LIFE SKILL PROJECTS</p><h3>People, products &amp; collaboration</h3></div><p>Projects shaped by teamwork, problem-solving, and growth.</p></div>
        <div className="project-grid">{lifeSkillProjects.map((project, index) => <ProjectCard project={project} index={index} key={project.slug} />)}</div>
        <ProjectDetails projects={lifeSkillProjects} />
      </div> : null}
    </section>

    <section className="section-shell content-section" id="achievements" aria-labelledby="achievements-title">
      <SectionHeading index="05 / MILESTONES" id="achievements-title" title="Small wins, steady progress" description="Experiences that have shaped the way I learn, collaborate, and take on challenges." />
      <div className="achievement-grid">{achievements.map((item, index) => <article className={`achievement-card${index === 0 ? ' achievement-featured' : ''}`} key={item.title}><span className="achievement-mark" aria-hidden="true">{index === 0 ? '✦' : `0${index + 1}`}</span><div>{item.date && <p className="section-index">{item.date}</p>}<h3>{item.title}</h3>{item.distinction && <strong>{item.distinction}</strong>}<p>{item.description}</p></div></article>)}</div>
      <div className="profiles-row"><div><p className="section-index">AROUND THE WEB</p><h3>Find me online</h3></div><div className="profile-links">{socialProfiles.map((item) => <a href={item.url} target="_blank" rel="noopener noreferrer" key={item.id}><span>{item.label}</span><small>@{item.handle}</small><b aria-hidden="true">↗</b></a>)}</div></div>
    </section>

    <section className="section-shell content-section" id="beyond-code" aria-labelledby="life-title">
      <SectionHeading index="06 / BEYOND CODE" id="life-title" title="Built by more than code" description="Community, discipline, and a little competitive spirit shape how I show up every day." />
      <div className="life-grid">{lifeSkills.map((item, index) => <article className="life-card" key={item.title}><span aria-hidden="true">{['✧', '◎', '↗'][index]}</span><p className="section-index">{item.credential}</p><h3>{item.title}</h3><p>{item.description}</p></article>)}</div>
    </section>

    <section className="section-shell content-section" id="services" aria-labelledby="services-title">
      <SectionHeading index="07 / HOW I CAN HELP" id="services-title" title="Good ideas deserve good execution" description="I’m open to collaborating on practical, thoughtful digital products." />
      <div className="services-grid">{services.map((service) => <article className="service-card" key={service.title}><Icon name={service.title} /><h3>{service.title}</h3><p>{service.description}</p><a href="#contact">Let’s talk <span aria-hidden="true">↗</span></a></article>)}</div>
    </section>

    <section className="section-shell content-section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="contact-panel"><div className="contact-copy"><p className="section-index">08 / CONTACT</p><h2 id="contact-title">Have something<br />good in mind?</h2><p>I’m open to junior developer roles, freelance projects, and thoughtful collaborations. Tell me what you’re working on.</p><a className="button button-primary" href={`mailto:${profile.email}?subject=Let’s%20work%20together`}>Start a conversation <span aria-hidden="true">↗</span></a></div><div className="contact-details"><p className="contact-label">EMAIL</p><div className="contact-value"><a href={`mailto:${profile.email}`}>{profile.email}</a><button type="button" onClick={copyEmail}>{copied ? 'Copied ✓' : 'Copy'}</button></div><p className="contact-label">PHONE</p><div className="contact-value"><span>{phoneRevealed ? `${profile.phone.countryCode} ${profile.phone.digitGroups.join(' ')}` : 'Available on request'}</span><button type="button" onClick={() => setPhoneRevealed((value) => !value)}>{phoneRevealed ? 'Hide' : 'Reveal'}</button></div><p className="contact-label">BASED IN</p><p className="contact-location">{profile.location}</p><div className="contact-socials">{socialProfiles.filter(({ id }) => id === 'github' || id === 'linkedin').map((item) => <a key={item.id} href={item.url} target="_blank" rel="noopener noreferrer">{item.label} ↗</a>)}</div></div></div>
    </section>
  </>;
}
