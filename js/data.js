window.MAWELA_DATA = {
  family: {
    name: 'Mawela',
    tagline: 'Rooted in Strength, Growing Together.',
  },

  members: [
    // --- GENERATION 1: The Roots ---
    {
      id: 'M00',
      fullName: 'Shadrack Mawela',
      generation: 1,
      status: 'Great-Great-Grandfather',
      branch: 'Root',
      photo: '',
      bio: 'Patriarch of the Mawela roots.',
      location: 'Hammanskraal',
    },
    {
      id: 'M01',
      fullName: 'Francinah Mawela',
      generation: 1,
      status: 'Great-Great-Grandmother',
      branch: 'Root',
      photo: '',
      bio: 'Matriarch of the Mawela roots.',
      location: 'Hammanskraal',
    },

    // --- GENERATION 2 ---
    {
      id: 'M02',
      fullName: 'Zachariah Mawela',
      generation: 2,
      status: 'Grandfather',
      branch: 'Mawela',
      photo: '',
      bio: 'Son of Shadrack and Francinah. Father of Ennie and Mmapula.',
      location: 'Hammanskraal',
    },
    {
      id: 'M03',
      fullName: 'Mariah Mawela',
      generation: 2,
      status: 'Grandmother',
      branch: 'Mawela',
      photo: '',
      bio: 'Wife to Zachariah. Mother of Ennie and Mmapula.',
      location: 'Hammanskraal',
    },
    {
      id: 'M04',
      fullName: 'Balesang Mawela',
      generation: 2,
      status: 'Grandmother',
      branch: 'Mawela',
      photo: '',
      bio: 'Daughter of Francinah Mawela. Mother to Carone Makonupi Morake.',
      location: 'Hammanskraal',
    },
    {
      id: 'M05',
      fullName: 'Johanna Magoshi (Mawela)',
      generation: 2,
      status: 'Grandmother',
      branch: 'Mawela',
      photo: '',
      bio: 'Daughter of Francina Mawela. Mother to Mmapula Mawela (Ratsoma).',
      location: 'Soweto',
    },

    // --- GENERATION 3 ---
    {
      id: 'M10',
      fullName: 'Ennie Mmabone Mawela',
      nickname: 'Mmabz',
      generation: 3,
      status: 'Aunt',
      branch: 'Mawela',
      photo: 'https://drive.google.com/thumbnail?id=1oKaSSFoYnE-AUnyVmwdlGgJ1j6DW-sZD&sz=w400',
      bio: '4th daughter of Zachariah and Mariah Mawela.',
      location: 'Pretoria',
    },
    {
      id: 'M11',
      fullName: 'Mmapula Mawela (Ratsoma)',
      generation: 3,
      status: 'Mother / Aunt',
      branch: 'Mawela',
      photo: '',
      bio: 'Daughter of Johanna Magoshi (Mawela) and granddaughter of Francina Mawela. Mother to Shadrack and Tshegofatso.',
      location: 'Pretoria',
    },
    {
      id: 'M12',
      fullName: 'Nkele Mawela',
      generation: 3,
      status: 'Aunt',
      branch: 'Mawela',
      photo: '',
      bio: 'Grandmother to Kamogelo.',
      location: 'Soweto',
    },
    {
      id: 'M13',
      fullName: 'Carone Makonupi Morake',
      generation: 3,
      status: 'Mother',
      branch: 'Mawela',
      photo: '',
      bio: 'Daughter of Balesang Mawela. Mother to Refents Moeng.',
      location: 'Johannesburg',
    },

    // --- GENERATION 4 ---
    {
      id: 'M20',
      fullName: 'Molebogeng Shadrack Ratsoma',
      nickname: 'Shati',
      generation: 4,
      status: 'Cousin',
      branch: 'Ratsoma',
      photo: 'https://drive.google.com/thumbnail?id=1luiupxBpLGdPhSxuD30aEyvON7wUdwq7&sz=w400',
      bio: 'Second born of Mmapula Mawela. Stand-up comedian and MC. Son of Mmapula Ratsoma, second born after Kenneth Ratsoma.',
      location: 'Pretoria',
    },
    {
      id: 'M21',
      fullName: 'Tshegofatso Ratsoma',
      nickname: 'Tshego',
      generation: 4,
      status: 'Cousin',
      branch: 'Ratsoma',
      photo: '',
      bio: 'Energetic, loves life and family. Travels a lot. Child of Mmapula.',
      location: 'Pretoria',
    },
    {
      id: 'M22',
      fullName: 'Kamogelo Mawela',
      generation: 4,
      status: 'Cousin',
      branch: 'Mawela',
      photo: 'https://drive.google.com/thumbnail?id=1fq_Z6BMGXAjSPCI8qCmZ2dxA0B2bHpZb&sz=w400',
      bio: '21-year-old BCom student. Lash tech, tennis player, and public speaker. Grandchild of Nkele Mawela.',
      location: 'Soweto',
    },
    {
      id: 'M23',
      fullName: 'Refents Moeng',
      generation: 4,
      status: 'Cousin',
      branch: 'Mawela',
      photo: '',
      bio: 'Son of Carone Makonupi Morake. Grandson of Balesang Mawela.',
      location: 'Johannesburg',
    }
  ],

  // Explicit connection mapping (Parent -> Child)
  connections: [
    // Gen 1 -> Gen 2
    { from: 'M00', to: 'M02' }, // Shadrack -> Zachariah
    { from: 'M01', to: 'M02' }, // Francinah -> Zachariah
    { from: 'M01', to: 'M04' }, // Francinah -> Balesang
    { from: 'M01', to: 'M05' }, // Francinah -> Johanna
    
    // Gen 2 -> Gen 3
    { from: 'M02', to: 'M10' }, // Zachariah -> Ennie
    { from: 'M05', to: 'M11' }, // Johanna -> Mmapula
    { from: 'M04', to: 'M13' }, // Balesang -> Carone
    { from: 'M12', to: 'M22' }, // Nkele -> Kamogelo (Connecting Kamogelo)
    
    // Gen 3 -> Gen 4
    { from: 'M11', to: 'M20' }, // Mmapula -> Shati
    { from: 'M11', to: 'M21' }, // Mmapula -> Tshego
    { from: 'M13', to: 'M23' }  // Carone -> Refents
  ],

  // Events data
  events: [
    {
      id: 'E1',
      date: '2026-08-15',
      day: '15',
      month: 'AUG',
      title: 'Upcoming Family Reunion',
      description: 'Grand Lake Lodge, CO · 10:00 AM – 6:00 PM',
      badge: 'RSVP',
      upcoming: true,
    },
    {
      id: 'E2',
      date: '2025-07-23',
      day: '23',
      month: 'JUL',
      title: 'Heritage Day Celebration',
      description: 'Celebrating our roots and sharing family stories.',
      badge: 'Milestone',
    }
  ],
};