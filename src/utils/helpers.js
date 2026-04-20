import { v4 as uuidv4 } from 'uuid';

// Generate a unique ID
export const generateId = () => uuidv4();

// Format date to readable string
export const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

// Get month label from date string
export const getMonthLabel = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
};

// Status color map for badges
export const STATUS_COLORS = {
  Applied:      { bg: 'bg-blue-500/20',   text: 'text-blue-400',   border: 'border-blue-500/30',   dot: 'bg-blue-400' },
  Interviewing: { bg: 'bg-amber-500/20',  text: 'text-amber-400',  border: 'border-amber-500/30',  dot: 'bg-amber-400' },
  Offer:        { bg: 'bg-emerald-500/20',text: 'text-emerald-400',border: 'border-emerald-500/30',dot: 'bg-emerald-400' },
  Rejected:     { bg: 'bg-red-500/20',    text: 'text-red-400',    border: 'border-red-500/30',    dot: 'bg-red-400' },
};

// Application statuses
export const STATUSES = ['Applied', 'Interviewing', 'Offer', 'Rejected'];

// Application platforms
export const PLATFORMS = [
  'LinkedIn', 'Indeed', 'Glassdoor', 'AngelList', 'Company Website',
  'Referral', 'Naukri', 'Internshala', 'Other',
];

// Location types
export const LOCATION_TYPES = ['Remote', 'Hybrid', 'On-site'];

// Sort applications
export const sortApplications = (apps, sortBy) => {
  const sorted = [...apps];
  switch (sortBy) {
    case 'date-desc':
      return sorted.sort((a, b) => new Date(b.appliedDate) - new Date(a.appliedDate));
    case 'date-asc':
      return sorted.sort((a, b) => new Date(a.appliedDate) - new Date(b.appliedDate));
    case 'company':
      return sorted.sort((a, b) => a.company.localeCompare(b.company));
    case 'salary-desc':
      return sorted.sort((a, b) => parseSalary(b.salaryRange) - parseSalary(a.salaryRange));
    case 'salary-asc':
      return sorted.sort((a, b) => parseSalary(a.salaryRange) - parseSalary(b.salaryRange));
    default:
      return sorted;
  }
};

// Parse salary string to number for sorting
const parseSalary = (salaryStr) => {
  if (!salaryStr) return 0;
  const match = salaryStr.match(/[\d,]+/);
  return match ? parseInt(match[0].replace(/,/g, ''), 10) : 0;
};

// Group applications by month for chart
export const groupByMonth = (apps) => {
  const monthMap = {};
  apps.forEach((app) => {
    const label = getMonthLabel(app.appliedDate);
    monthMap[label] = (monthMap[label] || 0) + 1;
  });
  return Object.entries(monthMap)
    .map(([month, count]) => ({ month, count }))
    .slice(-6);
};

// Group applications by status for pie chart
export const groupByStatus = (apps) => {
  const map = {};
  apps.forEach((app) => {
    map[app.status] = (map[app.status] || 0) + 1;
  });
  return Object.entries(map).map(([name, value]) => ({ name, value }));
};

// Extract domain from company name (rough heuristic)
export const getDomain = (company) => {
  const domainMap = {
    Google: 'google.com',
    Microsoft: 'microsoft.com',
    Amazon: 'amazon.com',
    Apple: 'apple.com',
    Meta: 'meta.com',
    Netflix: 'netflix.com',
    Spotify: 'spotify.com',
    Airbnb: 'airbnb.com',
    Stripe: 'stripe.com',
    Shopify: 'shopify.com',
    Twitter: 'twitter.com',
    LinkedIn: 'linkedin.com',
    Uber: 'uber.com',
    Lyft: 'lyft.com',
    Slack: 'slack.com',
    Notion: 'notion.so',
    Figma: 'figma.com',
    GitHub: 'github.com',
    Atlassian: 'atlassian.com',
    Salesforce: 'salesforce.com',
  };
  return domainMap[company] || `${company.toLowerCase().replace(/\s+/g, '')}.com`;
};

