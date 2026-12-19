import ContentSection from '../common/ContentSection';
import Panel from '../common/Panel';
import {
  achievements,
  certifications,
  credentialsSection,
  education,
} from '../../content/siteContent';

function Credentials() {
  return (
    <ContentSection
      id="credentials"
      className="reveal"
      eyebrow={credentialsSection.eyebrow}
      title={credentialsSection.title}
      copy={credentialsSection.copy}
    >
      <div className="credentials-grid">
        <Panel className="credentials-panel" innerClassName="credentials-inner">
          <h3 className="credentials-heading">Education</h3>
          <div className="education-list">
            {education.map((item) => (
              <div key={item.institution} className="education-item">
                <div className="education-item-header">
                  <h4>{item.institution}</h4>
                  <span>{item.period}</span>
                </div>
                <p className="education-credential">{item.credential}</p>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>
        </Panel>

        <Panel className="credentials-panel" innerClassName="credentials-inner">
          <h3 className="credentials-heading">Certifications</h3>
          <ul className="certification-list">
            {certifications.map((certification) => (
              <li key={certification}>{certification}</li>
            ))}
          </ul>

          <h3 className="credentials-heading credentials-heading-spaced">Achievements</h3>
          <div className="achievement-list">
            {achievements.map((achievement) => (
              <div key={achievement.title} className="achievement-item">
                <h4>{achievement.title}</h4>
                <p>{achievement.detail}</p>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </ContentSection>
  );
}

export default Credentials;
