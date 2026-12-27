// Single source of truth for the NDIS services catalogue.
// Category counts shown anywhere on the site must be derived from this file.

export const SERVICES = [
  { id:'support-coord',   icon:'coordination',    category:'coordination',  title:'Support Coordination',                abbr:'SC',  short:'Expert coordinators helping you make the most of your NDIS plan and supports.',       body:'Our support coordinators help you understand your NDIS plan, connect with providers, resolve issues, and build your capacity to manage your own supports. We offer both Level 1 (Support Connection) and Level 2 (Coordination) services.' },
  { id:'community',       icon:'community',       category:'community',     title:'Community Participation',             abbr:'CA',  short:'Engage with social, recreational, and civic activities that matter to you.',          body:'Community participation supports help you connect with clubs, events, education, volunteering, and social activities in your area. We match you with workers who share your interests and help you build lasting community connections.' },
  { id:'daily-living',    icon:'daily',           category:'daily',         title:'Daily Living Skills',                 abbr:'DLS', short:'Build confidence and capability in everyday tasks and independent living.',           body:'We support you to develop the skills needed for independent daily living: cooking, budgeting, time management, hygiene, and more. Sessions are practical, goal-focused, and built around what you want to achieve.' },
  { id:'personal-care',   icon:'personal-care',   category:'daily',         title:'Personal Care',                       abbr:'PC',  short:'Respectful, professional assistance with hygiene, dressing, and daily routines.',     body:'Personal care is delivered with the utmost respect and privacy. Our trained workers assist with showering, dressing, grooming, toileting, and all aspects of personal hygiene, always following your preferences and routines.' },
  { id:'household',       icon:'household',       category:'daily',         title:'Household Tasks',                     abbr:'HT',  short:'Help keeping your home clean, safe, and comfortable.',                                body:'We assist with cleaning, laundry, meal preparation, grocery shopping, and general household maintenance. Support can be regular or one-off, and is designed to keep your home environment safe and functional.' },
  { id:'employment',      icon:'employment',      category:'community',     title:'Employment Support',                  abbr:'ES',  short:'Support to find, keep, and thrive in meaningful employment.',                         body:'Our employment support helps participants prepare for work, find suitable opportunities, and maintain employment. We liaise with employers, provide on-the-job support, and help build the skills and confidence you need in the workplace.' },
  { id:'transport',       icon:'transport',       category:'daily',         title:'Transport Assistance',                abbr:'TA',  short:'Safe, reliable transport to appointments, activities, and community access.',         body:'We provide transport assistance for medical appointments, community activities, work, and education. Our drivers are trained, insured, and hold a current NDIS Worker Screening Check. We can also support you to use public transport independently.' },
  { id:'allied',          icon:'allied',          category:'therapeutic',   title:'Allied Health Supports',              abbr:'AH',  short:'Access to physiotherapy, occupational therapy, speech therapy, and more.',            body:'We connect participants with qualified allied health professionals including physiotherapists, occupational therapists, speech pathologists, and psychologists. Sessions can be coordinated through your plan.' },
  { id:'early-childhood', icon:'early-childhood', category:'therapeutic',   title:'Early Childhood Supports',            abbr:'ECI', short:'Specialised early intervention supports for children under 9.',                       body:'Early Childhood Intervention (ECI) supports are designed for children aged 0–9 with developmental delays or disabilities. Our specialists work with the child and family using evidence-based approaches to maximise early developmental outcomes.' },
  { id:'meal-prep',       icon:'meal',            category:'daily',         title:'Meal Preparation',                    abbr:'MP',  short:'Nutritious meals prepared according to your dietary needs and preferences.',          body:'Our meal preparation support includes planning, shopping, cooking, and cleaning up. We cater to all dietary requirements including allergens, cultural preferences, and medical needs. We also offer cooking skill-building sessions.' },
  { id:'medication',      icon:'medication',      category:'daily',         title:'Medication Management',               abbr:'MM',  short:'Safe, reliable support with medication prompting and administration.',                body:'Trained workers assist with medication prompting, preparation, and administration (where trained). We maintain accurate records, liaise with GPs and pharmacists, and ensure medication is stored and administered safely.' },
  { id:'family-training', icon:'family',          category:'therapeutic',   title:'Family Training & Support',           abbr:'FTS', short:'Empowering families and carers with skills, knowledge, and respite.',                 body:'We provide training workshops, one-on-one coaching, and resources for families and carers of NDIS participants. Topics include NDIS navigation, communication strategies, and carer wellbeing.' },
  { id:'group',           icon:'group',           category:'community',     title:'Group Activities',                    abbr:'GA',  short:'Fun, inclusive group programs covering arts, sport, cooking, and more.',              body:"Our group programs offer social connection, skill-building, and fun in a supported environment. Activities include art classes, cooking groups, gardening, fitness sessions, and community outings, all tailored to participants' interests." },
  { id:'life-transitions',icon:'transitions',     category:'community',     title:'Life Stage Transitions',              abbr:'LST', short:'Support through major life changes: school, employment, relationships, housing.',     body:'We support participants through significant life transitions including leaving school, starting work, moving out, relationship changes, and ageing. Our coordinators create structured transition plans to ensure changes are positive and well-supported.' },
]

export const CATEGORIES = [
  { id: 'all',           label: 'All services' },
  { id: 'daily',         label: 'Daily living' },
  { id: 'community',     label: 'Community' },
  { id: 'therapeutic',   label: 'Therapeutic' },
  { id: 'coordination',  label: 'Coordination' },
]

export const categoryCount = (id) => SERVICES.filter(s => s.category === id).length

// Each service area keeps one icon and one colour everywhere it appears
// (nav panel, home index, services page).
export const CATEGORY_META = {
  daily:         { icon: 'daily',        tone: 'sun',   blurb: 'Personal care, meals, the house and getting around, done your way.' },
  community:     { icon: 'community',    tone: 'lime',  blurb: 'Groups, work, classes and big life changes. We come along.' },
  therapeutic:   { icon: 'allied',       tone: 'sky',   blurb: 'Allied health, early childhood and family support.' },
  coordination:  { icon: 'coordination', tone: 'teal',  blurb: 'Support coordination, so your plan works for you.' },
}

export const SERVICE_AREAS = CATEGORIES.filter(c => c.id !== 'all').map(c => ({
  ...c,
  ...CATEGORY_META[c.id],
  count: categoryCount(c.id),
  href: `/services?cat=${c.id}#${c.id}`,
}))
