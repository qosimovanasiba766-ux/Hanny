export interface Member {
  id: string;
  name: string;
  position: string;
  bio: string;
  image: string;
}

export interface Group {
  id: string;
  name: string;
  style: string;
  description: string;
  members: Member[];
  image: string;
}

export interface Announcement {
  id: string;
  title: string;
  date: string;
  category: 'AUDITION' | 'DEBUT' | 'COLLAB' | 'GENERAL';
  content: string;
}

export interface Video {
  id: string;
  title: string;
  group: string;
  type: 'DANCE' | 'VOCAL' | 'COVER';
  thumbnail: string;
  url: string;
}

export interface Comment {
  id: string;
  author: string;
  text: string;
  timestamp: string;
  isMember?: boolean;
  group?: string;
}

export const GROUPS: Group[] = [
  {
    id: 'lucky5',
    name: 'Lucky5',
    style: 'Inspired by ILLIT',
    description: 'A group embodying the whimsical and dreamy side of teenagers. Lucky5 captures the spark of everyday magic.',
    image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&q=80&w=800',
    members: [
      { id: 'l5-1', name: 'Sora', position: 'Vocal / Visual', bio: 'The "mood maker" of the group with a crystal clear voice.', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400' },
      { id: 'l5-2', name: 'Minji', position: 'Dance', bio: 'Known for her sharp moves and infectious energy.', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400' },
      { id: 'l5-3', name: 'Yuna', position: 'All-rounder', bio: 'A multi-talented ace who shines in every role.', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=400' }
    ]
  },
  {
    id: 'dxmon',
    name: 'DXMON',
    style: 'Inspired by BABYMONSTER',
    description: 'The powerful "monsters" of the new generation. Bold, charismatic, and unapologetically hip-hop.',
    image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=800',
    members: [
      { id: 'dx-1', name: 'Ria', position: 'Rap / Dance', bio: 'Fierce flow and unmatched stage presence.', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400' },
      { id: 'dx-2', name: 'Hana', position: 'Main Vocal', bio: 'A powerhouse vocalist with an incredible range.', image: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&q=80&w=400' }
    ]
  },
  {
    id: 'newmode',
    name: 'Newmode',
    style: 'Inspired by NewJeans',
    description: 'Setting a new mode of expression. Nostalgic yet futuristic, Newmode is the sound of Gen Z.',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=800',
    members: [
      { id: 'nm-1', name: 'Emi', position: 'Vocal / Center', bio: 'The natural charm of the group with a soulful tone.', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400' },
      { id: 'nm-2', name: 'Chloe', position: 'Rap', bio: 'Cool, calm, and collected with a rhythmic rap style.', image: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&q=80&w=400' }
    ]
  },
  {
    id: 'luv2u',
    name: 'Luv2u',
    style: 'Inspired by Hearts2Hearts',
    description: 'Upcoming debut group. Bringing love and music directly to you. The queens of melodic pop.',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=800',
    members: [
      { id: 'lv-1', name: 'Bella', position: 'Main Vocal', bio: 'Ready to charm the world with her melodic grace.', image: 'https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&q=80&w=400' }
    ]
  }
];

export const VIDEOS: Video[] = [
  { id: 'v1', title: 'Lucky5 - "Magic Hour" Dance Performance', group: 'Lucky5', type: 'DANCE', thumbnail: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=600', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
  { id: 'v2', title: 'DXMON - "Monster Energy" Vocal Cover', group: 'DXMON', type: 'VOCAL', thumbnail: 'https://images.unsplash.com/photo-1514525253361-b9967e5f9aee?auto=format&fit=crop&q=80&w=600', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
  { id: 'v3', title: 'Newmode - "Retro Love" Official Performance', group: 'Newmode', type: 'COVER', thumbnail: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=600', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' }
];

export const ANNOUNCEMENTS: Announcement[] = [
  { id: 'a1', title: 'Global Online Audition 2024 Open!', date: '2024-04-15', category: 'AUDITION', content: 'We are looking for the next generation of stars. Apply now!' },
  { id: 'a2', title: 'Luv2u Debut Concept Teaser Release', date: '2024-05-01', category: 'DEBUT', content: 'Check out the first look at Luv2u members.' },
  { id: 'a3', title: 'OMG Label x Urban Streetwear Collab', date: '2024-05-10', category: 'COLLAB', content: 'Limited edition merch coming soon.' }
];

export const MOCK_COMMENTS: Comment[] = [
  { id: 'c1', author: 'KpopLuvr', text: 'Lucky5 is literally so talented! Can\'t wait for their next comeback.', timestamp: '2h ago' },
  { id: 'c2', author: 'Sora (Lucky5)', text: 'Thank you so much! We are working hard for you! ❤️', timestamp: '1h ago', isMember: true, group: 'Lucky5' },
  { id: 'c3', author: 'HipHopFan', text: 'DXMON\'s bridge in the latest cover was insane.', timestamp: '30m ago' }
];
