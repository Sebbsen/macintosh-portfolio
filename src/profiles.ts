export type Profile = {
  role: string
  headline: string
  about: string
  skills: string[]
  priority: string[]
  captions: Record<string, string>
  stories?: Record<string, string>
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
  GD: {
    role: 'Game Developer',
    headline: 'Gameplay programming · Godot & Unity',
    about: 'I build gameplay systems in Godot and prototype in Unity. In I Am NOT an Addict, I wrote the code that turns a roulette spin into damage, healing or shields. I also tested my AR portal with around 30 visitors at a Roman temple in Xanten.',
    skills: ['Godot', 'GDScript', 'Game design', 'Unity', 'C#', 'Prototyping', 'Quest 3', 'Spatial audio', 'Playtesting', 'Git', 'JavaScript', 'Blockly'],
    priority: ['godot', 'ruins', 'blockly', 'joss', 'python', 'dotnet'],
    captions: {
      godot: 'Roulette combat · Godot',
      ruins: 'Walk-through AR portal · Unity',
      blockly: 'Coding puzzles · Player feedback',
    },
    stories: {
      godot: 'In our roguelike, a spinning wheel resolves combat. I mapped the ball’s angle relative to the wheel to one of 37 pockets. The winning number determines damage, healing or shields.',
      ruins: 'I built a portal in Unity that visitors could walk through wearing a Quest 3. Spatial audio and a point cloud bring the Roman temple back to life. Around 30 people tried it in Xanten.',
    },
  },
  SD: {
    role: 'Software Developer',
    headline: 'C# & .NET · Java · 3 years in agile teams',
    about: 'I spent three years in agile frontend teams at u+i interact, defining APIs with backend developers and reviewing code. At university I worked on a C#/.NET backend for two semesters. In Java I studied OOP, design patterns and parallel programming.',
    skills: ['C#', '.NET', 'Java', 'SQL', 'Python', 'Git', 'Docker', 'REST APIs', 'TypeScript', 'JavaScript', 'Dart', 'Unity'],
    priority: ['ruins', 'dotnet', 'python', 'joss', 'blockly', 'godot', 'words'],
    captions: {
      ruins: 'AR prototype · C# & Unity',
      dotnet: '.NET · Entity Framework',
      python: 'Automated solution checks',
    },
    stories: {
      ruins: 'I built a Unity prototype in C# for the Meta Quest 3. A portal takes visitors into a point cloud model of a Roman temple. The prototype uses GPU compute shaders and spatial audio.',
    },
  },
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
