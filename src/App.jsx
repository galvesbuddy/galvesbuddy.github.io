import Navigation from './components/Navigation.jsx';
import Section from './components/Section.jsx';
import ProjectCard from './components/ProjectCard.jsx';
import Icon from './components/Icon.jsx';
import useTheme from './hooks/useTheme.js';
import { experience, profile, projects, skillGroups } from './data/portfolio.js';

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <Navigation theme={theme} toggleTheme={toggleTheme} />
      <main id="main-content" className="main-content" tabIndex={-1}>
        <div className="content-container">
          <section id="overview" className="hero" aria-labelledby="hero-heading">
            <div className="hero-content">
              <h1 id="hero-heading">Software engineer.<br /><span>Backend focused.</span></h1>
              <p className="hero-introduction">Hi, I’m Gabriel.</p>
              <p className="hero-description">{profile.introduction}</p>
              <p className="hero-location"><Icon name="pin" size={15} />{profile.location}<span aria-hidden="true">·</span>UCF Computer Science graduate</p>
            </div>
          </section>

          <Section id="about" title="About me">
            <div className="about-grid">
              <div className="about-copy">{profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
              <div className="education-card">
                <span className="education-icon"><Icon name="book" size={24} /></span>
                <p className="small-label">Education</p>
                <h3>{profile.university}</h3>
                <p>{profile.degree}</p>
                <span className="education-date">{profile.graduation}</span>
              </div>
            </div>
          </Section>

          <Section id="experience" title="Experience">
            <article className="experience-card" aria-labelledby="capstone-title">
              <div className="experience-topline"><span className="context-tag">{experience.context}</span><span className="experience-date">{experience.start} — {experience.end}</span></div>
              <h3 id="capstone-title">{experience.title}</h3>
              <p className="experience-subtitle">{experience.subtitle}</p>
              <p className="experience-organization">{experience.organization}</p>
              <p className="experience-summary">{experience.summary}</p>
              <div className="impact-grid">
                {experience.highlights.map(({ value, label }) => <div className="impact-item" key={label}><strong>{value}</strong><span>{label}</span></div>)}
              </div>
              <ul className="achievement-list">{experience.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}</ul>
              <ul className="tag-list" aria-label="Capstone technologies">{experience.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
            </article>
          </Section>

          <Section id="projects" title="Personal projects">
            <div className="project-list">{projects.map((project) => <ProjectCard project={project} key={project.id} />)}</div>
          </Section>

          <Section id="skills" title="Technical skills">
            <div className="skills-grid">
              {skillGroups.map(({ icon, title, skills }) => (
                <div className="skill-group" key={title}>
                  <div className="skill-heading"><Icon name={icon} size={20} /><h3>{title}</h3></div>
                  <ul>{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
                </div>
              ))}
            </div>
          </Section>

          <footer className="site-footer"><p>© {new Date().getFullYear()} {profile.name}</p><a href="#overview">Back to top</a></footer>
        </div>
      </main>
    </>
  );
}
