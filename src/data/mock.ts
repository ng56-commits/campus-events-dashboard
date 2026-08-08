export type EventCategory = 'Technology' | 'Cultural' | 'Literary' | 'Science' | 'Sports' | 'Music' | 'Dance';

export interface Club {
  id: string;
  name: string;
  category: EventCategory;
  shortDescription: string;
  longDescription?: string;
  memberCount: number;
  foundedYear: number;
  logoUrl?: string; // We'll use fallbacks or placeholders for now
}

export interface CampusEvent {
  id: string;
  title: string;
  clubId: string;
  category: EventCategory;
  date: string; // ISO format or simple string
  time: string;
  venue: string;
  registrationDeadline: string; // ISO format or simple string
  status: 'Open' | 'Closed' | 'Ongoing' | 'Completed';
  teamSize: string; // e.g. "Individual", "2-4", "1-3"
  description: string;
  prizes?: string;
  registeredCount: number;
  featured?: boolean;
}

export interface Registration {
  id: string;
  eventId: string;
  userId: string;
  registrationDate: string;
  status: 'Confirmed' | 'Pending' | 'Waitlisted';
  teamName?: string;
}

export const CLUBS: Club[] = [
  {
    id: 'c-astronomy',
    name: 'Astronomy Club',
    category: 'Science',
    shortDescription: 'Exploring the universe beyond the classroom.',
    memberCount: 128,
    foundedYear: 2012,
  },
  {
    id: 'c-coding',
    name: 'Coding Club',
    category: 'Technology',
    shortDescription: 'Building the future, one line of code at a time.',
    memberCount: 345,
    foundedYear: 2015,
  },
  {
    id: 'c-literature',
    name: 'Literature Club',
    category: 'Literary',
    shortDescription: 'A haven for bibliophiles and wordsmiths.',
    memberCount: 95,
    foundedYear: 2010,
  },
  {
    id: 'c-dance',
    name: 'Dance Society',
    category: 'Cultural',
    shortDescription: 'Expressing life through rhythm and movement.',
    memberCount: 210,
    foundedYear: 2011,
  },
  {
    id: 'c-music',
    name: 'Symphony Music Club',
    category: 'Music',
    shortDescription: 'Harmonizing campus life.',
    memberCount: 180,
    foundedYear: 2008,
  }
];

export const EVENTS: CampusEvent[] = [
  {
    id: 'e-technova-2026',
    title: 'TECHNOVA 2026',
    clubId: 'c-coding',
    category: 'Technology',
    date: '2026-04-18',
    time: '10:00 AM',
    venue: 'Innovation Lab',
    registrationDeadline: '2026-04-15T23:59:00Z',
    status: 'Open',
    teamSize: '2-4',
    description: 'The premier national-level hackathon pushing the boundaries of software and hardware development.',
    prizes: '₹50,000 in prizes',
    registeredCount: 42,
    featured: true
  },
  {
    id: 'e-astronight-2026',
    title: 'AstroNight 2026',
    clubId: 'c-astronomy',
    category: 'Science',
    date: '2026-04-20',
    time: '6:30 PM',
    venue: 'Open Air Theatre',
    registrationDeadline: '2026-04-18T23:59:00Z',
    status: 'Open',
    teamSize: 'Individual',
    description: 'Join us for an evening of stargazing and celestial discussions with prominent astrophysicists.',
    registeredCount: 85,
    featured: false
  },
  {
    id: 'e-versefest-2026',
    title: 'VerseFest Open Mic',
    clubId: 'c-literature',
    category: 'Literary',
    date: '2026-04-12',
    time: '5:00 PM',
    venue: 'Student Lounge Cafe',
    registrationDeadline: '2026-04-11T23:59:00Z',
    status: 'Closed',
    teamSize: 'Individual',
    description: 'Share your poetry, short stories, and spoken word performances.',
    registeredCount: 30,
    featured: false
  },
  {
    id: 'e-hacksprint-2025',
    title: 'HackSprint 2025',
    clubId: 'c-coding',
    category: 'Technology',
    date: '2025-10-15',
    time: '9:00 AM',
    venue: 'Main Auditorium',
    registrationDeadline: '2025-10-10T23:59:00Z',
    status: 'Completed',
    teamSize: '3-4',
    description: 'A 24-hour sprint to build innovative solutions for campus problems.',
    registeredCount: 150,
    featured: false
  }
];

export const REGISTRATIONS: Registration[] = [
  {
    id: 'r-1',
    eventId: 'e-technova-2026',
    userId: 'u-current',
    registrationDate: '2026-04-01T10:00:00Z',
    status: 'Confirmed',
    teamName: 'Binary Minds'
  },
  {
    id: 'r-2',
    eventId: 'e-astronight-2026',
    userId: 'u-current',
    registrationDate: '2026-04-05T14:30:00Z',
    status: 'Confirmed',
  }
];

export interface PastEventDetail {
  id: string;
  eventId: string;
  endDate: string;
  highlights: string[];
  winners: {
    name: string;
    type: 'Individual' | 'Team';
    placement: string;
  }[];
}

export const PAST_EVENTS_DETAILS: PastEventDetail[] = [
  {
    id: 'pe-1',
    eventId: 'e-hacksprint-2025',
    endDate: '2025-10-16T18:00:00Z',
    highlights: [
      'Over 150 participants across 30+ teams.',
      'Guest lecture by industry leaders from TechCorp.',
      'Record-breaking number of working prototypes submitted.'
    ],
    winners: [
      { name: 'Team Binary', type: 'Team', placement: '1st Place - Grand Prize' },
      { name: 'Runtime Terrors', type: 'Team', placement: '2nd Place - Runner Up' }
    ]
  },
  {
    id: 'pe-2',
    eventId: 'e-versefest-2025', // Assuming this was an event from last year
    endDate: '2025-04-12T21:00:00Z',
    highlights: [
      'Mesmerizing poetry slam with 30 participants.',
      'Special performance by the Drama Club.',
      'Published a compilation booklet of the best entries.'
    ],
    winners: [
      { name: 'Ananya Rao', type: 'Individual', placement: 'Winner - Poetry Slam' },
      { name: 'Rahul Sharma', type: 'Individual', placement: 'Runner Up - Spoken Word' }
    ]
  }
];

// Helper to get club by ID
export const getClub = (id: string) => CLUBS.find(c => c.id === id);

// Helper to get events for a club
export const getEventsForClub = (clubId: string) => EVENTS.filter(e => e.clubId === clubId);
