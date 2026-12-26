'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { FeaturedProject } from '@/types/portfolio';

interface ProjectDetailsProps {
  projects: readonly FeaturedProject[];
}

const team = [
  { name: 'Muthu Pandi', initials: 'MP', focus: { Technical: ['Web development'], People: ['Presentation', 'Communication'], Growth: ['Fast learner', 'Persistence'] }, contribution: 'Web development and presenting ideas', journey: 'Kept moving through education challenges and continued into software training.' },
  { name: 'Rithanya', initials: 'RI', focus: { Technical: ['Technology learning'], People: ['Team leadership', 'Coordination'], Growth: ['Responsibility', 'Confidence'] }, contribution: 'Team leadership and coordination', journey: 'Building technical and professional skills while taking responsibility for team work.' },
  { name: 'Ram', initials: 'RA', focus: { Technical: ['Quick understanding'], People: ['Clear communication', 'Teamwork'], Growth: ['Continuous learning'] }, contribution: 'Clear communication and quick understanding', journey: 'Growing through new learning opportunities and shared experiences.' },
  { name: 'Annalakshmi', initials: 'AN', focus: { Technical: ['Creative practice'], People: ['Team coordination', 'Communication'], Growth: ['Leadership'] }, contribution: 'Creative thinking and team coordination', journey: 'Developing confidence through collaboration and continued learning.' },
  { name: 'Pugal', initials: 'PG', focus: { Technical: ['Quick learning'], People: ['Public speaking', 'Rapport'], Growth: ['Calm under pressure'] }, contribution: 'Connecting teammates and building rapport', journey: 'Bringing people together and staying steady when work gets challenging.' },
];

const dimensions = ['All strengths', 'Technical', 'People', 'Growth'] as const;
type Dimension = (typeof dimensions)[number];

const roles = [
  { name: 'Sales & Marketing', initials: 'SM', summary: 'Finds customer needs, builds awareness, and shares market feedback.', partner: 'Works with Customer Support and Product to close the feedback loop.', next: 'Customer insight → qualified opportunities → customer outcomes' },
  { name: 'Engineering', initials: 'EN', summary: 'Develops software, reviews code, and improves product performance.', partner: 'Works with Product, Quality Assurance, and DevOps through delivery.', next: 'Engineer → Senior Engineer → Lead → Engineering Manager' },
  { name: 'Quality Assurance', initials: 'QA', summary: 'Tests software, reports issues, and helps protect product quality.', partner: 'Pairs with Engineering to reproduce, fix, and retest issues.', next: 'QA Analyst → QA Engineer → Test Lead → Quality Manager' },
  { name: 'DevOps', initials: 'DO', summary: 'Automates deployment and supports reliable cloud infrastructure.', partner: 'Coordinates with Engineering, QA, and IT Support for releases.', next: 'System Administrator → DevOps Engineer → Platform Lead' },
  { name: 'IT Support', initials: 'IT', summary: 'Troubleshoots workplace technology and keeps systems usable.', partner: 'Connects employees with systems, infrastructure, and clear guidance.', next: 'Support Technician → IT Engineer → IT Operations Manager' },
  { name: 'Customer Support', initials: 'CS', summary: 'Resolves customer questions and helps people use the product.', partner: 'Shares recurring questions with Sales, Product, and Engineering.', next: 'Support Associate → Senior Support → Customer Success Lead' },
  { name: 'Human Resources', initials: 'HR', summary: 'Supports recruitment, employee relations, and professional development.', partner: 'Helps every department build teams and support employee growth.', next: 'HR Assistant → HR Executive → People Manager' },
];

function SkillMatrix() {
  const [dimension, setDimension] = useState<Dimension>('All strengths');
  const [selectedName, setSelectedName] = useState(team[0].name);
  const selected = team.find((member) => member.name === selectedName) ?? team[0];

  return <div className="project-interaction skill-matrix" aria-labelledby="matrix-title">
    <div className="interaction-heading"><div><p className="section-index">TEAM VIEW</p><h4 id="matrix-title">Interactive skill matrix</h4></div><span>{team.length} profiles</span></div>
    <div className="matrix-filters" role="group" aria-label="Filter skills by strength type">{dimensions.map((item) => <button type="button" key={item} aria-pressed={dimension === item} onClick={() => setDimension(item)}>{item}</button>)}</div>
    <div className="matrix-layout"><div className="matrix-list" aria-label="Team members">{team.map((member) => {
      const skills = dimension === 'All strengths' ? Object.values(member.focus).flat() : member.focus[dimension];
      return <button className="matrix-member" type="button" key={member.name} aria-pressed={selectedName === member.name} onClick={() => setSelectedName(member.name)}><span className="member-avatar">{member.initials}</span><span className="matrix-member-copy"><b>{member.name}</b><span>{skills.join(' · ')}</span></span><span className="matrix-chevron" aria-hidden="true">→</span></button>;
    })}</div><aside className="member-spotlight" aria-live="polite"><p className="section-index">CONTRIBUTION SPOTLIGHT</p><h5>{selected.name}</h5><p>{selected.contribution}</p><div className="member-journey"><b>Learning journey</b><span>{selected.journey}</span></div></aside></div>
  </div>;
}

