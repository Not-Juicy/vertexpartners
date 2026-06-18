/**
 * Site content — single source of truth for all copy.
 * Editorial / magazine voice. Refined for premium feel.
 */

export const site = {
  name: 'Vertex Partners',
  tagline: 'Strategic Insights. Measurable Impact.',
  description:
    'Singapore-based executive search and HR consulting firm. We connect exceptional talent with leading organizations through strategic recruitment, leadership consulting, and workforce solutions.',
  url: 'https://vertexpartners.com',
  email: 'hello@vertexpartners.com',
  phone: '+65 6812 4400',
  address: {
    line1: 'One Raffles Quay',
    line2: '#25-01, North Tower',
    city: 'Singapore',
    postal: '048583',
  },
  social: {
    linkedin: 'https://linkedin.com/company/vertexpartners',
  },
};

export const nav = {
  primary: [
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Process', href: '/process' },
    { label: 'Team', href: '/team' },
    { label: 'Insights', href: '/insights' },
    { label: 'Case Studies', href: '/case-studies' },
  ],
  cta: {
    label: 'Contact',
    href: '/contact',
  },
};

export const hero = {
  eyebrow: 'Executive Search & HR Advisory',
  headline: {
    line1: 'Where',
    line2Italic: 'exceptional talent',
    line3: 'meets',
    line4Italic: 'enduring impact.',
  },
  lede: 'Vertex Partners is a Singapore-based advisory firm helping boards, founders, and investors build leadership teams that compound value. We blend rigorous search with a sharp understanding of what makes organizations tick.',
  ctaPrimary: {
    label: 'Start a conversation',
    href: '/contact',
  },
  ctaSecondary: {
    label: 'Explore our approach',
    href: '/process',
  },
  stats: [
    { value: 500, suffix: '+', label: 'Successful placements' },
    { value: 100, suffix: '+', label: 'Partner organizations' },
    { value: 95, suffix: '%', label: 'Client satisfaction' },
    { value: 10, suffix: '+', label: 'Industries served' },
  ],
};

export const clients = {
  title: 'Trusted by leadership teams across Asia-Pacific',
  logos: [
    'DBS Bank',
    'Singtel',
    'OCBC',
    'Grab',
    'Shopee',
    'Wilmar',
    'Sea Group',
    'CapitaLand',
  ],
};

export const services = {
  eyebrow: 'What we do',
  headline: {
    pre: 'Services built for',
    italic: 'leadership',
    post: 'matters most.',
  },
  intro:
    'We focus on the decisions that shape an organization\'s trajectory — the people, the structure, and the culture that carry them forward.',
  items: [
    {
      number: '01',
      title: 'Executive Search',
      description:
        'Identifying C-suite leaders who align with your strategic vision. We move beyond credentials to surface candidates who will reshape what\'s possible.',
      icon: 'users',
    },
    {
      number: '02',
      title: 'HR Transformation',
      description:
        'Re-engineering people operations for scale. From operating models to systems, we modernise the function that modernises the business.',
      icon: 'workflow',
    },
    {
      number: '03',
      title: 'Talent Strategy',
      description:
        'Building workforce plans that anticipate the next five years. Scenario modelling, succession design, and capability mapping.',
      icon: 'compass',
    },
    {
      number: '04',
      title: 'Leadership Consulting',
      description:
        'Sharpening the teams already at the top. Executive coaching, team effectiveness, and assessment that earns its conclusions.',
      icon: 'shield',
    },
    {
      number: '05',
      title: 'Global Mobility',
      description:
        'Navigating cross-border hiring with discipline. Compliant, fast, and grounded in regional nuance across APAC markets.',
      icon: 'globe',
    },
    {
      number: '06',
      title: 'RPO Services',
      description:
        'Embedded recruitment that scales with you. Dedicated teams that become part of how you hire, not a vendor you manage.',
      icon: 'trending-up',
    },
  ],
};

export const process = {
  eyebrow: 'How we work',
  headline: {
    pre: 'A method built on',
    italic: 'rigour',
    post: 'and trust.',
  },
  intro:
    'Four phases. No shortcuts. Every engagement follows the same discipline, calibrated to the question in front of us.',
  steps: [
    {
      number: '01',
      title: 'Discover',
      description:
        'We begin where the brief ends. Deep immersion in your strategy, culture, and constraints to define what "right" actually looks like for this role.',
      duration: '2 weeks',
    },
    {
      number: '02',
      title: 'Source',
      description:
        'Mapping the market beyond LinkedIn. Proprietary research, warm networks, and quiet conversations surface candidates others miss.',
      duration: '4-6 weeks',
    },
    {
      number: '03',
      title: 'Assess',
      description:
        'Competency interviews, psychometric tools, and reference work that goes beyond polite endorsement. Evidence, not adjectives.',
      duration: '3-4 weeks',
    },
    {
      number: '04',
      title: 'Place & Support',
      description:
        'A confident offer, structured onboarding, and 12 months of partnership after the start date. The placement is the beginning, not the end.',
      duration: '12 months',
    },
  ],
};

