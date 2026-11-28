export interface UserProfile {
  name: string;
  role: string;
  location: string;
  plan: 'PRO' | 'Free';
  memberSince: string;
  scansCount: number;
}

export interface Plot {
  id: string;
  name: string;
  variety: string;
  acres: number;
  plantedDay: number;
  totalDays: number;
  stage: string;
  harvestInDays: number;
  expectedYield: string;
  status: string;
  statusType: 'healthy' | 'watch' | 'alert';
  tone: 'banana' | 'leaf' | 'field';
}

export interface WeatherData {
  temp: string;
  condition: string;
  humidity: number;
  wind: string;
  rain: number;
  sprayWindow: string;
}

export interface MandiData {
  crop: string;
  market: string;
  price: number;
  unit: string;
  change: string;
  isPositive: boolean;
}

export interface DiagnosisData {
  disease: string;
  confidence: number;
  severity: string;
  severityType: 'alert' | 'watch' | 'healthy';
  actions: string[];
}

export interface HistoryEntry {
  id: string;
  title: string;
  subtitle: string;
  plotName?: string;
  time: string;
  dateGroup: 'Today' | 'Yesterday' | '12 Nov' | 'Older';
  type: 'diagnosis' | 'query' | 'report';
  status: string;
  statusType: 'healthy' | 'watch' | 'alert';
  tone?: 'banana' | 'leaf' | 'field' | 'disease';
}

export interface Expert {
  id: string;
  name: string;
  designation: string;
  institute: string;
  specialization: string;
  experienceYears: number;
  rating: number;
  available: boolean;
  tone: 'farmer' | 'soil' | 'field';
}

export interface StageTask {
  id: string;
  stage: string;
  title: string;
  dueDay: number;
  category: 'Fertigation' | 'Scouting' | 'Spraying' | 'Canopy';
  completed: boolean;
}

// 1. Current Farmer User
export const currentUser: UserProfile = {
  name: 'Ramesh Patel',
  role: 'Kisan Mitra',
  location: 'Rajkot, Gujarat',
  plan: 'PRO',
  memberSince: 'Jan 2026',
  scansCount: 24,
};

// 2. Banana Plots (Total 3 plots, 6.0 acres)
export const mockPlots: Plot[] = [
  {
    id: 'plot-a',
    name: 'Plot A',
    variety: 'Grand Naine',
    acres: 2.5,
    plantedDay: 62,
    totalDays: 110,
    stage: 'Vegetative',
    harvestInDays: 48,
    expectedYield: '30 t/acre',
    status: 'Healthy',
    statusType: 'healthy',
    tone: 'banana',
  },
  {
    id: 'plot-b',
    name: 'Plot B',
    variety: 'Elakki Banana',
    acres: 2.0,
    plantedDay: 41,
    totalDays: 110,
    stage: 'Early Growth',
    harvestInDays: 69,
    expectedYield: '22 t/acre',
    status: 'Leaf Spot Watch',
    statusType: 'watch',
    tone: 'leaf',
  },
  {
    id: 'plot-c',
    name: 'Plot C',
    variety: 'Robusta Banana',
    acres: 1.5,
    plantedDay: 18,
    totalDays: 110,
    stage: 'Transplanting',
    harvestInDays: 92,
    expectedYield: '28 t/acre',
    status: 'Healthy',
    statusType: 'healthy',
    tone: 'field',
  },
];

// 3. Farm Overall Health
export const mockFarmHealth = 86;

// 4. Live Weather & Spray Window
export const mockWeather: WeatherData = {
  temp: '28°C',
  condition: 'Sunny',
  humidity: 54,
  wind: '8 km/h',
  rain: 0,
  sprayWindow: '6-9 AM',
};

// 5. APMC Mandi Rates
export const mockMandi: MandiData = {
  crop: 'Banana',
  market: 'Rajkot APMC',
  price: 2150,
  unit: 'qtl',
  change: '+3.2%',
  isPositive: true,
};

// 6. AI Diagnosis
export const mockDiagnosis: DiagnosisData = {
  disease: 'Sigatoka Leaf Spot',
  confidence: 92,
  severity: 'Moderate',
  severityType: 'alert',
  actions: [
    'Spray Propiconazole 25% EC (1 ml/L)',
    'Best window Tomorrow 6-9 AM (Wind 8 km/h)',
    'Remove and burn heavily spotted lower leaves',
  ],
};

