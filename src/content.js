// Everything on the site comes from this file. Search for "FILL IN" for the
// details still missing. Leave a field as '' to hide it.

export const PROFILE = {
  name: 'Ali Abbas',
  role: 'Python developer · data & automation',
  location: 'Lahore, Pakistan',
  headline: 'I turn messy public data into lists a sales team can trust.',
  intro:
    'I build Python pipelines that pull government open data, join and clean it, and hand people spreadsheets with a source behind every value. I also build the plumbing around them: email validation, an MCP server that runs 33 mailboxes from Claude, and FastAPI services tested with pytest.',
  available: true, // false hides the "Open to work" label
  email: 'aliabbas181716@gmail.com',
  github: 'https://github.com/aliabbas024',
  linkedin: 'https://www.linkedin.com/in/ali-abbas-242854362/',
  resume: '', // optional: put your own resume.pdf in the public folder and write '/resume.pdf'
}

export const ABOUT = [
  'I like problems that have rules. A lead is only useful if the phone number belongs to the right person, so my tools never guess: every email, phone and LinkedIn link they write carries the source it came from, and anything unproven stays blank.',
  'Since 2024 I have worked at Construct BPO, a software house in Lahore, mostly for a construction outreach team: NYC building filings, government contractor registries, property-management records and email campaigns, turned into call lists, campaign data and reports. Alongside it I am finishing an Advanced Python programme, where I built The Dugout.',
]

export const SKILLS = [
  { group: 'Language', items: ['Python'] },
  { group: 'Data', items: ['SQLite', 'pandas', 'openpyxl / Excel', 'Socrata open-data APIs', 'entity resolution'] },
  { group: 'Back end', items: ['FastAPI', 'Pydantic', 'REST APIs', 'MCP servers', 'OAuth 2.0'] },
  { group: 'Automation', items: ['web scraping', 'email validation (DNS / MX)', 'Gmail API', 'Task Scheduler', 'concurrency'] },
  { group: 'Testing', items: ['pytest', 'fixtures', 'TestClient', 'count checks before save'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'Claude', 'VS Code'] },
]

