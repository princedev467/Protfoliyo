// Single source of truth for Prince's profile content.
// Every page reads from here — no duplicated or fake data.
export const profile = {
  name: 'Prince Movaliya',
  headline:
    'Full Stack Developer | MERN Stack Developer | React, Node.js, Express, MongoDB | BCA Graduate',
  shortHeadline: 'Full Stack Developer (MERN)',
  location: 'Surat, Gujarat, India',
  email: 'princemovaliya467@gmail.com',
  phoneDisplay: '+91 82381 97995',
  phoneHref: 'tel:+918238197995',
  photo: 'https://avatars.githubusercontent.com/u/232022565?s=800',
  github: 'https://github.com/princedev467',
  linkedin: 'https://www.linkedin.com/in/prince-movaliya-7246242b3',
  intro:
    'I build complete web applications — from database and APIs to the interface people actually use. My work centres on the MERN stack, with production-style projects covering e-commerce, learning platforms and productivity tools.',
};

export const qualification = {
  degree: 'Bachelor of Computer Applications (BCA)',
  institution: 'Sutex Bank College of Computer Applications & Science',
  period: '2023 – 2026',
  detail:
    'Graduate in computer applications with a foundation in programming, databases, web technologies and software development.',
};

export const work = {
  role: 'Full Stack Developer',
  company: 'Axoryte Infosoft',
  location: 'Surat, Gujarat',
  period: 'Jul 2026 – Present',
  detail:
    'Building and maintaining full-stack web applications with React, Node.js, Express and MongoDB — designing APIs, database schemas and responsive user interfaces end to end.',
};

export const skillGroups = [
  {
    title: 'Frontend',
    skills: [
      'JavaScript', 'TypeScript', 'React', 'Redux Toolkit', 'Vue',
      'Next.js / Nuxt', 'Tailwind CSS', 'Material UI', 'HTML5', 'CSS3',
    ],
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express', 'REST APIs', 'JWT', 'Socket.io'],
  },
  {
    title: 'Databases',
    skills: ['MongoDB', 'Mongoose', 'MySQL', 'PostgreSQL', 'Redis', 'Prisma'],
  },
  {
    title: 'Tools & Deployment',
    skills: ['Docker', 'Git / GitHub', 'Postman', 'Vercel', 'Render'],
  },
];

export const projects = [
  {
    name: 'ShopSphere — E-Commerce',
    summary:
      'A full e-commerce platform built feature by feature: buyer, seller and admin panels with role-based access, seller product management with colour variants, coupons, wishlist, search autocomplete and order flow. Next.js, TypeScript and PostgreSQL.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Tailwind CSS'],
    link: 'https://github.com/princedev467/E-commerce',
    linkLabel: 'View on GitHub',
  },
  {
    name: 'Elevate Knowledge',
    summary:
      'A learning management platform with course browsing, enrolment and checkout flows, built with a React frontend and a Node.js / Express API backed by MongoDB.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    link: 'https://elevelt-knowlwdge-frontend.vercel.app',
    linkLabel: 'View live site',
  },
  {
    name: 'Task Manager',
    summary:
      'A task management application for organising work with authenticated users, task creation, status tracking and a clean, responsive interface.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    link: 'https://task-manager-black-omega.vercel.app',
    linkLabel: 'View live site',
  },
];
