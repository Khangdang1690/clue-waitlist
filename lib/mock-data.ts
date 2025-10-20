export interface DataSource {
  id: string;
  name: string;
  type: 'excel' | 'csv' | 'sql' | 'api' | 'erp' | 'crm' | 'google-sheets';
  status: 'connected' | 'processing' | 'error';
  lastSync: Date;
  recordCount: number;
  tables: string[];
}

export interface KPI {
  id: string;
  name: string;
  value: number;
  unit: string;
  change: number;
  changeType: 'increase' | 'decrease';
  trend: 'up' | 'down' | 'stable';
  period: string;
}

export interface Insight {
  id: string;
  title: string;
  description: string;
  severity: 'critical' | 'warning' | 'info' | 'positive';
  category: 'finance' | 'marketing' | 'operations' | 'hr' | 'supply-chain';
  confidence: number;
  timestamp: Date;
  metrics: {
    name: string;
    value: string;
  }[];
}

export interface ActionItem {
  id: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  estimatedImpact: string;
  category: string;
  recommendedAction: string;
  assignable: boolean;
}

export interface ChartData {
  date: string;
  revenue: number;
  expenses: number;
  profit: number;
  customers: number;
}

export interface DepartmentMetric {
  department: string;
  budget: number;
  spent: number;
  efficiency: number;
}

// Mock Data Sources
export const mockDataSources: DataSource[] = [
  {
    id: '1',
    name: 'Sales Database',
    type: 'sql',
    status: 'connected',
    lastSync: new Date(Date.now() - 1000 * 60 * 5), // 5 minutes ago
    recordCount: 125430,
    tables: ['transactions', 'customers', 'products', 'sales_reps']
  },
  {
    id: '2',
    name: 'Marketing Analytics',
    type: 'google-sheets',
    status: 'connected',
    lastSync: new Date(Date.now() - 1000 * 60 * 15), // 15 minutes ago
    recordCount: 8920,
    tables: ['campaigns', 'ad_performance', 'leads', 'conversions']
  },
  {
    id: '3',
    name: 'ERP System',
    type: 'erp',
    status: 'processing',
    lastSync: new Date(Date.now() - 1000 * 60 * 60), // 1 hour ago
    recordCount: 342100,
    tables: ['inventory', 'orders', 'suppliers', 'production', 'shipping']
  },
  {
    id: '4',
    name: 'CRM Platform',
    type: 'crm',
    status: 'connected',
    lastSync: new Date(Date.now() - 1000 * 60 * 2), // 2 minutes ago
    recordCount: 45230,
    tables: ['contacts', 'deals', 'activities', 'accounts']
  },
  {
    id: '5',
    name: 'Financial Reports Q4',
    type: 'excel',
    status: 'connected',
    lastSync: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
    recordCount: 1540,
    tables: ['balance_sheet', 'income_statement', 'cash_flow']
  }
];

// Mock KPIs
export const mockKPIs: KPI[] = [
  {
    id: '1',
    name: 'Total Revenue',
    value: 2847593,
    unit: '$',
    change: 12.5,
    changeType: 'increase',
    trend: 'up',
    period: 'vs last quarter'
  },
  {
    id: '2',
    name: 'Customer Acquisition Cost',
    value: 245,
    unit: '$',
    change: -8.3,
    changeType: 'decrease',
    trend: 'down',
    period: 'vs last month'
  },
  {
    id: '3',
    name: 'Net Profit Margin',
    value: 18.4,
    unit: '%',
    change: 2.1,
    changeType: 'increase',
    trend: 'up',
    period: 'vs last quarter'
  },
  {
    id: '4',
    name: 'Active Customers',
    value: 8943,
    unit: '',
    change: 15.2,
    changeType: 'increase',
    trend: 'up',
    period: 'vs last quarter'
  },
  {
    id: '5',
    name: 'Average Order Value',
    value: 318,
    unit: '$',
    change: -3.2,
    changeType: 'decrease',
    trend: 'down',
    period: 'vs last month'
  },
  {
    id: '6',
    name: 'Operational Efficiency',
    value: 87.5,
    unit: '%',
    change: 5.4,
    changeType: 'increase',
    trend: 'up',
    period: 'vs last quarter'
  }
];

