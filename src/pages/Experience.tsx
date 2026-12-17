import useScrollAnimation from '../hooks/useScrollAnimation';

interface Role {
  title: string;
  organization: string;
  location: string;
  dates: string;
  highlights: string[];
}

const work: Role[] = [
  {
    title: 'Software Engineering Intern, Spotify for Artists',
    organization: 'Spotify',
    location: 'New York City, NY',
    dates: 'June 2026 – August 2026',
    highlights: [
      'Shipped a user-facing A/B experiment (React, TypeScript) improving filter discoverability across Spotify for Artists analytics pages, where location filter usage was under 1% of active user days. It drove a statistically significant 4% lift in filter adoption.',
      'Delivered the first experiment within two weeks, merging 15 PRs with a focus on code quality and coordinating with UX design, product, and data science.',
      'Scoped two follow-up experiments (time filters from chips to dropdowns, multi-select location panel), extending beyond the original internship scope.',
    ],
  },
  {
    title: 'Supervisor',
    organization: 'Wake Forest University Campus Recreation',
    location: 'Winston-Salem, NC',
    dates: 'August 2024 – Present',
    highlights: [
      'Supervise ~65 staff and 2,200 participants each year, serving as liaison between officials, maintenance, and leadership while enforcing safety and facility policies.',
    ],
  },
];

const leadership: Role[] = [
  {
    title: 'President',
    organization: 'Deacon Code',
    location: 'Winston-Salem, NC',
    dates: 'August 2024 – Present',
    highlights: [
      'Lead technical projects where students work together on web development, machine learning, and data scraping.',
      'Collaborated with team leaders to host a “Tech Talk” bringing employers from Microsoft, Google, and Gusto.',
    ],
  },
  {
    title: 'Vice President & Social Media Chair',
    organization: 'Braswell Philosophy',
    location: 'Winston-Salem, NC',
    dates: 'August 2024 – Present',
    highlights: [
      'Organize and host weekly open-ended discussions about life’s big questions, making room for diverse perspectives and respectful conversation.',
    ],
  },
  {
    title: 'Mentor and Teacher',
    organization: 'Musical Empowerment',
    location: 'Winston-Salem, NC',
    dates: 'September 2024 – Present',
    highlights: [
      'Teach piano to students aged 9–12, supporting the musical and personal development of underprivileged youth.',
      'Developed a mentorship model built on positive reinforcement and role modeling.',
    ],
  },
];

const RoleSection = ({ heading, roles }: { heading: string; roles: Role[] }) => {
  const { ref, isVisible } = useScrollAnimation();
  const visible = isVisible ? 'visible' : '';

  return (
    <section ref={ref} className="education-section">
      <h2 className={`section-title fade-in ${visible}`}>{heading}</h2>
      {roles.map((role) => (
        <div key={role.organization} className={`education-card fade-in stagger-1 ${visible}`}>
          <div className="education-header">
            <h3 className="education-degree">{role.title}</h3>
            <span className="education-year">{role.dates}</span>
          </div>
          <p className="education-school">
            {role.organization} · {role.location}
          </p>
          <ul className="detail-list">
            {role.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
};

const Experience = () => {
  const heroAnim = useScrollAnimation();

  return (
    <main className="about">
      <section
        ref={heroAnim.ref}
        className={`about-hero fade-in ${heroAnim.isVisible ? 'visible' : ''}`}
      >
        <h1 className="page-title animated-title">Experience</h1>
        <p className="page-subtitle">Where I've worked, led, and taught</p>
      </section>

      <RoleSection heading="Professional Experience" roles={work} />
      <RoleSection heading="Leadership & Community" roles={leadership} />
    </main>
  );
};

export default Experience;
