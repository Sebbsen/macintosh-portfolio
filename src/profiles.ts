export type Profile = {
  role: string
  headline: string
  about: string
  skills: string[]
  priority: string[]
  captions: Record<string, string>
}

export const general: Profile = {
  role: 'Frontend Developer',
  headline: 'Web, apps & immersive experiences',
  about: 'I build interfaces for the web and mobile. My recent work also includes a walk-through AR reconstruction and a game built in Godot.',
  skills: ['HTML', 'CSS', 'Sass', 'Tailwind', 'JavaScript', 'Vue', 'WordPress', 'Pimcore', 'React', 'Flutter', 'Unity', 'Godot'],
  priority: [],
  captions: {},
}

export const profiles: Record<string, Profile> = {
  FE: {
    role: 'Frontend Developer',
    headline: '3 years at u+i interact · Freelance web work',
    about: 'I spent three years at u+i interact building Vue components with designers and developers. I helped build Bette’s product configurator and integrated Vue into TYPO3 for Audi BKK. As a freelancer, I build websites with Vue and WordPress.',
    skills: ['Vue.js', 'JavaScript', 'React', 'HTML', 'CSS', 'Sass', 'Tailwind', 'WordPress', 'TYPO3', 'Contentful', 'GraphQL', 'Pimcore'],
    priority: ['bette', 'alcina', 'kolkhorst', 'audi', 'transport', 'varrel'],
    captions: {
      bette: 'Product configurator · Vue.js',
      alcina: 'Shop components · Vue.js',
      kolkhorst: 'Freelance frontend · Vue.js',
    },
  },
}

export function profileFor(pathname: string): Profile {
  const match = /^\/([a-z]{2})(?:\/index\.html|\/)?$/i.exec(pathname)
  return (match && profiles[match[1].toUpperCase()]) || general
}
