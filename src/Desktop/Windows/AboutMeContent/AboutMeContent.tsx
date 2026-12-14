import { profile, skills, specialized } from '@/portfolio'
import portrait from '@/images/sebastian-gremm-profil.png'
import system from '@/icons/system-icon.svg'
import './AboutMeContent.scss'

export const AboutMeContent = () => (
  <div className="about-me-content">
    <header>
      <img src={portrait} width="44" height="44" alt="" />
      <div>
        <h2>Sebastian Gremm</h2>
        {specialized ? profile.role : 'Frontend developer since 2019'}
      </div>
    </header>
    <p>{profile.about}</p>
    <h3>Tools & skills</h3>
    <ul>
      {skills.map(skill => <li key={skill}><img src={system} alt="" />{skill}</li>)}
    </ul>
  </div>
)
