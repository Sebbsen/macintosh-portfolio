import { skills } from '@/portfolio'
import portrait from '@/images/sebastian-gremm-profil.png'
import system from '@/icons/system-icon.svg'
import './AboutMeContent.scss'

export const AboutMeContent = () => (
  <div className="about-me-content">
    <header>
      <img src={portrait} width="44" height="44" alt="" />
      <div>
        <h2>Sebastian Gremm</h2>
        Frontend developer since 2019
      </div>
    </header>
    <p>I build interfaces for the web and mobile. My recent work also includes a walk-through AR reconstruction and a game built in Godot.</p>
    <h3>Tools & skills</h3>
    <ul>
      {skills.map(skill => <li key={skill}><img src={system} alt="" />{skill}</li>)}
    </ul>
  </div>
)
