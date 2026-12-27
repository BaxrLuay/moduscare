// Open roles. The careers page and the application form both read this,
// so the role picker can never list a job the page doesn't show.
// Only keep roles that are open right now.

export const JOBS = [
  {
    slug: 'support-worker',
    title: 'Support Worker',
    type: 'Part-time or casual',
    location: 'Melbourne metro and Wollert',
    intro: "No two days look the same. You might help someone cook dinner, get to a footy match, or learn a new bus route. You'll work one to one with people in their homes and communities, and help them do more of what they enjoy.",
    responsibilities: [
      'Help with showering, dressing, meals and other everyday tasks',
      'Go along to outings, classes, appointments and social plans',
      "Follow each person's support plan, and write clear notes after each shift",
      'Drive people where they need to go, safely and on time',
      'Speak up early when something changes or does not seem right',
    ],
    requirements: [
      'NDIS Worker Screening Check',
      'Working with Children Check',
      "Current Australian driver's licence",
      'First aid and CPR certificates, or happy to get them',
      'A Certificate III or IV in a support field is a plus, finished or under way',
    ],
  },
  {
    slug: 'support-coordinator',
    title: 'Support Coordinator',
    type: 'Full-time',
    location: 'Wollert (hybrid)',
    intro: "An NDIS plan can be hard to put into action. You'll help people make sense of theirs, find providers they like, and sort out problems along the way. The aim is that, over time, they need you less.",
    responsibilities: [
      'Explain plans and budgets in plain language',
      'Connect people with providers and community services',
      'Keep an eye on how supports and spending are tracking',
      'Help people get ready for a plan reassessment',
    ],
    requirements: [
      'Two or more years working in support coordination',
      'A qualification in social work, disability or a similar field',
      'Solid working knowledge of NDIS plans and budgets',
      'NDIS Worker Screening Check and Working with Children Check',
      'Clear, friendly writing and phone manner',
    ],
  },
  {
    slug: 'occupational-therapist',
    title: 'Occupational Therapist',
    type: 'Part-time or contractor',
    location: 'Melbourne metro',
    intro: "Help people do everyday things in the way that works for them. You'll visit people at home, assess what gets in the way, and recommend equipment, home changes or therapy that makes daily life easier.",
    responsibilities: [
      'Carry out functional capacity assessments',
      'Recommend assistive technology and home modifications',
      'Plan and run therapy sessions around personal goals',
      'Write clear reports that support NDIS decisions',
    ],
    requirements: [
      'Current AHPRA registration as an occupational therapist',
      'Experience with functional capacity assessments for the NDIS',
      'Good knowledge of assistive technology and home modifications',
      'NDIS Worker Screening Check',
      'An ABN, if you prefer to work as a contractor',
    ],
  },
]
