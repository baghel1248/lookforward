// Complete content dataset for Look Forward Foundation pages and sub-sections
// Enriched with authentic data from lookforward.in

export const SITE_METADATA = {
  motto: "Connect with Mentors. Discover your Path. Unleash your Potential.",
  flagshipProgram: "Mentorship & Youth Guidance",
  brochurePdf: "https://lookforward.in/wp-content/uploads/2024/01/Look-Forward-Brochure.pdf",
};

export const MENTORSHIP_PROGRAM = {
  title: "Mentorship & Youth Empowerment",
  subtitle: "Connecting youth with experienced professionals and entrepreneurs to carve career roadmaps and unleash their full potential.",
  motto: "Connect with Mentors. Discover your Path. Unleash your Potential.",
  whoIsSeeker: "Youth seeking career guidance get support on their next steps in their professional journey — help with interview preparation, building a career roadmap, learning futuristic skills, or navigating industry disruptions.",
  whoIsGiver: "Mentors are experienced professionals, leaders, and subject-matter experts who donate time to mentor, advise, and guide aspiring individuals, ensuring nobody gets left behind.",
  steps: [
    {
      step: "STEP 01",
      title: "Pick a Mentor",
      desc: "Browse through our curated directory of mentors across diverse industries and domains."
    },
    {
      step: "STEP 02",
      title: "Schedule Your Session",
      desc: "View the mentor's calendar and pick a convenient time slot."
    },
    {
      step: "STEP 03",
      title: "Connect & Transform",
      desc: "Receive your video meeting link over email and connect 1-on-1 for personalized guidance."
    }
  ]
};

export const ABOUT_SECTIONS = {
  mission: {
    title: "Mission & Vision",
    subtitle: "Empowering disadvantaged communities through sustainable mentorship, education, healthcare, and livelihood programs.",
    vision: [
      "The Look Forward Foundation wishes to see a future where charity is the rule and not an exception. We have a simple mission – to ensure that every person receives the help they need to live a dignified life, irrespective of where they come from.",
      "Some people in society do not have the bare minimum means to sustain themselves. They suffer due to many factors, be it social, political, or economical. Call it class-based structure or the complications of man-made systems, they exist to manifest as a roadblock to equality.",
      "We see them all, and with your support, we’ll uproot them.",
      "Our aim is to provide help to those in need without any discrimination. With assistance from driven mentors, we are sure to help people realize their potential to forge a harmonious world."
    ],
    missionText: [
      "We aim to create a community of people whose hearts torment at the sight of a struggling person. By bringing these driven individuals together, we aim to weave a social fabric of unity and growth.",
      "We intend to give voices and strength to those who are restricted by their conditions. We want disadvantaged people to get the much-required help and guidance without hesitation.",
      "We are dedicated to connect those seeking help with those willing to offer assistance together. We offer a platform to empower those who have a dream, but not the means to chase after it."
    ],
    pillars: [
      { title: "Youth Mentorship", text: "1-on-1 career guidance, interview prep, and skill development." },
      { title: "Inclusive Education", text: "Remedial learning, digital literacy, and holistic child development." },
      { title: "Universal Healthcare", text: "Free health checkup camps, maternal care, and preventive hygiene drives." },
      { title: "Livelihood & Skills", text: "Vocational bootcamps and women-led micro-enterprises." }
    ]
  },
  mentorship: MENTORSHIP_PROGRAM,
  belief: {
    title: "Our Belief – Preserving Dignity",
    subtitle: "Human dignity is non-negotiable. Charity gives relief; restoring dignity creates true empowerment.",
    deedQuote: "“Every individual, regardless of socio-economic standing, birth, or gender, possesses an innate right to live with self-respect, honor, and uncompromised dignity.” — Look Forward Foundation Trust Deed",
    points: [
      { title: "Dignity in Assistance", text: "We do not treat beneficiaries as passive receivers of aid, but as active partners in their own progress." },
      { title: "Equal Opportunity", text: "No child or youth should be denied education, mentorship, or healthcare because of poverty." },
      { title: "Self-Reliance over Dependency", text: "Our initiatives are designed to foster long-term independence, skills, and community leadership." },
      { title: "Unconditional Compassion", text: "Serving without discrimination based on caste, creed, gender, or religion." }
    ]
  },
  approach: {
    title: "Our Approach – 4-Stage Model",
    subtitle: "A community-centered engagement model for lasting impact.",
    steps: [
      { num: "01", title: "Listen & Understand", desc: "Grassroots field surveys to identify community challenges directly from residents." },
      { num: "02", title: "Co-Create Solutions", desc: "Collaborating with local elders, women, and mentors to design culturally respectful programs." },
      { num: "03", title: "Enable & Empower", desc: "Providing tools, mentorship, infrastructure, and training to foster self-sufficiency." },
      { num: "04", title: "Sustainable Handoff", desc: "Transitioning project governance to trained local community leaders." }
    ]
  },
  team: [
    { name: "Look Forward Team", role: "Field Operations & Mentorship Guild", bio: "Over 50+ active mentors and field coordinators supporting youth nationwide.", image: "/logo.png" }
  ],
  partners: [
    { name: "Mentorship Network", category: "Mentorship Partner", logo: "/logo.png" },
    { name: "Healthcare India Alliance", category: "Medical Support Partner", logo: "/logo.png" },
    { name: "TechForGood Corp", category: "Digital Learning Partner", logo: "/logo.png" }
  ]
};

