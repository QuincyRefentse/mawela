/* =========================================================
   The Mawela Digital Tapestry — Data Layer
   Single source of truth. Update here to update the site.
   ========================================================= */

window.MAWELA_DATA = {
  family: {
    name: 'Mawela',
    tagline: 'Rooted in Strength, Growing Together.',
    crest: '/assets/crest.svg',
  },

  members: [
    {
      id: 'M01',
      fullName: 'Elias Mawela',
      generation: 2,
      parentIds: ['M00'],
      branch: 'Northern',
      whoAreYou: 'The family patriarch, keeper of the old stories.',
      photo: '/src/members/elias-mawela.webp',
      bio: 'Born in the highlands, Elias has spent his life gathering the family’s oral history and preserving the Mawela legacy for future generations.',
      occupation: 'Historian & Elder',
      location: 'Northern Highlands',
    },
    {
      id: 'M02',
      fullName: 'Elara Vance',
      generation: 3,
      parentIds: ['M10', 'M11'],
      branch: 'Silverwood',
      whoAreYou: '3rd Generation, living in Seattle, WA.',
      photo: '/src/members/elara-vance.webp',
      bio: 'Passionate about family history and digital archiving. UX Designer by trade. Fun fact: Climbed Kilimanjaro in 2022.',
      occupation: 'UX Designer',
      location: 'Seattle, WA',
    },
    {
      id: 'M10',
      fullName: 'Arthur Vance',
      generation: 2,
      parentIds: ['M01'],
      branch: 'Silverwood',
      whoAreYou: 'Eldest son of Elias; steward of the Silverwood branch.',
      photo: '/src/members/arthur-vance.webp',
      bio: 'Retired teacher, lifelong learner, and the family’s unofficial photographer.',
      occupation: 'Educator (Retired)',
      location: 'Silverwood',
    },
    {
      id: 'M11',
      fullName: 'Clara Vance',
      generation: 2,
      parentIds: ['M01'],
      branch: 'Silverwood',
      whoAreYou: 'Matriarch of the Silverwood household.',
      photo: '/src/members/clara-vance.webp',
      bio: 'Keeper of recipes, songs, and the warmth that binds the family together.',
      occupation: 'Community Leader',
      location: 'Silverwood',
    },
  ],

  // Featured profile shown in the Member Directory card
  featuredMemberId: 'M02',

  // Lineage graph nodes (for the Lineage Locator)
  lineage: {
    nodeA: 'Elara Vance',
    nodeB: 'Arthur Vance',
    commonAncestor: 'Elias Mawela',
    message: 'You and Arthur Vance are linked through Elias Mawela.',
    nodes: [
      { id: 'A', label: 'Node A (User A)', x: 150, y: 230, r: 22, filled: true },
      { id: 'B', label: 'Node B (User B)', x: 450, y: 230, r: 22, filled: true },
      { id: 'I1', label: '', x: 220, y: 160, r: 16, filled: false },
      { id: 'I2', label: '', x: 380, y: 160, r: 16, filled: false },
      { id: 'C', label: 'Common Ancestor', x: 300, y: 110, r: 26, filled: true, isAncestor: true },
    ],
    path: 'M150 230 L220 160 L300 110 L380 160 L450 230',
    rings: [120, 170, 220],
  },

  // Events for the Reunion Hub
  events: [
    {
      id: 'E1',
      date: '2024-08-15',
      day: '15',
      month: 'AUG',
      title: 'Upcoming Gathering',
      description: 'Grand Lake Lodge, CO · 10:00 AM – 6:00 PM',
      badge: 'RSVP',
      upcoming: true,
      image: '/src/events/reunion-2019.webp',
    },
    {
      id: 'E2',
      date: '2023-07-23',
      day: '23',
      month: 'JUL',
      title: '50th Anniversary – John & Mary',
      description: 'Golden Jubilee celebration at the homestead.',
      image: '/src/events/reunion-2023.webp',
      badge: 'Milestone',
    },
    {
      id: 'E3',
      date: '2021-05-12',
      day: '12',
      month: 'MAY',
      title: 'Memorial – Grandpa Robert',
      description: 'Remembering his life and legacy.',
      image: '/src/events/reunion-2021.webp',
      badge: 'Memorial',
    },
    {
      id: 'E4',
      date: '2019-09-07',
      day: '07',
      month: 'SEP',
      title: 'Family Reunion – The Great Smokies',
      description: 'Over 100 attendees, hiking, and storytelling.',
      image: '/src/events/reunion-2019.webp',
      badge: 'Reunion',
    },
  ],
};