import { useState } from 'react';
import { Link } from 'react-router-dom';
import Gallery from '../components/Gallery';
import useScrollAnimation from '../hooks/useScrollAnimation';

const Home = () => {
  const heroAnim = useScrollAnimation();
  const aboutMeAnim = useScrollAnimation();
  const introAnim = useScrollAnimation();

  const [activeImage, setActiveImage] = useState(`${process.env.PUBLIC_URL}/images/marathon.jpg`);

  const aboutCards = [
    {
      id: 'school',
      title: 'Education',
      icon: '🎓',
      description: 'Computer Science & Psychology double major at Wake Forest, graduating May 2027',
      image: `${process.env.PUBLIC_URL}/images/tutoring.jpg`,
      position: 'top',
    },
    {
      id: 'experience',
      title: 'Experience',
      icon: '💼',
      description: 'Software Engineering Intern at Spotify, summer 2026',
      image: `${process.env.PUBLIC_URL}/images/experience.jpg`,
      position: 'left',
    },
    {
      id: 'projects',
      title: 'Projects',
      icon: '🚀',
      description: 'Learing as much as possible to stay well rounded and interesting',
      image: `${process.env.PUBLIC_URL}/images/coding.jpg`,
      position: 'right',
    },
    {
      id: 'interests',
      title: 'Interests',
      icon: '✨',
      description: '4 words: Running, Gym, Cooking, Music',
      image: `${process.env.PUBLIC_URL}/images/interests.jpg`,
      position: 'bottom',
    },
  ];

  return (
    <main className="home">
      <section className="hero">
        <div 
          ref={heroAnim.ref}
          className={`hero-content fade-in ${heroAnim.isVisible ? 'visible' : ''}`}
        >
          <div className="avatar-container">
            <div className="avatar">
              <img 
              src={`${process.env.PUBLIC_URL}/images/avatar.jpg`} 
              alt="Jason" 
              className="avatar-image"
              />
              </div>
              </div>

          <h1 className="hero-title animated-title">
            Hi, I'm <span className="highlight gradient-text">Jason</span>
          </h1>
          
          <p className="hero-tagline">
            Computer Science & Psychology Student · Former SWE Intern at Spotify
          </p>
          
          <p className="hero-description">
          I'm a Full-Stack Developer interested in the intersection of Computer Science and Psychology. Using Psychology to 
          be a more throughful developer. 
          </p>
          
          <div className="hero-cta">
            <Link to="/projects" className="btn btn-primary">
              View My Work
            </Link>
            <Link to="/contact" className="btn btn-secondary">
              Get In Touch
            </Link>
          </div>
        </div>
      </section>

      <section 
        ref={aboutMeAnim.ref}
        className="about-me-section"
      >
        <h2 className={`section-title fade-in ${aboutMeAnim.isVisible ? 'visible' : ''}`}>
          Get To Know Me
        </h2>
        <div className={`about-me-grid scale-in ${aboutMeAnim.isVisible ? 'visible' : ''}`}>
          {aboutCards.filter(c => c.position === 'top').map(card => (
            <div
              key={card.id}
              className={`about-card about-card-${card.position}`}
              onMouseEnter={() => setActiveImage(card.image)}
              onMouseLeave={() => setActiveImage(`${process.env.PUBLIC_URL}/images/marathon.jpg`)}
            >
              <span className="about-card-icon">{card.icon}</span>
              <h3 className="about-card-title">{card.title}</h3>
              <p className="about-card-desc">{card.description}</p>
            </div>
          ))}
          
          <div className="about-middle-row">
            {aboutCards.filter(c => c.position === 'left').map(card => (
              <div
                key={card.id}
                className={`about-card about-card-${card.position}`}
                onMouseEnter={() => setActiveImage(card.image)}
                onMouseLeave={() => setActiveImage(`${process.env.PUBLIC_URL}/images/marathon.jpg`)}
              >
                <span className="about-card-icon">{card.icon}</span>
                <h3 className="about-card-title">{card.title}</h3>
                <p className="about-card-desc">{card.description}</p>
              </div>
            ))}

            <div className="about-image-container">
              <img 
                src={activeImage} 
                alt="About me" 
                className="about-center-image"
              />
              <div className="about-image-glow"></div>
            </div>

            {aboutCards.filter(c => c.position === 'right').map(card => (
              <div
                key={card.id}
                className={`about-card about-card-${card.position}`}
                onMouseEnter={() => setActiveImage(card.image)}
                onMouseLeave={() => setActiveImage(`${process.env.PUBLIC_URL}/images/marathon.jpg`)}
              >
                <span className="about-card-icon">{card.icon}</span>
                <h3 className="about-card-title">{card.title}</h3>
                <p className="about-card-desc">{card.description}</p>
              </div>
            ))}
          </div>

          {aboutCards.filter(c => c.position === 'bottom').map(card => (
            <div
              key={card.id}
              className={`about-card about-card-${card.position}`}
              onMouseEnter={() => setActiveImage(card.image)}
              onMouseLeave={() => setActiveImage(`${process.env.PUBLIC_URL}/images/marathon.jpg`)}
            >
              <span className="about-card-icon">{card.icon}</span>
              <h3 className="about-card-title">{card.title}</h3>
              <p className="about-card-desc">{card.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* <Gallery /> */}

      <section 
        ref={introAnim.ref}
        className="intro-section"
      >
        <h2 className={`section-title fade-in ${introAnim.isVisible ? 'visible' : ''}`}>
          What I Do
        </h2>
        <div className="intro-grid">
          <div className={`intro-card scale-in stagger-1 ${introAnim.isVisible ? 'visible' : ''}`}>
            <div className="intro-icon">🎨</div>
            <h3>Web Design</h3>
            <p>Creating visually appealing websites and interfaces with tools like Figma.</p>
          </div>
          <div className={`intro-card scale-in stagger-2 ${introAnim.isVisible ? 'visible' : ''}`}>
            <div className="intro-icon">💻</div>
            <h3>Problem Solving</h3>
            <p>Challenging myself to find solutions for complex task.</p>
          </div>
          <div className={`intro-card scale-in stagger-3 ${introAnim.isVisible ? 'visible' : ''}`}>
            <div className="intro-icon">🚀</div>
            <h3>Having Fun</h3>
            <p>I don't have all the answers. But I love finding them!</p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;