export const FOCUS_AREAS = [
  {
    id: "mentorship",
    title: "Youth Mentorship & Career Guidance",
    desc: "Connecting youth with experienced mentors for 1-on-1 career guidance, interview prep, skill building, and industry roadmaps.",
    icon: "Users",
    stat: "1,500+",
    statLabel: "Mentorship Sessions",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "education",
    title: "Child Education & Digital Literacy",
    desc: "Transforming learning environments through smart classrooms, remedial tutoring, school kit distribution, and teacher training.",
    icon: "BookOpen",
    stat: "12,500+",
    statLabel: "Students Educated",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "health",
    title: "Preventive Healthcare Camps",
    desc: "Deploying mobile medical vans, conducting free health screening camps, and providing hygiene products to communities in need.",
    icon: "HeartPulse",
    stat: "45,000+",
    statLabel: "Health Checkups Done",
    image: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "livelihood",
    title: "Women Empowerment & Skill Development",
    desc: "Empowering women with vocational skills in tailoring, handicraft making, digital work, and micro-entrepreneurship.",
    icon: "Briefcase",
    stat: "3,200+",
    statLabel: "Women Micro-Entrepreneurs",
    image: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=800&q=80"
  }
];

export const PROGRAMS = [
  {
    title: "Youth Mentorship Guild",
    category: "Mentorship & Careers",
    location: "Pan-India (Virtual & Offline)",
    beneficiaries: "1,500+ Youth mentored",
    desc: "Connecting youth from underprivileged backgrounds with industry leaders and mentors for structured career roadmaps.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Free Health Check-Up Camps",
    category: "Healthcare",
    location: "Vasant Kunj & NCR Communities",
    beneficiaries: "100+ Patients per camp",
    desc: "Organizing free medical check-up camps with partner healthcare organizations, providing free consultations and prescribed medicines.",
    image: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Project Shiksha: Smart Rural Classrooms",
    category: "Education",
    location: "45 Villages across NCR & North India",
    beneficiaries: "5,000+ Children annually",
    desc: "Equipping government schools with digital projectors, computer labs, and remedial teaching staff.",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80"
  }
];

export const STORIES = [
  {
    id: "st-1",
    name: "Priya Sharma",
    author: "Priya Sharma",
    title: "From Seeking Guidance to Leading a Career",
    location: "New Delhi",
    quote: "“Through the mentorship initiative, my mentor guided me step-by-step through coding interviews. Today I am earning independently with self-respect.”",
    excerpt: "Through our mentorship program, Priya connected with a software engineering mentor who guided her through coding interviews. She is now an associate engineer.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "st-2",
    name: "Vasant Kunj Community Member",
    author: "Community Healthcare Update",
    title: "Restoring Health and Dignity in Vasant Kunj",
    location: "Vasant Kunj Camp",
    quote: "“The free health check-up camp gave my family free consultations and prescribed medicines right in our community without any financial burden.”",
    excerpt: "Over 100 community members attended our health check-up camp. 45 individuals received free prescribed medicines and specialized consultation.",
    image: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=800&q=80"
  }
];

export const STORIES_DATA = STORIES;

export const EVENTS = [
  {
    id: "evt-1",
    title: "Vasant Kunj Community Health Check-Up Camp",
    date: "May 30, 2026",
    time: "09:00 AM - 04:00 PM",
    location: "Community Centre, Vasant Kunj, New Delhi",
    category: "Healthcare",
    desc: "Organized in collaboration with partner healthcare organizations, offering free health check-ups, diagnostic consultations, and distribution of prescribed medicines to 100+ community members.",
    image: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "evt-2",
    title: "Youth Career Guidance Orientation",
    date: "June 15, 2026",
    time: "11:00 AM - 01:00 PM",
    location: "Virtual (Zoom / Google Meet)",
    category: "Mentorship",
    desc: "Interactive orientation session for participants joining our mentorship program to learn how to choose mentors, schedule sessions, and build career roadmaps.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80"
  }
];

export const VACANCIES = [
  {
    title: "Mentorship Program Coordinator",
    type: "Full-Time",
    location: "New Delhi (Hybrid)",
    desc: "Oversee mentor matching, schedule coordination, and community feedback for the mentorship program."
  },
  {
    title: "Community Healthcare Officer",
    type: "Full-Time",
    location: "NCR Field Sites",
    desc: "Manage mobile health camp logistics, partner doctor schedules, and patient follow-ups."
  },
  {
    title: "Digital Media & Storytelling Specialist",
    type: "Full-Time / Part-Time",
    location: "Remote / New Delhi",
    desc: "Capture field impact stories, manage live social media feeds, and create video documentaries."
  }
];

export const USEFUL_LINKS = [
  { title: "Download Official Brochure (PDF)", url: SITE_METADATA.brochurePdf, desc: "Complete Overview of Look Forward Foundation's initiatives." },
  { title: "Mentorship & Guidance Portal", url: "/about", desc: "Learn how to join as a mentor or participate in guidance sessions." },
  { title: "Live Social Media Feed", url: "/live-media", desc: "Real-time updates directly from our Instagram, YouTube, and Facebook." },
  { title: "80G Tax Exemption & Donation", url: "/donate", desc: "Information on tax deductions under Section 80G for Indian donors." }
];
