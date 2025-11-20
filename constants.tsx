import { Job, Education, Achievement, Activity } from './types';
import { Calendar, PenTool, Users, TrendingUp, Video, Megaphone, Search, Smile, FileText, Image, Film } from 'lucide-react';

export const EDUCATION: Education = {
  school: "Foreign Trade University (FTU)",
  major: "Japanese Int. Business",
  gpa: "3.5/4.0",
  language: "IELTS 7.0",
};

export const EXPERIENCES: Job[] = [
  {
    id: 'qiaodan',
    company: 'Qiaodan Vietnam',
    role: 'Content Architect',
    period: '03/2025 - 07/2025',
    description: 'Content Marketing Specialist',
    type: 'fulltime',
    iconType: 'pill',
    details: {
      highlights: [
        { 
          title: 'Content Planning', 
          desc: 'Orchestrated monthly editorial calendars, producing 30+ high-engagement posts tailored to Gen-Z trends.', 
          icon: 'planning' 
        },
        { 
          title: 'Content Strategy', 
          desc: 'Architected comprehensive content guidelines and brand voice pillars to ensure consistency across all touchpoints.', 
          icon: 'strategy' 
        },
        { 
          title: 'KOC Management', 
          desc: 'Spearheaded outreach, negotiation, and booking of KOCs, fostering authentic brand advocacy and expanding reach.', 
          icon: 'megaphone' 
        },
      ],
      achievement: 'Built the Blueprint',
      achievementDesc: 'Successfully established core content pillars and operational workflows for Vietnam market entry.'
    }
  },
  {
    id: 'richy',
    company: 'Richy Group',
    role: 'IMC & High-Impact Content',
    period: '10/2024 - 02/2025',
    description: 'Digital Marketing Intern',
    type: 'intern',
    iconType: 'star',
    details: {
      highlights: [
        { title: 'IMC Planning', desc: 'Tết 2025 Campaign Execution', icon: 'calendar' },
        { title: 'KOL/KOC Vetting', desc: 'Managed Karo Gu & Majestic', icon: 'users' },
        { title: 'Creative Ideation', desc: 'Viral video concepts', icon: 'bulb' },
      ],
      achievement: '100,000+ Views',
      achievementDesc: 'TikTok Video'
    }
  },
  {
    id: 'risehub',
    company: 'RiseHub Agency',
    role: 'Performance & Production',
    period: '09/2023 - 06/2024',
    description: 'Social Media Coordinator Intern',
    type: 'intern',
    iconType: 'circle',
    details: {
      highlights: [
        { title: 'Optimization', desc: '20% Follower Increase', icon: 'chart' },
        { title: 'Video Scripting', desc: '22 Scripts for Toyota Sure', icon: 'script' },
        { title: 'Visual Design', desc: '~20 KVs/month for clients', icon: 'pen' },
        { title: 'Production', desc: 'Full Video Production (Te to Te)', icon: 'video' },
      ],
      achievement: '20% Growth',
      achievementDesc: 'Consistent channel optimization.'
    }
  },
  {
    id: '5s',
    company: '5S Consulting',
    role: 'Business Development',
    period: '11/2022 - 02/2023',
    description: 'Business Development Trainee',
    type: 'trainee',
    iconType: 'blob',
    details: {
      highlights: [
        { title: 'Market Research', desc: 'Suntory Pepsico Project', icon: 'search' },
        { title: 'Internal Events', desc: 'Organized company culture events', icon: 'smile' },
      ],
      achievement: '150% Increase',
      achievementDesc: 'Show 4-Marketing City audience'
    }
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: "The Valiant Marketer",
    rank: "Top 30",
    period: "12/2024",
    description: "Developed strategic plans for Dove & Klairs."
  },
  {
    title: "UNETI Startup Idea Contest",
    rank: "Top 30",
    period: "2024",
    description: "Innovative startup business modeling."
  }
];

export const ACTIVITIES: Activity[] = [
  {
    role: "Project Leader",
    organization: "CyberSchool",
    description: "Managed 30 volunteers, organized 100+ classes."
  },
  {
    role: "Member",
    organization: "FTU Photography Club",
    description: "Capturing moments & visual storytelling."
  },
  {
    role: "Member",
    organization: "TEDxHanu",
    description: "Event organization & idea spreading."
  },
  {
    role: "Content Creator",
    organization: "@bacxiu.hnian",
    description: "Personal brand building."
  }
];

export const CONTACT = {
  email: "nnquynhnhi03@gmail.com",
  phone: "0813556003",
  linkedin: "linkedin.com/in/quynhnhi",
};