function SandAwayShowcase({ project }: { project: FeaturedProject }) {
  const [activeFeature, setActiveFeature] = useState(0);
  const contributionAreas = ['Problem research', 'Product concept & features', 'Team presentation & review'];
  return <div className="project-interaction sandaway-showcase" aria-labelledby="sandaway-title">
    <div className="interaction-heading"><div><p className="section-index">PRODUCT INNOVATION</p><h4 id="sandaway-title">SandAway concept</h4></div><span>Portable · Rechargeable</span></div>
    {project.images[0] ? <Image className="sandaway-poster-image" src={project.images[0].src} alt={project.images[0].alt} width={1600} height={900} sizes="(max-width: 1023px) 100vw, 48vw" /> : null}
    <div className="sandaway-problem"><p className="section-index">THE EVERYDAY PROBLEM</p><p>Sand sticks to skin, clothes, and footwear after the beach. Focused airflow is the product idea for a faster clean-up.</p></div>
    <div className="sandaway-contributions"><p className="section-index">TEAM CONTRIBUTION AREAS</p><div role="group" aria-label="Explore project contribution areas">{contributionAreas.map((area, index) => <button key={area} type="button" aria-pressed={activeFeature === index} onClick={() => setActiveFeature(index)}><span>0{index + 1}</span>{area}</button>)}</div><p className="sandaway-contribution-note" aria-live="polite">{['Observe the beach clean-up friction and define the problem clearly.', 'Shape the portable blower, rechargeability, and focused-airflow concept.', 'Bring the solution together through clear visuals, explanation, and team review.'][activeFeature]}</p></div>
  </div>;
}

function RoleWorkflow() {
  const [activeName, setActiveName] = useState(roles[1].name);
  const active = roles.find((role) => role.name === activeName) ?? roles[1];
  return <div className="project-interaction role-workflow" aria-labelledby="role-workflow-title">
    <div className="interaction-heading"><div><p className="section-index">ROLE EXPLORER</p><h4 id="role-workflow-title">See how departments connect</h4></div><span>{roles.length} departments</span></div>
    <div className="role-flow" role="group" aria-label="Choose a department">{roles.map((role, index) => <button type="button" key={role.name} aria-pressed={activeName === role.name} onClick={() => setActiveName(role.name)}><span>{role.initials}</span>{role.name}{index < roles.length - 1 ? <i aria-hidden="true">→</i> : null}</button>)}</div>
    <div className="role-detail" aria-live="polite"><div className="role-avatar">{active.initials}</div><div className="role-detail-content"><p className="section-index">SELECTED DEPARTMENT</p><h5>{active.name}</h5><p>{active.summary}</p><div className="role-partner"><b>Collaboration</b><span>{active.partner}</span></div><div className="role-partner"><b>Growth path</b><span>{active.next}</span></div></div></div>
  </div>;
}

function ProjectSpotlight({ project, index }: { project: FeaturedProject; index: number }) {
  return <article className={`project-spotlight project-spotlight-${project.fallbackMotif}`} id={project.detailsId}>
    <div className="spotlight-heading"><div><p className="section-index">PROJECT DEEP DIVE / 0{index + 1}</p><h3>{project.title}</h3><p>{project.subtitle}</p></div><span className="spotlight-index">0{index + 1}</span></div>
    <div className="spotlight-layout"><div className="spotlight-copy"><p className="spotlight-overview">{project.overview}</p><h4>What the experience covers</h4><ul className="spotlight-features">{project.features.map((feature) => <li key={feature}><span aria-hidden="true">↗</span>{feature}</li>)}</ul><div className="spotlight-stack"><p className="section-index">{project.stackLabel ?? 'TECHNOLOGIES'}</p><div className="project-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div></div></div>
      <div className="spotlight-module">{project.interactiveModule === 'skill-matrix' ? <SkillMatrix /> : project.interactiveModule === 'sand-away' ? <SandAwayShowcase project={project} /> : project.interactiveModule === 'role-workflow' ? <RoleWorkflow /> : null}</div></div>
  </article>;
}

export function ProjectDetails({ projects }: ProjectDetailsProps) {
  const detailedProjects = projects.filter((project) => project.detailsId && project.interactiveModule);
  if (!detailedProjects.length) return null;
  return <div className="project-deep-dives" aria-label="Project details">{detailedProjects.map((project, index) => <ProjectSpotlight project={project} index={index} key={project.slug} />)}</div>;
}
