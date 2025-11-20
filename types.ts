export interface Job {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
  type: 'intern' | 'fulltime' | 'trainee';
  iconType: 'pill' | 'circle' | 'star' | 'blob';
  details: {
    highlights: { title: string; icon: string; desc?: string }[];
    achievement: string;
    achievementDesc?: string;
  }
}

export interface Education {
  school: string;
  major: string;
  gpa: string;
  language: string;
}

export interface Achievement {
  title: string;
  period: string;
  description: string;
  rank: string;
}

export interface Activity {
  role: string;
  organization: string;
  description?: string;
}
