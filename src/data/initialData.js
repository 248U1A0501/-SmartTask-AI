export const MIDNIGHT_BLOOM = {
  midnightPlum: '#21152E',
  electricLime: '#C5F36B',
  softPeach: '#FFBFA3',
  lavenderMist: '#E9E2F0',
  mintTeal: '#66D9C1',
  goldenAmber: '#F4C95D',
  background: '#F8F6FA',
  white: '#FFFFFF',
};

export const CATEGORIES = [
  'Projects',
  'Coding & Practice',
  'Study & Notes',
  'Career',
  'Personal',
];

export const PRIORITIES = ['High', 'Medium', 'Low'];

export const CATEGORY_STYLES = {
  Projects: {
    bg: '#E9E2F0',
    text: '#21152E',
    dot: '#21152E',
    border: '#D3C5E2',
  },
  'Coding & Practice': {
    bg: '#E8F9F5',
    text: '#135D4F',
    dot: '#66D9C1',
    border: '#66D9C1',
  },
  'Study & Notes': {
    bg: '#FFF6DC',
    text: '#6E500A',
    dot: '#F4C95D',
    border: '#F4C95D',
  },
  Career: {
    bg: '#FFEBE2',
    text: '#7A3316',
    dot: '#FFBFA3',
    border: '#FFBFA3',
  },
  Personal: {
    bg: '#F2FBD9',
    text: '#2F4D07',
    dot: '#C5F36B',
    border: '#B5E853',
  },
};

export const PRIORITY_STYLES = {
  High: {
    bg: '#FFBFA3',
    softBg: '#FFF0E9',
    text: '#5E220B',
    border: '#F5A583',
    dot: '#E66C3E',
  },
  Medium: {
    bg: '#F4C95D',
    softBg: '#FEF7E2',
    text: '#5C4305',
    border: '#E5B742',
    dot: '#D99E16',
  },
  Low: {
    bg: '#E9E2F0',
    softBg: '#F4F0F8',
    text: '#39254F',
    border: '#D3C4E3',
    dot: '#7D6399',
  },
  Completed: {
    bg: '#66D9C1',
    softBg: '#E6FAF6',
    text: '#0F4F42',
    border: '#4BC7AE',
    dot: '#21A98D',
  },
};

