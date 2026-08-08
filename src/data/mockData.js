// Mock data — placeholder until Saita's schema is ready.
// Shape is a rough guess at the real DB tables: clubs, events, registrations.

export const clubs = [
  {
    id: 'astro-club',
    name: 'Astronomy Club',
    category: 'astronomy',
    tagline: 'Stargazers & sky-mappers',
    description:
      'We run night-sky observation sessions, build telescopes, and host talks on everything from exoplanets to rocketry.',
    members: 42,
  },
  {
    id: 'lit-club',
    name: 'Literature Club',
    category: 'literature',
    tagline: 'Words, workshops, and open mics',
    description:
      'A space for readers and writers — open mic nights, book discussions, and creative writing workshops.',
    members: 65,
  },
  {
    id: 'code-club',
    name: 'Competitive Coding Club',
    category: 'coding',
    tagline: 'Contests, DSA, and late-night debugging',
    description:
      'Weekly problem-solving sessions, contest practice, and prep for Codeforces/ICPC-style events.',
    members: 88,
  },
  {
    id: 'dance-club',
    name: 'Dance Club',
    category: 'cultural',
    tagline: 'Every rhythm, every style',
    description:
      'From classical to freestyle — practice sessions, fest performances, and inter-college competitions.',
    members: 51,
  },
  {
    id: 'music-club',
    name: 'Music Club',
    category: 'music',
    tagline: 'Bands, jams, and open sessions',
    description: 'Jam sessions, band practice, and live performances across campus events.',
    members: 39,
  },
]

export const events = [
  {
    id: 'evt-1',
    clubId: 'code-club',
    title: 'Codeforces Speedrun',
    category: 'coding',
    status: 'upcoming',
    date: '2026-08-20',
    deadline: '2026-08-18',
    venue: 'CS Seminar Hall',
    teamSize: '1',
    prize: '₹5,000',
    registrations: 74,
    description:
      'A 3-hour rated-style contest, 6 problems ranging from easy to hard. Solo participation only.',
  },
  {
    id: 'evt-2',
    clubId: 'lit-club',
    title: 'Open Mic: Verses at Dusk',
    category: 'literature',
    status: 'upcoming',
    date: '2026-08-22',
    deadline: '2026-08-21',
    venue: 'Amphitheatre',
    teamSize: '1',
    prize: 'Featured in the club anthology',
    registrations: 31,
    description:
      'Poetry, spoken word, short fiction readings — 5 minutes per slot, open to all years.',
  },
  {
    id: 'evt-3',
    clubId: 'astro-club',
    title: 'Perseid Watch Night',
    category: 'astronomy',
    status: 'upcoming',
    date: '2026-08-25',
    deadline: '2026-08-24',
    venue: 'Rooftop Observation Deck',
    teamSize: 'Open (no registration cap)',
    prize: null,
    registrations: 58,
    description:
      'Telescope-assisted meteor shower viewing. Bring a mat, we bring the sky charts.',
  },
  {
    id: 'evt-4',
    clubId: 'dance-club',
    title: 'Campus Dance-Off',
    category: 'cultural',
    status: 'upcoming',
    date: '2026-09-02',
    deadline: '2026-08-28',
    venue: 'Main Auditorium',
    teamSize: '4-8 members',
    prize: '₹15,000 + trophy',
    registrations: 12,
    description: 'Team battle format, 2 rounds — freestyle prelims, choreographed finals.',
  },
  {
    id: 'evt-5',
    clubId: 'code-club',
    title: 'Treasure Hunt: Byte Chase',
    category: 'coding',
    status: 'past',
    date: '2026-07-14',
    deadline: '2026-07-13',
    venue: 'Campus-wide',
    teamSize: '2-3 members',
    prize: '₹8,000',
    registrations: 96,
    description:
      'Cryptic clues, campus-wide checkpoints, and a coding puzzle at every stop.',
    winners: [
      { position: '1st', name: 'Team Segfault' },
      { position: '2nd', name: 'Team Nullptr' },
      { position: '3rd', name: 'Team Recursion' },
    ],
  },
  {
    id: 'evt-6',
    clubId: 'music-club',
    title: 'Battle of the Bands',
    category: 'music',
    status: 'past',
    date: '2026-06-30',
    deadline: '2026-06-28',
    venue: 'Main Auditorium',
    teamSize: '3-6 members',
    prize: '₹10,000',
    registrations: 22,
    description: 'Original or cover sets, 15 minutes per band, judged by a 3-panel jury.',
    winners: [
      { position: '1st', name: 'The Midnight Circuit' },
      { position: '2nd', name: 'Analog Static' },
    ],
  },
  {
    id: 'evt-7',
    clubId: 'lit-club',
    title: 'Flash Fiction Marathon',
    category: 'literature',
    status: 'past',
    date: '2026-06-10',
    deadline: '2026-06-09',
    venue: 'Library Reading Room',
    teamSize: '1',
    prize: 'Book vouchers',
    registrations: 40,
    description: 'Write a complete story in 500 words or less, on a prompt revealed on the day.',
    winners: [
      { position: '1st', name: 'Ananya R.' },
      { position: '2nd', name: 'Farhan K.' },
      { position: '3rd', name: 'Meera S.' },
    ],
  },
]

export const categories = [
  { id: 'astronomy', label: 'Astronomy' },
  { id: 'literature', label: 'Literature' },
  { id: 'coding', label: 'Coding' },
  { id: 'cultural', label: 'Cultural' },
  { id: 'music', label: 'Music' },
  { id: 'sports', label: 'Sports' },
]

export const getClubById = (id) => clubs.find((c) => c.id === id)
export const getEventById = (id) => events.find((e) => e.id === id)
export const getEventsByClub = (clubId) => events.filter((e) => e.clubId === clubId)
