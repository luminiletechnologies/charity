const PROGRAMS_DATA = [
  // ================= GIRL CHILD =================
  {
    id: "gc-pads",
    category: "girl-child",
    categoryLabel: "Girl Child",
    name: "Pad Distribution (12-Month Sponsorship)",
    image: "images/programs/girl-pads.jpg",
    cost: "6,000 UGX per girl / year",
    summary: "12 months of sanitary pads (500 UGX × 12) for one girl or a school group.",
    what: "We buy pads at verified market price and distribute directly at schools with signed distribution sheets and photos.",
    achievements: [
      "85 girls supported in Rural School A (2026)",
      "Attendance rose from 72% to 94%",
      "100% receipts published on the open ledger"
    ],
    impact: "Girls stay in school all month without missing classes.",
    donateType: "girl",
    defaultAmount: 6000
  },
  {
    id: "gc-sponsor",
    category: "girl-child",
    categoryLabel: "Girl Child",
    name: "Sponsor One Girl (Full School Support)",
    image: "images/programs/girl-sponsor.jpg",
    cost: "25,000 UGX per year",
    summary: "Pads + books + uniform + exam fees for one specific girl.",
    what: "We track one girl privately with a secure code (no public identity exposed) and cover her core school needs for a year.",
    achievements: [
      "22 girls fully sponsored in 2026",
      "0 dropouts among sponsored girls",
      "Monthly check-ins with teachers"
    ],
    impact: "One girl stays in school all year with no interruption.",
    donateType: "girl",
    defaultAmount: 25000
  },
  {
    id: "gc-talent",
    category: "girl-child",
    categoryLabel: "Girl Child",
    name: "Girl Child Talent Exploration",
    image: "images/programs/girl-talent.jpg",
    cost: "15,000 UGX per workshop",
    summary: "Discovering and nurturing talents — arts, sports, leadership, science.",
    what: "Workshops and mentorship sessions helping girls explore skills beyond the classroom.",
    achievements: [
      "3 talent workshops held in 2026",
      "40 girls participated",
      "2 girls selected for regional competitions"
    ],
    impact: "Girls build confidence, creativity, and leadership.",
    donateType: "girl",
    defaultAmount: 15000
  },
  {
    id: "gc-health",
    category: "girl-child",
    categoryLabel: "Girl Child",
    name: "Menstrual Health Education",
    image: "images/programs/girl-health.jpg",
    cost: "10,000 UGX per school session",
    summary: "Health and hygiene workshops in rural schools.",
    what: "Local nurses and mentors teach hygiene, confidence, and safe practices.",
    achievements: [
      "6 school sessions completed",
      "600+ girls reached with health education"
    ],
    impact: "Reduces stigma and keeps girls in class with confidence.",
    donateType: "girl",
    defaultAmount: 10000
  },

  // ================= BOY CHILD =================
  {
    id: "bc-mentorship",
    category: "boy-child",
    categoryLabel: "Boy Child",
    name: "Boy Child Mentorship",
    image: "images/programs/boy-mentorship.jpg",
    cost: "15,000 UGX per workshop",
    summary: "Life skills, staying in school, and positive role models.",
    what: "Workshops led by local mentors, teachers, and community leaders.",
    achievements: [
      "120 boys attended in Northern Uganda (2026)",
      "3 mentorship sessions held",
      "Local leaders joined as role models"
    ],
    impact: "Reduces dropout and keeps boys focused on school and work.",
    donateType: "boy",
    defaultAmount: 15000
  },
  {
    id: "bc-talent",
    category: "boy-child",
    categoryLabel: "Boy Child",
    name: "Boy Child Talent & Sports Exploration",
    image: "images/programs/boy-talent.jpg",
    cost: "20,000 UGX per team",
    summary: "Sports, arts, and talent mentorship for boys.",
    what: "Support kits, balls, coaching, and talent mentorship for local boys.",
    achievements: [
      "4 community teams supported",
      "80 boys engaged in sports & arts"
    ],
    impact: "Builds discipline, teamwork, and confidence.",
    donateType: "boy",
    defaultAmount: 20000
  },
  {
    id: "bc-life-skills",
    category: "boy-child",
    categoryLabel: "Boy Child",
    name: "Boy Child Life Skills & Health",
    image: "images/programs/boy-lifeskills.jpg",
    cost: "12,000 UGX per session",
    summary: "Health, hygiene, and decision-making skills.",
    what: "Workshops on hygiene, mental health, and positive decision-making.",
    achievements: [
      "5 school sessions held",
      "300 boys reached"
    ],
    impact: "Healthier, more confident boys in school and community.",
    donateType: "boy",
    defaultAmount: 12000
  },

  // ================= YOUTH =================
  {
    id: "yt-entrepreneurship",
    category: "youth",
    categoryLabel: "Youth",
    name: "Rural Youth Entrepreneurship",
    image: "images/programs/youth-entrepreneurship.jpg",
    cost: "30,000 UGX per youth",
    summary: "Business skills + small start-up kits for rural youth.",
    what: "Training in farming, trades, small business, plus starter tools.",
    achievements: [
      "35 youth trained in 2026",
      "12 small businesses started"
    ],
    impact: "Youth earn income and stay in their communities.",
    donateType: "youth",
    defaultAmount: 30000
  },
  {
    id: "yt-leadership",
    category: "youth",
    categoryLabel: "Youth",
    name: "Youth Leadership Workshops",
    image: "images/programs/youth-leadership.jpg",
    cost: "12,000 UGX per session",
    summary: "Leadership, communication, and community service.",
    what: "Monthly youth workshops on leadership and problem-solving.",
    achievements: [
      "8 leadership sessions held",
      "150 youth participated"
    ],
    impact: "Raises the next generation of local leaders.",
    donateType: "youth",
    defaultAmount: 12000
  },
  {
    id: "yt-skills",
    category: "youth",
    categoryLabel: "Youth",
    name: "Youth Vocational & Digital Skills",
    image: "images/programs/youth-skills.jpg",
    cost: "25,000 UGX per youth",
    summary: "Practical skills and digital literacy for employability.",
    what: "Hands-on training in trades, computer basics, and job readiness.",
    achievements: [
      "20 youth trained",
      "10 placed in local apprenticeships"
    ],
    impact: "Youth gain employable skills.",
    donateType: "youth",
    defaultAmount: 25000
  },

  // ================= YOUNG MOTHERS =================
  {
    id: "ym-skills",
    category: "young-mothers",
    categoryLabel: "Young Mothers",
    name: "Vocational Skills Training",
    image: "images/programs/mothers-skills.jpg",
    cost: "20,000 UGX per mother",
    summary: "Tailoring, baking, crafts, and farming training.",
    what: "Hands-on training with local trainers over several weeks.",
    achievements: [
      "50 mothers trained in 2026",
      "30 started small income activities"
    ],
    impact: "Mothers learn a trade and begin earning.",
    donateType: "mothers",
    defaultAmount: 20000
  },
  {
    id: "ym-startup",
    category: "young-mothers",
    categoryLabel: "Young Mothers",
    name: "Small Business Start-Up Kits",
    image: "images/programs/mothers-startup.jpg",
    cost: "35,000 UGX per mother",
    summary: "Tools and materials to start a small business.",
    what: "Sewing machines, baking kits, seeds, or trade tools.",
    achievements: [
      "18 start-up kits distributed",
      "80% still running after 6 months"
    ],
    impact: "Mothers earn income and support their families.",
    donateType: "mothers",
    defaultAmount: 35000
  },
  {
    id: "ym-childcare",
    category: "young-mothers",
    categoryLabel: "Young Mothers",
    name: "Childcare Support",
    image: "images/programs/mothers-childcare.jpg",
    cost: "10,000 UGX per mother",
    summary: "Safe childcare while mothers attend training.",
    what: "We provide supervised care so mothers can learn freely.",
    achievements: [
      "40 mothers supported",
      "90% training completion rate"
    ],
    impact: "More mothers complete training without worry.",
    donateType: "mothers",
    defaultAmount: 10000
  },

  // ================= COMMUNITY =================
  {
    id: "cm-school",
    category: "community",
    categoryLabel: "Community",
    name: "School Renovation & Supplies",
    image: "images/programs/community-school.jpg",
    cost: "100,000 UGX per school",
    summary: "Desks, chalkboards, roofing, and school supplies.",
    what: "We work with school leaders to identify the biggest needs.",
    achievements: [
      "2 classrooms renovated",
      "300 desks provided"
    ],
    impact: "Safe classrooms and better learning for every child.",
    donateType: "general",
    defaultAmount: 100000
  },
  {
    id: "cm-health",
    category: "community",
    categoryLabel: "Community",
    name: "Health Center Support",
    image: "images/programs/community-health.jpg",
    cost: "80,000 UGX per clinic outreach",
    summary: "Basic medicines, outreach clinics, and health checks.",
    what: "Mobile clinics and health supplies for remote villages.",
    achievements: [
      "6 outreach clinics held",
      "700+ people reached"
    ],
    impact: "Families get basic care without traveling far.",
    donateType: "general",
    defaultAmount: 80000
  },
  {
    id: "cm-water",
    category: "community",
    categoryLabel: "Community",
    name: "Clean Water & Sanitation",
    image: "images/programs/community-water.jpg",
    cost: "500,000 UGX per borehole / repair",
    summary: "Boreholes, water point repairs, and hygiene training.",
    what: "We repair or build clean water points and teach safe hygiene.",
    achievements: [
      "1 borehole repaired",
      "60 households trained in hygiene"
    ],
    impact: "Clean water for entire communities.",
    donateType: "general",
    defaultAmount: 500000
  },
  {
    id: "cm-nutrition",
    category: "community",
    categoryLabel: "Community",
    name: "Community Feeding & Nutrition",
    image: "images/programs/community-nutrition.jpg",
    cost: "40,000 UGX per community meal",
    summary: "Food support for vulnerable families and school meals.",
    what: "Emergency food and school feeding support where needed.",
    achievements: [
      "3 feeding days held",
      "500 meals served"
    ],
    impact: "No child learns on an empty stomach.",
    donateType: "general",
    defaultAmount: 40000
  }
];