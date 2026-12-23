/* Interview Me library. To publish a recording, add one object to VIDEOS. Nothing else to edit.
   Keep files under 25 MiB (the Cloudflare Workers asset limit), or use a YouTube or Vimeo embed.

   An entry with no src or embed shows as a card with its links only.

   {
     category: 'watch-me-build',          // an id from VIDEO_CATEGORIES
     title: 'Title of the recording',
     description: 'One or two sentences.',
     duration: '4:12',                    // the real length
     thumbnail: 'video/my-clip.webp',
     src: 'video/my-clip.mp4',            // or: embed: 'https://www.youtube-nocookie.com/embed/VIDEO_ID'
     captions: 'video/my-clip.vtt',       // WebVTT, for file videos
     skills: ['Python', 'FastAPI'],
     links: [{ label: 'View the code', url: 'https://github.com/HaileyCummings/praxis' }],
     transcript: 'video/my-clip.txt'
   }
*/
window.VIDEO_CATEGORIES = [
  { id: 'meet-hailey', title: 'Meet Hailey', about: 'Professional introduction and career positioning.' },
  { id: 'watch-me-build', title: 'Watch Me Build', about: 'InsomniYap episodes, coding demonstrations, debugging and technical walkthroughs.' },
  { id: 'solutions', title: 'AI Solutions Engineering', about: 'Discovery, demonstrations, solution design and customer-facing technical decisions.' },
  { id: 'forward-deployed', title: 'Forward Deployed Engineering', about: 'Ambiguous customer problems, integrations, implementation and deployment.' },
  { id: 'applied-ai', title: 'AI Deployment & Applied AI', about: 'AI application architecture, retrieval, agentic workflows, evaluation and reliability.' },
  { id: 'behavioral', title: 'Behavioral Interviews', about: 'Common behavioral questions, conflict, failure, feedback, initiative and leadership.' },
  { id: 'case-studies', title: 'Enterprise Case Studies', about: 'Relevant professional experience and measurable outcomes.' }
];

window.VIDEOS = [
  {
    category: 'watch-me-build',
    title: 'InsomniYap: Build an asset risk assessment tool in Python',
    description: 'A guided walkthrough inspired by my work on APEX, with CSV handling, type conversion, risk-based filtering, and a debugging moment left in on purpose.',
    skills: ['Python', 'CSV data', 'Debugging'],
    links: [{ label: 'Watch on LinkedIn', url: 'https://lnkd.in/p/g-DCswyQ' }]
  },
  {
    category: 'watch-me-build',
    title: 'InsomniYap: From Python script to tested backend API',
    description: 'Questionable bedtimes, legitimate engineering: taking a risk assessment script from CSV ingestion to a tested API.',
    skills: ['Python', 'SQLite', 'SQL', 'FastAPI'],
    links: [{ label: 'Watch on LinkedIn', url: 'https://lnkd.in/p/gtYkzS_3' }]
  }
];
