import ContentSection from '../common/ContentSection';
import { experiences, experienceSection } from '../../content/siteContent';

function Experience() {
  return (
    <ContentSection
      id="experience"
      className="reveal"
      eyebrow={experienceSection.eyebrow}
      title={experienceSection.title}
      copy={experienceSection.copy}
    >
      <div className="experience-list">
        {experiences.map((experience) => (
          <article key={`${experience.role}-${experience.company}`} className="experience-card">
            <div className="experience-header">
              <div>
                <h3 className="experience-role">{experience.role}</h3>
                <p className="experience-company">{experience.company}</p>
              </div>
              <p className="experience-meta">
                {experience.period} | {experience.mode}
              </p>
            </div>
            <ul className="experience-highlights">
              {experience.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </ContentSection>
  );
}

export default Experience;