// 7. History Entries (5 records)
export const mockHistory: HistoryEntry[] = [
  {
    id: 'h-1',
    title: 'Sigatoka Leaf Spot',
    subtitle: 'Plot A • 9:41 AM',
    plotName: 'Plot A',
    time: '9:41 AM',
    dateGroup: 'Today',
    type: 'diagnosis',
    status: 'Moderate',
    statusType: 'alert',
    tone: 'disease',
  },
  {
    id: 'h-2',
    title: 'Mandi prices for banana?',
    subtitle: '8:15 AM',
    time: '8:15 AM',
    dateGroup: 'Today',
    type: 'query',
    status: 'Answered',
    statusType: 'healthy',
  },
  {
    id: 'h-3',
    title: 'Yellowing leaves',
    subtitle: 'Plot B • 4:20 PM',
    plotName: 'Plot B',
    time: '4:20 PM',
    dateGroup: 'Yesterday',
    type: 'diagnosis',
    status: 'Watch',
    statusType: 'watch',
    tone: 'leaf',
  },
  {
    id: 'h-4',
    title: 'Pseudostem weevil check',
    subtitle: 'Plot A • 11:05 AM',
    plotName: 'Plot A',
    time: '11:05 AM',
    dateGroup: 'Yesterday',
    type: 'diagnosis',
    status: 'Resolved',
    statusType: 'healthy',
    tone: 'banana',
  },
  {
    id: 'h-5',
    title: 'Panama wilt query',
    subtitle: '12 Nov',
    time: '12 Nov',
    dateGroup: '12 Nov',
    type: 'query',
    status: 'Resolved',
    statusType: 'healthy',
  },
];

// 8. Agricultural Experts (3 scientists)
export const mockExperts: Expert[] = [
  {
    id: 'exp-1',
    name: 'Dr. Arvind Kumar',
    designation: 'Senior Banana Pathologist',
    institute: 'ICAR - National Research Centre for Banana (NRCB)',
    specialization: 'Fungal & Bacterial Foliar Pathogens',
    experienceYears: 14,
    rating: 4.9,
    available: true,
    tone: 'farmer',
  },
  {
    id: 'exp-2',
    name: 'Dr. Sunita Meena',
    designation: 'Plant Nutrition & Soil Specialist',
    institute: 'Krishi Vigyan Kendra (KVK), Rajkot',
    specialization: 'Potassium & Micronutrient Deficiencies',
    experienceYears: 9,
    rating: 4.8,
    available: true,
    tone: 'soil',
  },
  {
    id: 'exp-3',
    name: 'Er. Rajesh Varma',
    designation: 'Precision Drip & Canopy Engineer',
    institute: 'Anand Agricultural University (AAU)',
    specialization: 'Sucker Pruning & High-Density Fertigation',
    experienceYears: 12,
    rating: 4.9,
    available: false,
    tone: 'field',
  },
];

// 9. Tasks per Growth Stage
export const mockTasksByStage: Record<string, StageTask[]> = {
  Vegetative: [
    {
      id: 'task-1',
      stage: 'Vegetative',
      title: 'Apply 2nd dose of Urea (55g) + MOP (75g) per plant',
      dueDay: 65,
      category: 'Fertigation',
      completed: true,
    },
    {
      id: 'task-2',
      stage: 'Vegetative',
      title: 'Inspect lower 3rd and 4th leaves for Sigatoka streaks',
      dueDay: 68,
      category: 'Scouting',
      completed: false,
    },
    {
      id: 'task-3',
      stage: 'Vegetative',
      title: 'Remove surplus side suckers; retain only mother plant',
      dueDay: 70,
      category: 'Canopy',
      completed: false,
    },
  ],
  'Early Growth': [
    {
      id: 'task-4',
      stage: 'Early Growth',
      title: 'Soil application of Neem cake (250g/plant) for nematode control',
      dueDay: 45,
      category: 'Fertigation',
      completed: true,
    },
    {
      id: 'task-5',
      stage: 'Early Growth',
      title: 'Maintain optimum soil moisture (40-45% field capacity)',
      dueDay: 48,
      category: 'Spraying',
      completed: true,
    },
  ],
  Transplanting: [
    {
      id: 'task-6',
      stage: 'Transplanting',
      title: 'Root dip suckers in Carbendazim 0.1% for 15 mins before planting',
      dueDay: 20,
      category: 'Spraying',
      completed: true,
    },
  ],
  Flowering: [
    {
      id: 'task-7',
      stage: 'Flowering',
      title: 'Denavelling: remove male bud after completion of female fingers',
      dueDay: 95,
      category: 'Canopy',
      completed: false,
    },
  ],
  Harvest: [
    {
      id: 'task-8',
      stage: 'Harvest',
      title: 'Pre-harvest bunch sleeving with blue polyethylene bags',
      dueDay: 108,
      category: 'Canopy',
      completed: false,
    },
  ],
};
