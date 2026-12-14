import { general } from './profiles'
import { resolveProfile } from './profilePreference'
import ruins from './Work/images/ruins.webp'
import godot from './Work/images/godot.webp'
import joss from './Work/images/joss.webp'
import words from './Work/images/words.webp'
import bette from './Work/images/bette.webp'
import alcina from './Work/images/alcina.webp'
import kolkhorst from './Work/images/kolkhorst.webp'
import transport from './Work/images/transportmulden.webp'
import varrel from './Work/images/tsv-varrel.webp'

export type Project = {
  id: string
  name: string
  category: 'XR' | 'Game' | 'App' | 'Web'
  context: string
  stack: string[]
  story: string
  image?: string
  alt?: string
  url?: string
  action?: string
}

const catalog: Project[] = [
  {
    id: 'ruins', name: 'Immersive Ruins', category: 'XR', context: 'Bachelor project · 2026',
    stack: ['Unity', 'C#', 'Meta Quest 3'],
    story: 'I built a walk-through AR portal at the Roman temple in Xanten. Visitors stepped into a point cloud reconstruction with spatial audio. I tested it on site with around 30 people.',
    image: ruins, alt: 'The temple at Xanten and its virtual reconstruction',
    url: 'https://youtu.be/iq4Yr-AOKoQ', action: 'Watch demo',
  },
  {
    id: 'godot', name: 'I Am NOT an Addict', category: 'Game', context: 'Indie game · In development',
    stack: ['Godot', 'GDScript'],
    story: 'In this roguelike, a roulette spin decides what happens in combat. I wrote the logic that maps each ball’s angle to one of 37 pockets and applies damage, healing or shields.',
    image: godot, alt: 'An early build showing two roulette wheels in combat',
    url: 'https://mashed-potato-games.itch.io/i-am-not-an-addict', action: 'Play on itch.io',
  },
  {
    id: 'joss', name: 'JOSS Fitness', category: 'App', context: 'University · Team project',
    stack: ['Flutter', 'Dart'],
    story: 'Which exercises belong in today’s workout? Our team built a fitness app for choosing exercises and putting them together into training plans. My focus was the app logic.',
    image: joss, alt: 'Three screens from the JOSS Fitness app',
  },
  {
    id: 'bette', name: 'Bette', category: 'Web', context: 'u+i interact · 2020',
    stack: ['Vue.js', 'Contentful', 'GraphQL'],
    story: 'I turned designs into Vue components for a bathroom manufacturer, fetched content from Contentful and helped build the interactive product configurator.',
    image: bette, alt: 'Bette bathroom collection on the German website',
    url: 'https://www.my-bette.com/',
  },
  {
    id: 'alcina', name: 'ALCINA', category: 'Web', context: 'u+i interact · 2021–22',
    stack: ['Vue.js'],
    story: 'ALCINA’s web presence serves shoppers and professional partners. I translated the agency’s designs into Vue components for the cosmetics brand.',
    image: alcina, alt: 'ALCINA storefront with featured cosmetics',
    url: 'https://www.alcina.com/de-de',
  },
  {
    id: 'audi', name: 'Audi BKK', category: 'Web', context: 'u+i interact · 2020',
    stack: ['Vue.js', 'TYPO3'],
    story: 'The health insurer’s website runs on TYPO3. I developed interactive modules in Vue and integrated them into the existing content management system.',
    url: 'https://www.audibkk.de/',
  },
  {
    id: 'words', name: 'Vokabel-App', category: 'App', context: 'University project',
    stack: ['Flutter'],
    story: 'Learners organise vocabulary into their own study sets. Each set tracks progress separately, so learners can edit words or restart one set while keeping the others intact.',
    image: words, alt: 'Vocabulary sets and individual learning progress',
  },
  {
    id: 'kolkhorst', name: 'Kolkhorst Brunnenbau', category: 'Web', context: 'Freelance · 2022',
    stack: ['Vue.js'],
    story: 'I built the frontend for a well drilling company in Vue, including the pages that introduce its services to prospective clients.',
    image: kolkhorst, alt: 'Kolkhorst Brunnenbau homepage',
    url: 'https://www.kolkhorst-brunnenbau.de/',
  },
  {
    id: 'transport', name: 'Transportmulden Schwier', category: 'Web', context: 'Freelance · 2023',
    stack: ['WordPress'],
    story: 'I implemented the company website in WordPress for a waste disposal business. The homepage guides visitors to the different disposal and container services.',
    image: transport, alt: 'Transportmulden Schwier website and service navigation',
    url: 'https://transportmulden.de/',
  },
  {
    id: 'varrel', name: 'TSV Varrel', category: 'Web', context: 'Freelance · 2018',
    stack: ['WordPress', 'PHP', 'HTML', 'CSS'],
    story: 'I designed and developed the sports club’s website, from the visual layout to the WordPress implementation in PHP, HTML and CSS.',
    image: varrel, alt: 'TSV Varrel sports club homepage',
    url: 'https://tsv-varrel.de/',
  },
]

// These are descriptive titles. The university projects have no public builds.
const universityProjects: Project[] = [
  {
    id: 'dotnet', name: 'C# Backend', category: 'App', context: 'University project · Two semesters',
    stack: ['C#', '.NET', 'Entity Framework'],
    story: 'I spent two semesters contributing to a university project’s backend in C# and .NET. Our team also used Entity Framework. I later used C# in Unity for my AR project, Immersive Ruins.',
  },
  {
    id: 'python', name: 'Python Editor', category: 'App', context: 'Hochschule Hannover · 2024–26',
    stack: ['Python', 'Moodle'],
    story: 'I built a browser-based Python editor for a self-paced Moodle course. Students could write a solution, submit it and have it checked automatically while working through the exercises.',
  },
  {
    id: 'blockly', name: 'Blockly Challenges', category: 'Game', context: 'Hochschule Hannover · 2024–26',
    stack: ['Blockly', 'Moodle'],
    story: 'I built a game-based editor where students solve coding puzzles by dragging blocks into place. Players can try ideas freely. Several quick presses of Run trigger a hint when they get stuck.',
  },
]

export const basche = { id: 'basche', name: 'Basche liefert', url: 'https://www.basche-liefert.de/' }

export const profile = resolveProfile()
export const specialized = profile !== general
export const skills = profile.skills

// All views share the same order, including case navigation and the Mac menu.
const selection = specialized ? [...catalog, ...universityProjects] : catalog
const priority = [...profile.priority, ...selection.map(project => project.id)]
export const projects = selection
  .map(project => ({ ...project, story: profile.stories?.[project.id] ?? project.story }))
  .sort((a, b) => priority.indexOf(a.id) - priority.indexOf(b.id))