export const impact = {
  eyebrow: 'Outcomes we measure',
  headline: {
    pre: 'Numbers that',
    italic: 'compound.',
    post: 'Not just close.',
  },
  intro:
    'We hold ourselves to the same standard we ask of our candidates: demonstrable impact, not activity.',
  stats: [
    { value: 94, suffix: '%', label: 'Hiring efficiency improvement within 90 days' },
    { value: 40, suffix: '%', label: 'Reduction in time-to-hire for critical roles' },
    { value: 98, suffix: '%', label: 'Client satisfaction across 500+ engagements' },
    { value: 12, suffix: 'mo', label: 'Post-placement support and retention guarantee' },
  ],
};

export const team = {
  eyebrow: 'The people behind the work',
  headline: {
    pre: 'A bench of',
    italic: 'operators,',
    post: 'not just recruiters.',
  },
  intro:
    'Our consultants have sat in the seats our candidates fill. We bring the perspective of having built, scaled, and led.',
  members: [
    {
      name: 'Michael Tan',
      role: 'Managing Partner',
      bio: 'Twenty years of executive search across financial services and technology. Former head of talent at a regional bank.',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80',
    },
    {
      name: 'Sarah Chen',
      role: 'Partner, Leadership Consulting',
      bio: 'Organisation psychologist specialising in C-suite team effectiveness. Previously McKinsey and a global leadership consultancy.',
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&q=80',
    },
    {
      name: 'Rajesh Kumar',
      role: 'Partner, Technology Practice',
      bio: 'Built and scaled engineering organisations across three continents. Deep network across CTO and VP-Engineering talent.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
    },
    {
      name: 'Aisha Patel',
      role: 'Partner, Consumer & Retail',
      bio: 'Former operator at a global consumer brand. Brings commercial pragmatism to every search.',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&q=80',
    },
    {
      name: 'David Lim',
      role: 'Partner, Financial Services',
      bio: 'Two decades placing senior leaders across banking, insurance, and asset management.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=80',
    },
    {
      name: 'Priya Sharma',
      role: 'Head of Research',
      bio: 'Leads our research function. Former headhunter turned research strategist with a knack for the unobvious candidate.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&q=80',
    },
  ],
};

export const testimonials = {
  eyebrow: 'In their words',
  headline: {
    pre: 'What',
    italic: 'partners',
    post: 'say.',
  },
  items: [
    {
      quote:
        'Vertex found us a CTO in six weeks when other firms had been searching for eight months. The candidate is now driving our entire technical vision.',
      author: 'Sarah Reynolds',
      role: 'CEO, TechFlow Systems',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    },
    {
      quote:
        'Their HR transformation practice rebuilt our people operations from the ground up. We saw a 35% improvement in employee engagement within one quarter.',
      author: 'Marcus Kim',
      role: 'COO, BrightPath Capital',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    },
    {
      quote:
        'Vertex doesn\'t just place executives — they understand your business DNA. Every leader they\'ve brought us has been a cultural and operational home run.',
      author: 'Aisha Patel',
      role: 'Founder, Nimbus Labs',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
    },
  ],
};

export const caseStudies = {
  eyebrow: 'Selected work',
  headline: {
    pre: 'Cases that',
    italic: 'speak',
    post: 'for themselves.',
  },
  items: [
    {
      client: 'Regional Bank',
      title: 'A new C-suite for a digital-first pivot',
      summary:
        'Searched and placed four C-suite leaders in eight months as the bank repositioned for digital-first operations. All four still in seat, two promoted to larger roles.',
      metric: '4/4 retained',
      industry: 'Financial Services',
    },
    {
      client: 'Series C TechCo',
      title: 'Scaling the leadership team through hypergrowth',
      summary:
        'Placed the VP-Engineering, CFO, and Chief Revenue Officer over 12 months. The team scaled from 80 to 400 across the engagement.',
      metric: '5x headcount',
      industry: 'Technology',
    },
    {
      client: 'Global Consumer Brand',
      title: 'Transforming people operations across 12 markets',
      summary:
        'A 14-month engagement redesigning the HR operating model, leadership pipeline, and performance architecture for a 4,000-person regional business.',
      metric: '+35% engagement',
      industry: 'Consumer & Retail',
    },
    {
      client: 'Healthcare Network',
      title: 'Building a leadership bench from the ground up',
      summary:
        'Designed and filled a new senior leadership layer for a fast-growing healthcare network. Twenty placements, twelve-month retention guarantee honoured.',
      metric: '100% retention',
      industry: 'Healthcare',
    },
  ],
};