export function formatDateISO(date) {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function addDaysISO(baseDate, offsetDays) {
  const d = new Date(baseDate);
  d.setDate(d.getDate() + offsetDays);
  return formatDateISO(d);
}

export function createInitialTasks(referenceDate = new Date()) {
  const today = formatDateISO(referenceDate);
  const yesterday = addDaysISO(referenceDate, -1);
  const tomorrow = addDaysISO(referenceDate, 1);
  const inTwoDays = addDaysISO(referenceDate, 2);
  const inThreeDays = addDaysISO(referenceDate, 3);
  const inFourDays = addDaysISO(referenceDate, 4);

  return [
    {
      id: 'task-1',
      title: 'Complete React workshop project',
      description:
        'Finalize component architecture, state hooks, responsive cards, and deploy preview build for the React workshop showcase.',
      category: 'Projects',
      priority: 'High',
      dueDate: today,
      estimatedDuration: 120, // minutes
      status: 'In Progress',
      completed: false,
      createdAt: addDaysISO(referenceDate, -4),
    },
    {
      id: 'task-2',
      title: 'Practice Python programming',
      description:
        'Solve 4 dynamic programming and graph traversal problems and review time-complexity notes.',
      category: 'Coding & Practice',
      priority: 'Medium',
      dueDate: tomorrow,
      estimatedDuration: 90,
      status: 'Pending',
      completed: false,
      createdAt: addDaysISO(referenceDate, -3),
    },
    {
      id: 'task-3',
      title: 'Update LinkedIn profile',
      description:
        'Refresh headline, featured projects section, React & Python skills, and add CampusConnect summary.',
      category: 'Career',
      priority: 'Low',
      dueDate: inThreeDays,
      estimatedDuration: 45,
      status: 'Pending',
      completed: false,
      createdAt: addDaysISO(referenceDate, -2),
    },
    {
      id: 'task-4',
      title: 'Work on CampusConnect project',
      description:
        'Design the student mentorship matching feed and implement event RSVP filter cards.',
      category: 'Projects',
      priority: 'High',
      dueDate: inTwoDays,
      estimatedDuration: 150,
      status: 'In Progress',
      completed: false,
      createdAt: addDaysISO(referenceDate, -5),
    },
    {
      id: 'task-5',
      title: 'Prepare cybersecurity notes',
      description:
        'Summarize OWASP Top 10 vulnerabilities, TLS handshake flow, and network hardening checklist.',
      category: 'Study & Notes',
      priority: 'High',
      dueDate: yesterday,
      estimatedDuration: 60,
      status: 'Pending',
      completed: false,
      createdAt: addDaysISO(referenceDate, -6),
    },
    {
      id: 'task-6',
      title: 'Review UI/UX typography systems',
      description:
        'Audit spacing tokens, contrast ratios, and micro-interaction guidelines for portfolio case study.',
      category: 'Projects',
      priority: 'Low',
      dueDate: addDaysISO(referenceDate, -2),
      estimatedDuration: 45,
      status: 'Completed',
      completed: true,
      completedAt: addDaysISO(referenceDate, -1),
      createdAt: addDaysISO(referenceDate, -7),
    },
    {
      id: 'task-7',
      title: 'Submit weekly algorithms quiz',
      description:
        'Complete timed sorting, hashing, and recursion assessment on the student portal.',
      category: 'Study & Notes',
      priority: 'Medium',
      dueDate: addDaysISO(referenceDate, -1),
      estimatedDuration: 60,
      status: 'Completed',
      completed: true,
      completedAt: today,
      createdAt: addDaysISO(referenceDate, -5),
    },
    {
      id: 'task-8',
      title: 'Organize weekend study sprint',
      description:
        'Block deep work slots and prepare reading list for upcoming software engineering seminar.',
      category: 'Personal',
      priority: 'Low',
      dueDate: inFourDays,
      estimatedDuration: 30,
      status: 'Pending',
      completed: false,
      createdAt: addDaysISO(referenceDate, -1),
    },
  ];
}

export function createInitialEvents(referenceDate = new Date()) {
  const today = formatDateISO(referenceDate);
  const tomorrow = addDaysISO(referenceDate, 1);
  const inTwoDays = addDaysISO(referenceDate, 2);
  const yesterday = addDaysISO(referenceDate, -1);

  return [
    {
      id: 'evt-1',
      title: 'React Workshop Deep Work',
      date: today,
      startTime: '09:30',
      duration: 90,
      category: 'Projects',
      notes: 'Build reusable hooks and test state persistence.',
      source: 'Manual',
    },
    {
      id: 'evt-2',
      title: 'CampusConnect Team Sync',
      date: today,
      startTime: '14:00',
      duration: 45,
      category: 'Projects',
      notes: 'Review UI sprint deliverables with design lead.',
      source: 'Manual',
    },
    {
      id: 'evt-3',
      title: 'Cybersecurity Notes Review',
      date: today,
      startTime: '16:30',
      duration: 60,
      category: 'Study & Notes',
      notes: 'Cover cryptography and OWASP Top 10.',
      source: 'Manual',
    },
    {
      id: 'evt-4',
      title: 'Python Problem Solving Session',
      date: tomorrow,
      startTime: '10:00',
      duration: 90,
      category: 'Coding & Practice',
      notes: 'Focus on graphs and dynamic programming.',
      source: 'Manual',
    },
    {
      id: 'evt-5',
      title: 'Career Portfolio & LinkedIn Polish',
      date: inTwoDays,
      startTime: '15:00',
      duration: 45,
      category: 'Career',
      notes: 'Update bio, featured project links, and skills.',
      source: 'Manual',
    },
    {
      id: 'evt-6',
      title: 'Algorithms Quiz Prep',
      date: yesterday,
      startTime: '11:00',
      duration: 60,
      category: 'Study & Notes',
      notes: 'Completed practice set before quiz.',
      source: 'Manual',
    },
  ];
}

export const INITIAL_SETTINGS = {
  profile: {
    name: 'Sathvika',
    fullName: 'Sathvika Bandi',
    role: 'CS Student & Product Builder',
    email: 'sathvika@smarttask.demo',
    bio: 'Building thoughtful apps, mastering Python & React, and staying ahead with structured deep work.',
    avatarInitials: 'SB',
  },
  workingHours: {
    start: '09:00',
    end: '18:00',
    dailyFocusHours: 6,
  },
  preferredDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  notifications: {
    taskReminders: true,
    overdueAlerts: true,
    dailyAiBriefing: true,
    calendarConfirmationAlerts: true,
  },
};

export const WEEKLY_PRODUCTIVITY_BASELINE = [
  { day: 'Mon', completed: 4, planned: 5, focusHours: 4.5 },
  { day: 'Tue', completed: 5, planned: 6, focusHours: 5.2 },
  { day: 'Wed', completed: 3, planned: 4, focusHours: 3.8 },
  { day: 'Thu', completed: 6, planned: 6, focusHours: 6.0 },
  { day: 'Fri', completed: 4, planned: 5, focusHours: 4.7 },
  { day: 'Sat', completed: 3, planned: 4, focusHours: 3.5 },
  { day: 'Sun', completed: 2, planned: 3, focusHours: 2.2 },
];
