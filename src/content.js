// Everything on the site comes from this file. Search for "FILL IN" and replace
// each one with your own details. Leave a field as '' to hide it.

export const PROFILE = {
  name: 'Ali Abbas',
  role: 'Python back-end developer',
  location: 'Pakistan', // FILL IN: your city, e.g. 'Lahore, Pakistan'
  headline: 'I build Python back ends, and I write the tests that keep them honest.',
  intro:
    'I design APIs with FastAPI, model data with pandas, and prove the rules with pytest before anything ships. Right now I’m finishing an Advanced Python programme and looking for an internship or junior role.',
  available: true, // false hides the "Open to work" label
  email: '', // FILL IN: your email address
  github: 'https://github.com/aliabbas024',
  linkedin: '', // FILL IN: your LinkedIn profile link
  resume: '', // FILL IN: put resume.pdf in the public folder and write '/resume.pdf'
}

export const ABOUT = [
  'I like problems that have rules: a league with a budget, a role limit and a captain who scores double. My job is to turn rules like those into code that refuses anything that breaks them, and tests that fail the moment someone changes one.',
  // FILL IN: a second paragraph about you: your studies, what you want to work on next.
]

export const SKILLS = [
  { group: 'Language', items: ['Python'] },
  { group: 'Back end', items: ['FastAPI', 'REST APIs', 'Pydantic', 'uvicorn', 'JSON'] },
  { group: 'Data', items: ['pandas', 'NumPy', 'CSV'] },
  { group: 'Testing', items: ['pytest', 'fixtures', 'TestClient', 'mutation checks'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Claude'] },
]

export const PROJECTS = [
  {
    name: 'The Dugout',
    kind: 'Fantasy cricket league · class project',
    summary:
      'A fantasy cricket league for a class: everyone picks eleven players under 100 credits, the API refuses any team that breaks a league rule and says which one, and points come from real ball-by-ball match data.',
    points: [
      'FastAPI service: register teams, look up players, franchises, credits and points',
      'Every league rule (size, budget, roles, max 7 per franchise) enforced and tested',
      'Auto-pick: the best legal XI by points per credit, without painting itself into a corner',
    ],
    stats: [
      { value: '122', label: 'tests passing' },
      { value: '4/4', label: 'rule breaks caught' },
      { value: '2,734', label: 'pts, auto-pick XI' },
    ],
    stack: ['Python', 'FastAPI', 'pytest', 'pandas'],
    code: 'https://github.com/aliabbas024/The_Dugout',
    live: '',
  },
  // FILL IN: copy the block above for each other project you have done.
]

export const TIMELINE = [
  {
    when: 'Oct 2026 – now',
    title: 'Advanced Python', // FILL IN: the programme's full name
    place: '', // FILL IN: the institute
    text: 'Testing with pytest, web APIs with FastAPI, data with pandas, and using AI tools to write code I can explain line by line.',
  },
  {
    when: 'FILL IN: years',
    title: 'FILL IN: your degree',
    place: 'FILL IN: university or college',
    text: '',
  },
  // FILL IN: add work experience or other education, newest first.
]