export const insights = {
  eyebrow: 'Insights',
  headline: {
    pre: 'Notes from the',
    italic: 'field.',
  },
  intro:
    'What we\'re reading, writing, and thinking about — drawn from our practice.',
  articles: [
    {
      category: 'Leadership',
      title: 'The first 90 days: a playbook for new C-suite leaders',
      excerpt:
        'Most new executives lose momentum in the transition. Here\'s what the research — and our practice — says about landing well.',
      date: '2026-05-12',
      readTime: '6 min read',
    },
    {
      category: 'Market Notes',
      title: 'APAC talent flows in 2026: what we\'re seeing',
      excerpt:
        'Where senior talent is moving, where it\'s stuck, and what boards should plan for in the year ahead.',
      date: '2026-04-28',
      readTime: '8 min read',
    },
    {
      category: 'Search',
      title: 'Why your search is taking longer than it should',
      excerpt:
        'The five most common reasons searches stall — and how to avoid them before the brief goes out.',
      date: '2026-04-15',
      readTime: '5 min read',
    },
    {
      category: 'Culture',
      title: 'Culture fit is dead. Long live culture add.',
      excerpt:
        'Why the most interesting hires aren\'t the ones who fit — they\'re the ones who shift the centre of gravity.',
      date: '2026-03-30',
      readTime: '7 min read',
    },
    {
      category: 'Compensation',
      title: 'Compensation design for the next phase of growth',
      excerpt:
        'Beyond base and bonus. Designing total rewards that scale without breaking your economics.',
      date: '2026-03-12',
      readTime: '9 min read',
    },
    {
      category: 'Boards',
      title: 'What boards get wrong about succession planning',
      excerpt:
        'A conversation with five chairs about how succession really works — and where the process tends to fail.',
      date: '2026-02-26',
      readTime: '10 min read',
    },
  ],
};

export const cta = {
  eyebrow: 'Let\'s begin',
  headline: {
    pre: 'Ready to build a leadership',
    italic: 'team',
    post: 'that compounds?',
  },
  intro:
    'A 30-minute conversation, no slides. We\'ll listen, ask better questions, and tell you honestly whether we\'re the right partner.',
  ctaPrimary: {
    label: 'Book a 30-minute call',
    href: '/contact',
  },
  ctaSecondary: {
    label: 'Download capability deck',
    href: '/contact?type=deck',
  },
};

export const contact = {
  eyebrow: 'Get in touch',
  headline: {
    pre: 'Let\'s start a',
    italic: 'conversation.',
  },
  intro:
    'Tell us what you\'re working on. We respond within one business day, and our first call is always at no cost.',
};

export const about = {
  eyebrow: 'Who we are',
  headline: {
    pre: 'An advisory firm built on',
    italic: 'rigour,',
    post: 'trust, and quiet confidence.',
  },
  intro:
    'Founded in 2010, Vertex Partners has grown into one of Asia-Pacific\'s most respected names in executive search and HR advisory. We are deliberately small, deliberately senior, and built around the conviction that the best outcomes come from depth — not scale.',
  story: {
    title: 'Our story',
    body: [
      'Vertex Partners was founded in 2010 with a simple thesis: that the most consequential decisions a leader makes are about people, and that those decisions deserve more rigour than the market typically offers.',
      'Fifteen years on, we remain deliberately small. We work with boards, founders, and investors across the region on the questions that matter most — who leads, how they\'re set up to succeed, and what it takes to build an organisation that lasts.',
      'We are not the largest firm. We are not the loudest. We are the ones you call when the question is too important to get wrong.',
    ],
  },
  values: [
    {
      title: 'Rigour',
      description: 'Our work earns its conclusions. We bring evidence, not adjectives.',
    },
    {
      title: 'Trust',
      description: 'Confidentiality is the foundation. Discretion is the default.',
    },
    {
      title: 'Long memory',
      description: 'We measure success in years, not engagements.',
    },
    {
      title: 'Quiet confidence',
      description: 'We do the work. The results speak.',
    },
  ],
  numbers: [
    { value: 15, suffix: '+', label: 'Years of practice' },
    { value: 500, suffix: '+', label: 'Placements made' },
    { value: 12, suffix: '', label: 'Industries deep' },
    { value: 1, suffix: '', label: 'Office, regionally focused' },
  ],
};

export const footer = {
  tagline: 'Strategic Insights. Measurable Impact.',
  description:
    'Singapore-based executive search and HR advisory firm. Building leadership teams that compound value.',
  columns: [
    {
      title: 'Practice',
      links: [
        { label: 'About', href: '/about' },
        { label: 'Services', href: '/services' },
        { label: 'Process', href: '/process' },
        { label: 'Team', href: '/team' },
      ],
    },
    {
      title: 'Work',
      links: [
        { label: 'Case Studies', href: '/case-studies' },
        { label: 'Insights', href: '/insights' },
        { label: 'Contact', href: '/contact' },
      ],
    },
    {
      title: 'Connect',
      links: [
        { label: 'LinkedIn', href: 'https://linkedin.com/company/vertexpartners' },
        { label: 'Email us', href: `mailto:${site.email}` },
        { label: site.phone, href: `tel:${site.phone.replace(/\s/g, '')}` },
      ],
    },
  ],
  legal: {
    copyright: `© ${new Date().getFullYear()} Vertex Partners Pte Ltd. All rights reserved.`,
    links: [
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
    ],
  },
};
