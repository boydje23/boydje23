import Card, { CardImage } from '../components/Card';
import useScrollAnimation from '../hooks/useScrollAnimation';

interface Project {
  title: string;
  date: string;
  description: string;
  tags: string[];
  link?: string;
  // Optional. Use a real screenshot in public/images/projects/ with alt text
  // that says what it shows, e.g.
  // image: { src: `${process.env.PUBLIC_URL}/images/projects/example.png`, alt: '...' },
  image?: CardImage;
  // Optional URL of a running version of the project.
  demo?: string;
}

const featuredProjects: Project[] = [
  {
    title: 'Senior Honors Project',
    date: 'Aug 2026 – May 2027 (in progress)',
    description: 'Building and load-testing a backend system for a conversational AI platform, comparing synchronous and asynchronous designs on speed, scalability, and performance under heavy traffic.',
    tags: ['REST API', 'PostgreSQL', 'Message Queue', 'Load Testing'],
  },
  {
    title: 'Lecture to Study Guide',
    date: 'Nov 2026 – Dec 2026',
    description: 'A full-stack web app that turns a recorded lecture into a transcript, notes, a timestamped glossary, a quiz, and a spoken recap. Each user signs in to their own saved history, and every push to main runs the test suite before deploying to Azure with GitHub Actions.',
    tags: ['React', 'Python', 'Flask', 'Azure AI', 'Cosmos DB', 'GitHub Actions'],
    link: 'https://github.com/boydje23/lecture-to-study-guide',
  },
  {
    title: 'Music Sequencing with Reinforcement Learning',
    date: 'Dec 2026',
    description: 'Trains Q-learning, SARSA, and DQN agents to pick the next track for a simulated listener who gets tired of repetition. With a strong-fatigue listener, DQN scored 0.89 per session against 0.35 for the best simple rule. With the default listener, no agent reliably beat that rule, and the write-up looks at why.',
    tags: ['Python', 'PyTorch', 'Gymnasium', 'Reinforcement Learning'],
    link: 'https://github.com/boydje23/Music-RL',
  },
  {
    title: 'Spotify Network Analysis',
    date: 'Oct 2025 – Dec 2025',
    description: 'Builds a network of songs linked by shared artists from Spotify\'s Top 200 charts in Japan, the United States, Nigeria, Denmark, and Brazil. Identified a bridge song connecting the US and Japan and a 90-song Nigerian collaboration cluster.',
    tags: ['Python', 'NetworkX', 'Pandas', 'NumPy', 'Matplotlib'],
    link: 'https://github.com/boydje23/Spotify-Network-Analysis',
  },
  {
    title: 'Baseball Statistical Analysis and Salary Predictor',
    date: 'Sep 2025 – Nov 2025',
    description: 'A four-person team project predicting 2025 MLB salaries from 2021–2024 hitting stats using mixed-effects regression, KNN, and random forest. The best model (KNN) explained 57% of the variance in log salary on held-out data, with age as the dominant predictor.',
    tags: ['Python', 'scikit-learn', 'statsmodels', 'Pandas', 'Matplotlib'],
    link: 'https://github.com/boydje23/Baseball-Statistical-Analysis-and-Salary-Predictor',
  },
  {
    title: 'Portfolio Website',
    date: 'Dec 2025 – Present',
    description: 'This site: an interactive portfolio built with React and TypeScript, with light and dark themes, scroll animations, and an animated background. Deployed on GitHub Pages.',
    tags: ['React', 'TypeScript', 'CSS', 'GitHub Pages'],
    link: 'https://github.com/boydje23/boydje23',
  },
];

const earlierProjects: Project[] = [
  {
    title: 'Wordle',
    date: 'Feb 2025 – Apr 2025',
    description: 'A customizable Wordle game, playable in the terminal (Java) or the browser. Players can load their own word lists, so it works in other languages or as a vocabulary-learning tool.',
    tags: ['Java', 'JavaScript', 'HTML', 'CSS'],
    link: 'https://github.com/boydje23/Wordle',
  },
  {
    title: 'FitTrack Health App',
    date: 'Feb 2025',
    description: 'An iOS app for planning meals, logging workouts by date, and tracking daily and weekly calories. Workout and calorie logs are saved on the device between sessions.',
    tags: ['Swift', 'SwiftUI'],
    link: 'https://github.com/boydje23/HealthApp',
  },
  {
    title: 'Psychopath Test RPG',
    date: 'Apr 2024',
    description: 'A text-based role-playing game that combines my two majors: the choices you make in the story raise your character\'s score on the PCL-R, a psychology checklist used to assess psychopathy.',
    tags: ['Java'],
    link: 'https://github.com/boydje23/Psychopath-Test-RPG',
  },
  {
    title: 'Tic-Tac-Toe',
    date: 'Dec 2023',
    description: 'A desktop tic-tac-toe game with a graphical interface, and one of my first programming projects.',
    tags: ['Java', 'Swing'],
    link: 'https://github.com/boydje23/tik-tac-toe-game',
  },
];

const ProjectGrid = ({ heading, projects }: { heading: string; projects: Project[] }) => {
  const { ref, isVisible } = useScrollAnimation();
  const visible = isVisible ? 'visible' : '';

  return (
    <section ref={ref}>
      <h2 className={`section-title projects-heading fade-in ${visible}`}>{heading}</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div
            key={project.title}
            className={`scale-in stagger-${(index % 3) + 1} ${visible}`}
          >
            <Card {...project} demoLink={project.demo} linkText="View on GitHub" />
          </div>
        ))}
      </div>
    </section>
  );
};

const Projects = () => {
  const heroAnim = useScrollAnimation();

  return (
    <main className="projects">
      <section 
        ref={heroAnim.ref}
        className={`projects-hero fade-in ${heroAnim.isVisible ? 'visible' : ''}`}
      >
        <h1 className="page-title animated-title">Projects</h1>
        <p className="page-subtitle">A collection of my recent work and side projects</p>
      </section>

      <ProjectGrid heading="Featured" projects={featuredProjects} />
      <ProjectGrid heading="Earlier Projects" projects={earlierProjects} />
    </main>
  );
};

export default Projects;
