import { type FC } from 'react';
import journalerImage from '@images/journaler.webp';
import jumpyballImage from '@images/jumpyball.webp';
import chatioImage from '@images/chatio.webp';
import backroomsImage from '@images/backrooms.webp';
import backroomsPoolroomsImage from '@images/backrooms-poolrooms.webp';
import backroomsCasinoImage from '@images/backrooms-casino.webp';
import backroomsFunImage from '@images/backrooms-fun.webp';
import backroomsTheaterImage from '@images/backrooms-theater.webp';
import backroomsMotionImage from '@images/backrooms-motion.webp';
import backroomsLevel1Image from '@images/backrooms-level1.webp';
import domsCalendarImage from '@images/doms-calendar.webp';
import { ReactLogo, TSLogo, HTMLLogo, CSSLogo, SassLogo, DotNetLogo, CSharpLogo, CPlusPlusLogo, JavaLogo, PythonLogo, DjangoLogo, AngularLogo, KotlinLogo, SpringBootLogo, KubernetesLogo, GitHubActionsLogo, ViteLogo, JestLogo } from '@components/svgs';

export interface SkillItem {
  Logo: FC
  name: string
}

export interface ProjectItem {
  image: string
  gallery?: string[]
  title: string
  description: string
  tags: string[]
  demoUrl?: string
  demoLabel?: string
  githubUrl?: string
}

const JOB_START_YEAR = 2022;
const numberWords = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const yearsAtJob = new Date().getFullYear() - JOB_START_YEAR;
const yearsAtJobWord = numberWords[yearsAtJob - 1] ?? `${yearsAtJob}`;

export const description = `Software engineer based in Pittsburgh, PA. I graduated Summa Cum Laude from Pitt in 2023 with a CS degree and a minor in Spanish. For the past ${yearsAtJobWord} years I've been an engineer at a Fortune 500 retailer, working on a customer-facing E-commerce application that serves a high volume of users, primarily in Angular and TypeScript. Outside of work I build full-stack projects in React, Angular, Svelte, Python, and more.`;

export const skills: SkillItem[] = [
  { Logo: AngularLogo, name: 'Angular' },
  { Logo: TSLogo, name: 'TypeScript' },
  { Logo: ReactLogo, name: 'React' },
  { Logo: HTMLLogo, name: 'HTML 5' },
  { Logo: CSSLogo, name: 'CSS 3' },
  { Logo: SassLogo, name: 'Sass' },
  { Logo: KotlinLogo, name: 'Kotlin' },
  { Logo: SpringBootLogo, name: 'Spring Boot' },
  { Logo: JavaLogo, name: 'Java' },
  { Logo: CSharpLogo, name: 'C#' },
  { Logo: DotNetLogo, name: '.NET Core' },
  { Logo: CPlusPlusLogo, name: 'C++' },
  { Logo: PythonLogo, name: 'Python 3' },
  { Logo: DjangoLogo, name: 'Django' },
  { Logo: KubernetesLogo, name: 'Kubernetes' },
  { Logo: GitHubActionsLogo, name: 'GitHub Actions' },
  { Logo: JestLogo, name: 'Jest' },
  { Logo: ViteLogo, name: 'Vite' },
];

export const projects: ProjectItem[] = [
  {
    image: backroomsImage,
    gallery: [backroomsTheaterImage, backroomsMotionImage, backroomsCasinoImage, backroomsLevel1Image, backroomsPoolroomsImage, backroomsFunImage],
    title: 'The Backrooms',
    description: 'AI experiment: a backrooms horror game in a small C++ codebase on raylib, with procedurally generated worlds, textures, and sound. A run is one descent through seven levels, each with its own look, rules, and things hunting you. It also compiles to WebAssembly, so the live demo is the real game running in the browser, with touch controls on a phone. Mostly generated to see how far I could push the newer models and what I could learn about how lower level games are built. In active development.',
    tags: ['C++', 'raylib', 'WebAssembly', 'Game Development'],
    demoUrl: 'https://domcampese.github.io/backrooms-game/',
    githubUrl: 'https://github.com/DomCampese/backrooms-game',
  },
  {
    image: domsCalendarImage,
    title: "Dom's Calendar",
    description: "AI experiment: a shared calendar built with Claude Opus 5.6 to help me get better at organizing my social life. Friends log in with a password to see what I have coming up and suggest plans, and I approve or decline them. It warns about overlapping plans and emails me each suggestion. The site is on GitHub Pages, with a Cloudflare Worker and a D1 database behind it. The calendar itself is private, but anyone can read the page that explains it.",
    tags: ['TypeScript', 'Preact', 'Cloudflare Workers', 'D1'],
    demoUrl: 'https://calendar.domcampese.com/about/',
    demoLabel: 'Visit',
    githubUrl: 'https://github.com/DomCampese/doms-calendar',
  },
  {
    image: journalerImage,
    title: 'Journaler',
    description: 'A journaling app for mood tracking and daily entries. Built with a React frontend and a Django REST API using JWT authentication.',
    tags: ['React', 'Django', 'Python', 'JWT'],
    githubUrl: 'https://github.com/DomCampese/Journaler',
  },
  {
    image: chatioImage,
    title: 'Chat.io',
    description: 'Real-time chatrooms — create, join, and participate in live conversations. Flask backend with a vanilla JS frontend.',
    tags: ['Python', 'Flask', 'JavaScript'],
    githubUrl: 'https://github.com/DomCampese/Chat.io',
  },
  {
    image: jumpyballImage,
    title: 'Jumpy Ball',
    description: 'A Flappy Bird clone built with p5.js. Procedurally generated terrain, score tracking, and playable on both mobile and desktop.',
    tags: ['p5.js', 'JavaScript', 'Canvas'],
    demoUrl: 'https://domcampese.github.io/Jumpy-Ball/',
    githubUrl: 'https://github.com/DomCampese/Jumpy-Ball',
  },
];
