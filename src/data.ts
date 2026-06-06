/**
 * ELLE Landing Page Content Data definitions
 * Theme: Sophisticated Dark
 */

export interface MissionVision {
  title: string;
  subtitle: string;
  points: {
    title: string;
    description: string;
  }[];
}

export interface RoadmapMilestone {
  year: string;
  category: 'Investing' | 'Building' | 'Advisory';
  title: string;
  status: 'Completed' | 'Active' | 'Upcoming';
  description: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  metric?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const missionVisionData: MissionVision = {
  title: "The Visionary Mandate",
  subtitle: "We believe tomorrow belongs to those who actively build it. ELLE operates at the intersection of capital, craft, and strategic leadership.",
  points: [
    {
      title: "Our Mission",
      description: "To systematically back exceptional visionaries with direct investment capital, hands-on production engineering, and world-class advisory to bring category-defining ventures into existence."
    },
    {
      title: "Our Vision",
      description: "To build a global sovereign ecosystem where the friction between ideas and industry-scale impact is eliminated, creating resilient infrastructure for the next generation of civilization."
    }
  ]
};

export const companyRoadmap: RoadmapMilestone[] = [
  {
    year: "Phase 1: Genesis",
    category: "Building",
    title: "Venture Foundry Labs",
    status: "Completed",
    description: "Successfully established our core development hub, standardizing the tech frameworks and assembly engines used to spin up top-tier ventures in under 90 days."
  },
  {
    year: "Phase 2: Acceleration",
    category: "Investing",
    title: "$150M Early Growth Fund",
    status: "Completed",
    description: "Structured and deployed our seed-to-Series A liquid capital vehicle targeting foundational infrastructure, secure AI services, and next-gen material sciences."
  },
  {
    year: "Phase 3: Scaling",
    category: "Advisory",
    title: "Sovereign Advisory Network",
    status: "Active",
    description: "Expanding our elite corporate intelligence network, connecting pioneering technology ventures directly with Fortune 100 leaders and global industrial partners."
  },
  {
    year: "Phase 4: Synthesis",
    category: "Building",
    title: "ELLE Synthetic Ecosystem",
    status: "Upcoming",
    description: "Developing automated partner matching systems and cross-portfolio resource sharing tools to hyper-accelerate synergistic ventures across our absolute network."
  },
  {
    year: "Phase 5: Sovereign Impact",
    category: "Investing",
    title: "$500M Infrastructure Syndicate",
    status: "Upcoming",
    description: "Structuring our largest-scale co-investment framework to fund deep physical-digital integration, self-sovereign networks, and next-gen energy systems."
  }
];

export const clientTestimonials: Testimonial[] = [
  {
    quote: "ELLE is not just capital; they are an extension of our core engineering and strategy unit. Their custom venture-building framework literally shaved 12 months off our production timeline.",
    author: "Elena Vance",
    role: "Chief Executive Officer",
    company: "Aether Grid Systems",
    metric: "300% Scaling Speed"
  },
  {
    quote: "Their advisory partners provided us with direct access to sovereign buyers that saved our seed round and vaulted us directly into standard enterprise-level recurring contracts.",
    author: "Marcus Vance",
    role: "Co-Founder & CTO",
    company: "Cognitive Mesh Labs",
    metric: "$42M Secured Deals"
  },
  {
    quote: "With ELLE playing a dual role in building and investing, we had access to elite product architecture on Day One. They are the ideal partner for high-conviction product builders.",
    author: "Sarah Thorne",
    role: "Managing Director",
    company: "Sovereign Capital Partners",
    metric: "18x Valuation Lift"
  }
];

export const faqList: FAQItem[] = [
  {
    id: "faq-1",
    question: "What makes ELLE different from typical venture capital or advisory firms?",
    answer: "Unlike traditional capital allocators, we are active co-builders. We do not just sit on boards; we deploy highly specialized engineering and design units directly to help your team build and launch products, while simultaneously unlocking enterprise markets via our active global Advisory Network."
  },
  {
    id: "faq-2",
    question: "How does the 'Venture Building' engagement model work?",
    answer: "When we partner to build, we align our engineers, product leaders, and designers with your founders. We establish shared milestones and execute high-speed building sprints to transform core concepts into production-ready platforms in record time limit, sharing the long-term equity risk together."
  },
  {
    id: "faq-3",
    question: "At what stage does ELLE typically invest capital?",
    answer: "We primarily lead or co-invest in Pre-seed, Seed, and Series A rounds. However, our main criteria is high-conviction conviction—if you are building breakthrough foundational technologies, we will engage with you at the absolute earliest point."
  },
  {
    id: "faq-4",
    question: "How can enterprise partners join the ELLE Sovereign Advisory Network?",
    answer: "We actively collaborate with Fortune 500 corporations, municipal innovators, and sovereign funds. Enterprise executives interested in reviewing curated early-stage technologies or piloting deep-tech ventures can connect directly via our chat portal or official secure submission forms."
  },
  {
    id: "faq-5",
    question: "Where are ELLE portfolio companies located globally?",
    answer: "ELLE is native to decentralized networks. We are a globally distributed alliance with core operational hubs in Tokyo, Singapore, Zurich, and Palo Alto. We engage with founders from any region without geographic constraints."
  }
];