// Mock Insights
export const mockInsights: Insight[] = [
  {
    id: '1',
    title: 'Revenue Decline in Central Region',
    description: 'Analysis shows a 23% revenue decrease in the Central region over the past 6 weeks. Root cause identified as increased competitor activity and reduced marketing spend. Northern and Southern regions show healthy growth at +15% and +12% respectively.',
    severity: 'critical',
    category: 'finance',
    confidence: 94,
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
    metrics: [
      { name: 'Revenue Impact', value: '-$184,000' },
      { name: 'Time Period', value: '6 weeks' },
      { name: 'Affected Customers', value: '234' }
    ]
  },
  {
    id: '2',
    title: 'Marketing ROI Optimization Opportunity',
    description: 'Social media campaigns are delivering 3.2x ROI compared to display ads (1.1x ROI). Reallocating 40% of display ad budget to social channels could increase overall marketing efficiency by 34% and generate an additional $89,000 in revenue.',
    severity: 'warning',
    category: 'marketing',
    confidence: 89,
    timestamp: new Date(Date.now() - 1000 * 60 * 45),
    metrics: [
      { name: 'Potential Revenue Gain', value: '+$89,000' },
      { name: 'Budget Reallocation', value: '$45,000' },
      { name: 'Expected ROI', value: '2.8x' }
    ]
  },
  {
    id: '3',
    title: 'Supply Chain Bottleneck Detected',
    description: 'Warehouse processing time has increased by 42% in the past 2 weeks due to staff shortage and outdated sorting equipment. This is causing delays in 18% of orders and impacting customer satisfaction scores.',
    severity: 'warning',
    category: 'supply-chain',
    confidence: 91,
    timestamp: new Date(Date.now() - 1000 * 60 * 60),
    metrics: [
      { name: 'Delayed Orders', value: '18%' },
      { name: 'Processing Time Increase', value: '+42%' },
      { name: 'CSAT Impact', value: '-12 points' }
    ]
  },
  {
    id: '4',
    title: 'Customer Retention Improvement',
    description: 'New loyalty program launched 8 weeks ago has increased repeat purchase rate by 28%. Customer lifetime value is up 19%, and churn rate decreased from 8.3% to 5.7%.',
    severity: 'positive',
    category: 'marketing',
    confidence: 96,
    timestamp: new Date(Date.now() - 1000 * 60 * 90),
    metrics: [
      { name: 'Repeat Purchase Rate', value: '+28%' },
      { name: 'CLV Increase', value: '+19%' },
      { name: 'Churn Reduction', value: '-2.6%' }
    ]
  },
  {
    id: '5',
    title: 'Operational Cost Reduction Achieved',
    description: 'Process automation implemented in finance and operations departments has reduced manual processing time by 67% and decreased error rates by 84%. Annual cost savings projected at $234,000.',
    severity: 'positive',
    category: 'operations',
    confidence: 97,
    timestamp: new Date(Date.now() - 1000 * 60 * 120),
    metrics: [
      { name: 'Time Saved', value: '67%' },
      { name: 'Error Reduction', value: '84%' },
      { name: 'Annual Savings', value: '$234,000' }
    ]
  }
];