// featured: true shows a big card with numbers. The rest go in the grid below it.
export const PROJECTS = [
  {
    featured: true,
    name: 'The Dugout',
    kind: 'Fantasy cricket league · course project',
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
      { value: '3,063', label: 'pts, auto-pick XI' },
    ],
    stack: ['Python', 'FastAPI', 'pytest', 'pandas'],
    code: 'https://github.com/aliabbas024/The_Dugout',
    live: '',
  },
  {
    featured: true,
    name: 'Gmail Hub',
    code: 'https://github.com/aliabbas024/gmail-hub',
    private: true, // set to false if you make the repo public
    kind: 'MCP server + background worker',
    summary:
      'Runs 33 Google Workspace mailboxes from Claude Desktop: send mail, run multi-step sequences, read inboxes and report across every mailbox, without Super Admin access.',
    points: [
      'One outbox queue for every email, enforcing daily and hourly caps, send gaps and a suppression list',
      'A Windows worker sends due steps every 20 s and syncs every inbox every 5 min, so replies, bounces and unsubscribes stop sequences',
      'OAuth token per mailbox, kept in Windows Credential Manager; the server opens no network port',
    ],
    stats: [
      { value: '33', label: 'mailboxes' },
      { value: '34', label: 'tools for Claude' },
      { value: '20 s', label: 'send loop' },
    ],
    stack: ['Python', 'MCP', 'Gmail API', 'OAuth 2.0', 'SQLite'],
    live: '',
  },
  {
    featured: true,
    name: 'NYC building lead pipeline',
    code: 'https://github.com/aliabbas024/nyc-dob-lead-pipeline',
    private: true, // set to false if you make the repo public
    kind: 'NYC Department of Buildings open data',
    summary:
      'Turns NYC building filings into call lists: new permits, unsafe facades (Local Law 11) and large government jobs, joined to owners, applicants and published contacts.',
    points: [
      'Monthly batches excluding every building already dialled, so no lead is called twice',
      'Facade enrichment joins six city datasets into 101 columns per building',
      'Sorts each batch into customer-fit tiers and refuses to save if any count fails to add up',
    ],
    stats: [
      { value: '1.2k+', label: 'leads per 10-day batch' },
      { value: '6', label: 'city datasets joined' },
      { value: '17,264', label: 'buildings enriched' },
    ],
    stack: ['Python', 'Socrata API', 'SQLite', 'openpyxl'],
    live: '',
  },
  {
    featured: true,
    name: 'Team workflow',
    code: 'https://github.com/aliabbas024/team-workflow',
    private: true, // set to false if you make the repo public
    kind: 'Task and attendance web app',
    summary:
      'Runs a ten-person team’s working day: tasks that repeat on their own, clock in and out, timed breaks, holidays and reports, on desktop and phone.',
    points: [
      'Admins, a supervisor and members each get their own view, with every permission checked on the server',
      'Daily tasks are created from saved ones without a cron job, never twice, and history is kept',
      'Evening shifts that pass midnight stay on the day they started',
    ],
    stats: [
      { value: '10', label: 'people on the team' },
      { value: '3', label: 'roles' },
      { value: '28', label: 'tests passing' },
    ],
    stack: ['TypeScript', 'Next.js', 'PostgreSQL', 'Vercel'],
    live: '',
  },
  {
    name: 'Construct BPO website',
    code: 'https://github.com/aliabbas024/construct-bpo-website',
    private: true, // set to false if you make the repo public
    live: 'https://construct-bpo-website.vercel.app',
    kind: 'Company website',
    summary:
      'Rebuilt my company’s website: four responsive pages presenting its lead generation, calling, email outreach and web services to construction firms, deployed on Vercel.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
  },
  {
    name: 'NY/NJ government contractor database',
    code: 'https://github.com/aliabbas024/ny-nj-gc-database',
    private: true, // set to false if you make the repo public
    kind: 'Data pipeline',
    summary:
      'Builds one database of contractors doing government work from 13 free public sources, merging the same firm across sources into a single record.',
    stats: [
      { value: '53,074', label: 'firms' },
      { value: '40,704', label: 'with phone' },
    ],
    stack: ['SQLite', 'entity resolution', 'Socrata'],
  },
  {
    name: 'NYC property-management directory',
    code: 'https://github.com/aliabbas024/nyc-property-management',
    private: true, // set to false if you make the repo public
    kind: 'Data pipeline',
    summary:
      'Uses the city’s yearly building registrations to find who manages each building, and counts each firm’s portfolio to show the real market.',
    stats: [
      { value: '101,433', label: 'firms' },
      { value: '1,303', label: 'manage 10+ buildings' },
    ],
    stack: ['SQLite', 'HPD open data'],
  },
  {
    name: 'Contact Finder',
    code: 'https://github.com/aliabbas024/contact-finder',
    private: true, // set to false if you make the repo public
    kind: 'Lead enrichment tool',
    summary:
      'Give it a company and a person; it finds their email, company inbox, LinkedIn pages and phone, with a source column beside every value. It never builds an address from a name pattern.',
    stack: ['Python', 'SQLite (read-only)', 'web search'],
  },
  {
    name: 'Email validation toolkit',
    code: 'https://github.com/aliabbas024/email-validation-toolkit',
    private: true, // set to false if you make the repo public
    kind: 'Data quality',
    summary:
      'Checks which addresses on a lead list can receive mail and which reach a person instead of a front desk: DNS and MX checks, role and free-provider flags, typo suggestions. Used on US, UK and construction-platform lists.',
    stack: ['Python', 'dnspython', 'openpyxl'],
  },
  {
    name: 'Email campaign analytics',
    code: 'https://github.com/aliabbas024/smartlead-analytics',
    private: true, // set to false if you make the repo public
    kind: 'Reporting',
    summary:
      'Read-only client for an email-outreach platform’s API: daily, weekly and six-month reports on campaigns, mailboxes and replies, exported to Excel and PDF.',
    stats: [{ value: '180k+', label: 'sends analysed (6 mo)' }],
    stack: ['Python', 'REST API', 'openpyxl'],
  },
  {
    name: 'Email → company name',
    code: 'https://github.com/aliabbas024/email-to-company',
    private: true, // set to false if you make the repo public
    kind: 'Lead enrichment tool',
    summary:
      'Fills a sheet’s company column from each email’s domain, accepting a website’s name only when it matches the domain.',
    stats: [{ value: '63%', label: 'filled, nothing guessed' }],
    stack: ['Python', 'concurrency', 'caching'],
  },
  {
    name: 'Small-business trade leads',
    code: 'https://github.com/aliabbas024/sba-trade-leads',
    private: true, // set to false if you make the repo public
    kind: 'Scraper',
    summary:
      'Pulls contractor businesses by trade (NAICS code) and state from the U.S. small-business directory and exports clean per-trade lead sheets.',
    stack: ['Python', 'requests', 'openpyxl'],
  },
]

export const TIMELINE = [
  {
    when: '2024 – now',
    title: 'Python developer, data & automation',
    place: 'Construct BPO (software house), Lahore',
    text: 'Lead pipelines from NYC and NY/NJ open data, email validation, campaign reporting, and an MCP server that runs the team’s mailboxes from Claude.',
  },
  {
    when: 'Oct 2026 – now',
    title: 'Advanced Python', // FILL IN: the programme's full name
    place: '', // FILL IN: the institute
    text: 'Testing with pytest, web APIs with FastAPI, data with pandas, and using AI tools to write code I can explain line by line.',
  },
  {
    when: 'College',
    title: 'Punjab College',
    place: 'Lahore',
    text: '',
  },
]
