import { email, flagshipProjects, introduction, role } from '../portfolio';
import { FeaturedProject } from './PortfolioExtras';

export default function Hero({ onResume }) {
  return <section id="home" className="hero work-hero" aria-labelledby="hero-title">
    <div className="hero-layout">
      <h1 id="hero-title">Parth Dhage</h1>
      <div className="lead-project" id="work">
        <h2>Featured project</h2>
        <FeaturedProject project={flagshipProjects[0]} priority/>
      </div>
      <div className="hero-copy">
        <p className="hero-role">{role}</p>
        <p className="hero-description">{introduction}</p>
        <div className="hero-actions">
          <a className="primary-button" href={'mailto:' + email}>{email}</a>
          <button className="subtle-button" type="button" onClick={onResume}>View résumé</button>
        </div>
        <a className="paper-link hero-lab-link" href="#lab">Explore the interactive lab</a>
      </div>
    </div>
  </section>;
}