// Mock Action Items
export const mockActionItems: ActionItem[] = [
  {
    id: '1',
    title: 'Increase Marketing Budget in Central Region',
    description: 'Deploy targeted campaigns in Central region with focus on digital channels. Allocate additional $25,000 to competitive positioning and brand awareness.',
    priority: 'high',
    estimatedImpact: '+$147,000 revenue recovery within 8 weeks',
    category: 'Marketing',
    recommendedAction: 'Launch geo-targeted social media and search campaigns with competitive messaging. Partner with local influencers.',
    assignable: true
  },
  {
    id: '2',
    title: 'Reallocate Display Ad Budget to Social Media',
    description: 'Shift 40% of display advertising budget ($45,000) to high-performing social media channels based on ROI analysis.',
    priority: 'high',
    estimatedImpact: '+34% marketing efficiency, +$89,000 revenue',
    category: 'Marketing',
    recommendedAction: 'Gradually reduce underperforming display campaigns and scale Facebook/Instagram ads with proven creative.',
    assignable: true
  },
  {
    id: '3',
    title: 'Optimize Warehouse Operations',
    description: 'Address supply chain bottleneck by hiring 3 additional warehouse staff and upgrading sorting equipment. Implement shift optimization.',
    priority: 'high',
    estimatedImpact: 'Reduce delays by 85%, improve CSAT by 15 points',
    category: 'Operations',
    recommendedAction: 'Fast-track hiring process and initiate equipment procurement. Implement temporary overtime shifts.',
    assignable: true
  },
  {
    id: '4',
    title: 'Expand Loyalty Program to Tier 2 Customers',
    description: 'Based on success with Tier 1 customers, extend loyalty benefits to mid-tier customer segment (2,400 customers).',
    priority: 'medium',
    estimatedImpact: '+12% retention in Tier 2, +$156,000 annual revenue',
    category: 'Marketing',
    recommendedAction: 'Design differentiated rewards structure and launch pilot program with 500 customers first.',
    assignable: true
  },
  {
    id: '5',
    title: 'Scale Process Automation to Sales Department',
    description: 'Extend successful automation framework from finance/operations to sales operations, focusing on quote generation and contract management.',
    priority: 'medium',
    estimatedImpact: 'Save 280 hours/month, reduce quote errors by 75%',
    category: 'Operations',
    recommendedAction: 'Conduct workflow analysis and implement automation tools in phases starting with quote generation.',
    assignable: true
  },
  {
    id: '6',
    title: 'Review Pricing Strategy for Low-Margin Products',
    description: 'Analysis shows 23% of product SKUs operate below 10% margin. Recommend price adjustments or discontinuation.',
    priority: 'medium',
    estimatedImpact: '+4.2% overall profit margin',
    category: 'Finance',
    recommendedAction: 'Conduct competitive pricing analysis and customer sensitivity testing before implementing changes.',
    assignable: true
  }
];

// Mock Chart Data - Revenue Trends
export const mockRevenueData: ChartData[] = [
  { date: '2024-07', revenue: 2234000, expenses: 1823000, profit: 411000, customers: 7234 },
  { date: '2024-08', revenue: 2456000, expenses: 1891000, profit: 565000, customers: 7654 },
  { date: '2024-09', revenue: 2589000, expenses: 1945000, profit: 644000, customers: 8123 },
  { date: '2024-10', revenue: 2847593, expenses: 2012000, profit: 835593, customers: 8943 },
];

// Mock Department Metrics
export const mockDepartmentMetrics: DepartmentMetric[] = [
  { department: 'Marketing', budget: 450000, spent: 398000, efficiency: 88 },
  { department: 'Sales', budget: 680000, spent: 612000, efficiency: 92 },
  { department: 'Operations', budget: 820000, spent: 695000, efficiency: 87 },
  { department: 'Technology', budget: 920000, spent: 856000, efficiency: 91 },
  { department: 'HR', budget: 340000, spent: 287000, efficiency: 84 },
];

// Mock Table Relationships
export const mockTableRelationships = [
  { from: 'customers', to: 'transactions', type: 'one-to-many', key: 'customer_id' },
  { from: 'transactions', to: 'products', type: 'many-to-many', key: 'product_id' },
  { from: 'sales_reps', to: 'transactions', type: 'one-to-many', key: 'rep_id' },
  { from: 'campaigns', to: 'leads', type: 'one-to-many', key: 'campaign_id' },
  { from: 'leads', to: 'customers', type: 'many-to-one', key: 'customer_id' },
];