// Seed data — pre-loaded realistic job applications
export const SEED_APPLICATIONS = [
  {
    id: generateId(),
    company: 'Google',
    role: 'Senior Frontend Engineer',
    location: 'Remote',
    salaryRange: '$140k - $180k',
    platform: 'LinkedIn',
    status: 'Interviewing',
    appliedDate: '2026-03-10',
    interviewDate: '2026-03-25',
    notes: 'Passed phone screen. L5 level role.',
    bookmarked: true,
    domain: 'google.com',
  },
  {
    id: generateId(),
    company: 'Stripe',
    role: 'React Developer',
    location: 'Hybrid',
    salaryRange: '$130k - $160k',
    platform: 'Company Website',
    status: 'Applied',
    appliedDate: '2026-03-15',
    interviewDate: '',
    notes: 'Applied directly via careers page.',
    bookmarked: false,
    domain: 'stripe.com',
  },
  {
    id: generateId(),
    company: 'Notion',
    role: 'Product Designer',
    location: 'Remote',
    salaryRange: '$110k - $140k',
    platform: 'AngelList',
    status: 'Offer',
    appliedDate: '2026-02-20',
    interviewDate: '2026-03-05',
    notes: 'Received offer letter. Negotiating salary.',
    bookmarked: true,
    domain: 'notion.so',
  },
  {
    id: generateId(),
    company: 'Airbnb',
    role: 'Full Stack Engineer',
    location: 'On-site',
    salaryRange: '$150k - $190k',
    platform: 'Referral',
    status: 'Rejected',
    appliedDate: '2026-02-10',
    interviewDate: '2026-02-28',
    notes: 'Completed 4 rounds. Rejected at final stage.',
    bookmarked: false,
    domain: 'airbnb.com',
  },
  {
    id: generateId(),
    company: 'Spotify',
    role: 'Backend Engineer',
    location: 'Remote',
    salaryRange: '$120k - $155k',
    platform: 'LinkedIn',
    status: 'Applied',
    appliedDate: '2026-03-20',
    interviewDate: '',
    notes: 'Waiting for recruiter response.',
    bookmarked: false,
    domain: 'spotify.com',
  },
  {
    id: generateId(),
    company: 'Figma',
    role: 'Frontend Engineer',
    location: 'Hybrid',
    salaryRange: '$125k - $160k',
    platform: 'Glassdoor',
    status: 'Interviewing',
    appliedDate: '2026-03-05',
    interviewDate: '2026-03-22',
    notes: 'Technical interview scheduled.',
    bookmarked: true,
    domain: 'figma.com',
  },
  {
    id: generateId(),
    company: 'Netflix',
    role: 'Senior UI Engineer',
    location: 'On-site',
    salaryRange: '$180k - $220k',
    platform: 'Company Website',
    status: 'Applied',
    appliedDate: '2026-04-01',
    interviewDate: '',
    notes: 'Dream company! Fingers crossed.',
    bookmarked: true,
    domain: 'netflix.com',
  },
  {
    id: generateId(),
    company: 'Shopify',
    role: 'React Native Developer',
    location: 'Remote',
    salaryRange: '$115k - $145k',
    platform: 'Indeed',
    status: 'Rejected',
    appliedDate: '2026-02-25',
    interviewDate: '2026-03-10',
    notes: 'Rejected after first round.',
    bookmarked: false,
    domain: 'shopify.com',
  },
  {
    id: generateId(),
    company: 'Slack',
    role: 'Software Engineer II',
    location: 'Hybrid',
    salaryRange: '$125k - $155k',
    platform: 'LinkedIn',
    status: 'Interviewing',
    appliedDate: '2026-03-28',
    interviewDate: '2026-04-10',
    notes: 'HM round coming up.',
    bookmarked: false,
    domain: 'slack.com',
  },
  {
    id: generateId(),
    company: 'Atlassian',
    role: 'Cloud Engineer',
    location: 'Remote',
    salaryRange: '$130k - $165k',
    platform: 'Naukri',
    status: 'Offer',
    appliedDate: '2026-02-01',
    interviewDate: '2026-02-20',
    notes: 'Strong team culture. Offer valid till April 30.',
    bookmarked: true,
    domain: 'atlassian.com',
  },
];
