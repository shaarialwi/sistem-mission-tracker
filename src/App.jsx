import React, { useState, useEffect, useMemo } from 'react';
import {
  LayoutDashboard,
  FolderKanban,
  Plus,
  Search,
  Filter,
  ShieldCheck,
  User,
  CheckCircle2,
  Lock,
  Unlock,
  DollarSign,
  TrendingUp,
  PieChart,
  BarChart3,
  Trash2,
  Edit3,
  ChevronRight,
  ArrowLeft,
  RotateCcw,
  Calendar,
  Building2,
  Layers,
  Receipt,
  FileSpreadsheet,
  X,
  SlidersHorizontal,
  Compass,
  Award,
  CheckSquare,
  GitCommitHorizontal,
  Flag,
  Sparkles,
  FileCheck2,
  Sparkles,
  BadgeDollarSign,
  Coins,
} from 'lucide-react';

// ============================================================================
// MRANTI SISTEM PLAYBOOK CONSTANTS & GOVERNANCE ROLES
// ============================================================================

const USERS = [
  {
    id: 'u1',
    name: 'Dato’ Dr. Amirul Hakim',
    role: 'Admin',
    sistemRole: 'Steering Committee / Head of Mission',
    layer: 'Governance & Gate Authority',
    department: 'MRANTI · SISTEM Secretariat',
    avatar: 'AH',
  },
  {
    id: 'u2',
    name: 'Nurul Aina Zulkifli',
    role: 'PilotLead',
    sistemRole: 'Pilot Design Lead (Working Group)',
    layer: 'Working Group · MRANTI',
    department: 'MRANTI · Mission Orchestration',
    avatar: 'NA',
  },
  {
    id: 'u3',
    name: 'Dr. Kelvin Tan',
    role: 'EvidenceLead',
    sistemRole: 'Evidence & Measurement Lead',
    layer: 'Working Group · MRANTI',
    department: 'MRANTI · Impact & Validation',
    avatar: 'KT',
  },
  {
    id: 'u4',
    name: 'Mei Ling Chong',
    role: 'AnchorRep',
    sistemRole: 'Pod Delivery / Anchor Rep',
    layer: 'Delivery Layer · Industry Anchor',
    department: 'Sunway Healthcare & BioTech Anchor',
    avatar: 'MC',
  },
];

const MISSION_TRACKS = {
  NMI: {
    code: 'NMI',
    name: 'National Mission Initiative',
    badge: 'bg-blue-50 text-blue-800 border-blue-200',
    dot: 'bg-blue-600',
    ownerLabel: 'Ministry (Mission Owner)',
    driverLabel: 'Private Sector (Mission Driver)',
    orchestrator: 'MRANTI (Orchestrator)',
  },
  IMI: {
    code: 'IMI',
    name: 'Industry Mission Initiative',
    badge: 'bg-teal-50 text-teal-800 border-teal-200',
    dot: 'bg-teal-600',
    ownerLabel: 'Industry Anchor (Mission Owner)',
    driverLabel: 'Ministry (Mission Enabler)',
    orchestrator: 'MRANTI (Orchestrator)',
  },
};

const SISTEM_STAGES = [
  {
    step: 1,
    code: 'S1',
    gate: 'SG1',
    label: 'S1 · Challenge Definition',
    shortLabel: 'Challenge Def.',
    gateTitle: 'SG1: Problem & Mandate Alignment',
    nmiDesc: 'National Challenge framed with lead Ministry',
    imiDesc: 'Industry Challenge framed with Industry Anchor',
    color: 'bg-slate-100 text-slate-700 border-slate-200',
    dot: 'bg-slate-500',
  },
  {
    step: 2,
    code: 'S2',
    gate: 'SG2',
    label: 'S2 · Mission Activation',
    shortLabel: 'Mission Activation',
    gateTitle: 'SG2: Mission Charter & Headline KPI Approval',
    nmiDesc: 'Ministry-led Mission Charter & Baseline-to-Target KPI',
    imiDesc: 'Ministry-endorsed Mission Charter & Headline KPI',
    color: 'bg-sky-50 text-sky-700 border-sky-200',
    dot: 'bg-sky-500',
  },
  {
    step: 3,
    code: 'S3',
    gate: 'SG3',
    label: 'S3 · Anchor & Consortium',
    shortLabel: 'Anchor & Consortium',
    gateTitle: 'SG3: Anchor Commitment & Co-Investment Lock',
    nmiDesc: 'Private Sector Anchor onboarding & commitment ledger',
    imiDesc: 'Industry Consortium & Ministry enabler pact',
    color: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    dot: 'bg-indigo-600',
  },
  {
    step: 4,
    code: 'S4',
    gate: 'SG4',
    label: 'S4 · Innovation Pipeline',
    shortLabel: 'Innovation Pipeline',
    gateTitle: 'SG4: Pod Design & Sandbox Readiness',
    nmiDesc: 'Curated R&D / tech solutions structured into Pods',
    imiDesc: 'Solution scouting & Pod hypothesis architecture',
    color: 'bg-violet-50 text-violet-700 border-violet-200',
    dot: 'bg-violet-600',
  },
  {
    step: 5,
    code: 'S5',
    gate: 'SG5',
    label: 'S5 · Sandbox & Validate',
    shortLabel: 'Sandbox & Validate',
    gateTitle: 'SG5: Real-World Evidence & Regulatory Sign-off',
    nmiDesc: 'National Testbed / Sandbox execution & evidence audit',
    imiDesc: 'Industry Sandbox pilot & commercial viability proof',
    color: 'bg-amber-50 text-amber-800 border-amber-200',
    dot: 'bg-amber-500',
  },
  {
    step: 6,
    code: 'S6',
    gate: 'SG6',
    label: 'S6 · Commercialise & Scale',
    shortLabel: 'Commercialise & Scale',
    gateTitle: 'SG6: Scale-Up & Institutionalisation Gate',
    nmiDesc: 'National adoption, procurement & sector replication',
    imiDesc: 'Market rollout, export & cross-industry scaling',
    color: 'bg-teal-50 text-teal-800 border-teal-200',
    dot: 'bg-teal-600',
  },
  {
    step: 7,
    code: 'CLOSED',
    gate: 'DONE',
    label: 'Closed · Institutionalised',
    shortLabel: 'Closed',
    gateTitle: 'Mission Completed & Institutionalised',
    nmiDesc: 'Transitioned to BAU Ministry / National program',
    imiDesc: 'Transitioned to commercial industry operations',
    color: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    dot: 'bg-emerald-600',
  },
];

const POD_STATUSES = ['Scoping', 'Sandbox Active', 'Evidence Review', 'Validated'];

const EXPENSE_CATEGORIES = [
  'Sandbox & Testbed',
  'R&D / Tech Transfer',
  'Anchor Co-Investment',
  'Clinical / Field Ops',
  'Commercialisation',
];

const FUNDING_SOURCES = ['MRANTI / Public Grant', 'Anchor Private Co-Investment'];

const REVENUE_STREAMS = [
  'Anchor Off-Take / Procurement',
  'Commercial Licensing & Royalties',
  'Pilot Service & SaaS Fees',
  'Export / B2B Sales',
];

const INITIAL_MISSIONS = [
  {
    id: 'MSN-NMI-01',
    name: 'Healthy Ageing & Longevity Mission',
    track: 'NMI',
    missionOwnerEntity: 'Ministry of Health (MOH)',
    missionDriverOrEnabler: 'Sunway Healthcare, KPJ & ElderTech Consortium',
    leadUserId: 'u2', // Pilot Design Lead
    anchorRepId: 'u4', // Mei Ling Chong
    startDate: '2026-01-10',
    targetEndDate: '2026-12-31',
    closedDate: null,
    budget: 2400000,
    stage: 'S5 · Sandbox & Validate',
    headlineMetric: {
      indicator: 'Pre-frailty prevalence among adults aged 60+',
      baseline: '60% Baseline (2025)',
      current: '54% Interim Sandbox Cohort',
      target: '<50% Target by 2030',
      progressPct: 60,
    },
    description:
      'Transforming Malaysia’s readiness for an aged nation by deploying preventive genomics, community screening, and connected home-care Pods across public-private sandboxes.',
    gateLog: [
      { gate: 'SG1', decision: 'Approved', date: '2026-01-18', approver: 'Dato’ Dr. Amirul Hakim', notes: 'Aligned with National Ageing Blueprint & MOH preventive care mandate.' },
      { gate: 'SG2', decision: 'Approved', date: '2026-02-05', approver: 'Dato’ Dr. Amirul Hakim', notes: 'Mission Charter signed; Headline KPI set to reduce pre-frailty from 60% to <50%.' },
      { gate: 'SG3', decision: 'Approved', date: '2026-02-24', approver: 'Dato’ Dr. Amirul Hakim', notes: '3 Private Anchors committed RM 1.1M in matched co-investment.' },
      { gate: 'SG4', decision: 'Approved', date: '2026-03-15', approver: 'Dato’ Dr. Amirul Hakim', notes: '5 Ageing Care Pods cleared for National Technology & Innovation Sandbox (NTIS).' },
    ],
    pods: [
      {
        id: 'POD-101',
        title: 'Pod 1: Community-Empowered Screening',
        hypothesis: 'Mobile point-of-care frailty & cognitive screening in 25 community hubs detects pre-frailty 18 months earlier.',
        leadPartner: 'Sunway Healthcare & Local Councils',
        status: 'Validated',
        progress: 100,
        estCost: 420000,
        actualCost: 398000,
        targetRevenue: 650000,
        actualRevenue: 520000,
        evidenceVerified: true,
        verifiedBy: 'Dr. Kelvin Tan',
      },
      {
        id: 'POD-102',
        title: 'Pod 2: Preventive Genomics & Biomarkers',
        hypothesis: 'Localized polygenic & metabolic risk profiling enables targeted nutrition and sarcopenia prevention.',
        leadPartner: 'Malaysian Genomics Resource Centre',
        status: 'Evidence Review',
        progress: 85,
        estCost: 580000,
        actualCost: 540000,
        targetRevenue: 850000,
        actualRevenue: 310000,
        evidenceVerified: false,
        verifiedBy: null,
      },
      {
        id: 'POD-103',
        title: 'Pod 3: Post-Discharge Remote Monitoring',
        hypothesis: 'IoT wearables + tele-rehab reduce 30-day geriatric hospital readmissions by 28%.',
        leadPartner: 'KPJ & MedTech Sandbox Cohort',
        status: 'Sandbox Active',
        progress: 70,
        estCost: 480000,
        actualCost: 365000,
        targetRevenue: 720000,
        actualRevenue: 245000,
        evidenceVerified: false,
        verifiedBy: null,
      },
      {
        id: 'POD-104',
        title: 'Pod 4: Targeted Clinical Risk Stratification',
        hypothesis: 'AI triage embedded in Klinik Kesihatan EHR identifies high-risk elderly cohorts automatically.',
        leadPartner: 'MOH Digital Health & MIMOS',
        status: 'Sandbox Active',
        progress: 55,
        estCost: 390000,
        actualCost: 245000,
        targetRevenue: 450000,
        actualRevenue: 90000,
        evidenceVerified: false,
        verifiedBy: null,
      },
      {
        id: 'POD-105',
        title: 'Pod 5: Community & Home-Based Care Network',
        hypothesis: 'Certified gig-caregiver dispatch platform lowers long-term institutional care burden by 35%.',
        leadPartner: 'Homage Malaysia & Social Welfare',
        status: 'Scoping',
        progress: 30,
        estCost: 330000,
        actualCost: 95000,
        targetRevenue: 400000,
        actualRevenue: 0,
        evidenceVerified: false,
        verifiedBy: null,
      },
    ],
    expenses: [
      { id: 'EXP-11', description: 'NTIS Clinical Sandbox Regulatory & Ethics Setup', category: 'Sandbox & Testbed', fundingSource: 'MRANTI / Public Grant', date: '2026-03-18', amount: 110000, podId: 'POD-101' },
      { id: 'EXP-12', description: 'Sequencing Reagents & Biobank Lab Co-Fund', category: 'Anchor Co-Investment', fundingSource: 'Anchor Private Co-Investment', date: '2026-04-04', amount: 145000, podId: 'POD-102' },
      { id: 'EXP-13', description: 'BLE Vital-Sign Sensor Kits (1,200 Units)', category: 'Clinical / Field Ops', fundingSource: 'Anchor Private Co-Investment', date: '2026-04-22', amount: 88000, podId: 'POD-103' },
    ],
    revenues: [
      { id: 'REV-11', title: 'Municipal Screening Package Off-Take (15 Hubs)', stream: 'Anchor Off-Take / Procurement', date: '2026-04-10', amount: 520000, podId: 'POD-101' },
      { id: 'REV-12', title: 'Wellness Clinic Polygenic Panel Licensing', stream: 'Commercial Licensing & Royalties', date: '2026-04-25', amount: 310000, podId: 'POD-102' },
      { id: 'REV-13', title: 'Private Hospital Tele-Rehab SaaS Subscription', stream: 'Pilot Service & SaaS Fees', date: '2026-05-04', amount: 245000, podId: 'POD-103' },
      { id: 'REV-14', title: 'Clinical Triage API Pilot Fee', stream: 'Pilot Service & SaaS Fees', date: '2026-05-11', amount: 90000, podId: 'POD-104' },
    ],
  },
  {
    id: 'MSN-IMI-02',
    name: 'Smart E&E Autonomous Logistics & Robotics',
    track: 'IMI',
    missionOwnerEntity: 'Penang E&E Automation Consortium (Industry Anchor)',
    missionDriverOrEnabler: 'MITI & MIDA (Ministry Enabler)',
    leadUserId: 'u4', // Anchor Rep
    anchorRepId: 'u4',
    startDate: '2026-02-01',
    targetEndDate: '2026-11-30',
    closedDate: null,
    budget: 1850000,
    stage: 'S4 · Innovation Pipeline',
    headlineMetric: {
      indicator: 'Intralogistics cycle time & local AMR vendor content',
      baseline: '18% Local AMR Content (2025)',
      current: '31% Prototype Integration',
      target: '55% Local Content & -35% Cycle Time',
      progressPct: 42,
    },
    description:
      'Industry-led mission accelerating Malaysian-made Autonomous Mobile Robots (AMRs) and 5G private network orchestration inside semiconductor OSAT cleanrooms.',
    gateLog: [
      { gate: 'SG1', decision: 'Approved', date: '2026-02-08', approver: 'Dato’ Dr. Amirul Hakim', notes: 'Industry bottleneck validated by 6 Penang OSAT anchors.' },
      { gate: 'SG2', decision: 'Approved', date: '2026-02-26', approver: 'Dato’ Dr. Amirul Hakim', notes: 'MITI endorsed IMI charter with fast-track industrial testbed incentives.' },
      { gate: 'SG3', decision: 'Conditional', date: '2026-03-19', approver: 'Dato’ Dr. Amirul Hakim', notes: 'Approved pending final IP-sharing schedule between Anchor and 2 local robotics startups.' },
    ],
    pods: [
      {
        id: 'POD-201',
        title: 'Pod A: Cleanroom AMR Fleet Orchestration',
        hypothesis: 'Unified VDA-5050 fleet manager interoperates across multi-vendor AMRs in Class-1000 fab floors.',
        leadPartner: 'DF Automation & Greatech',
        status: 'Sandbox Active',
        progress: 65,
        estCost: 750000,
        actualCost: 490000,
        targetRevenue: 1350000,
        actualRevenue: 680000,
        evidenceVerified: false,
        verifiedBy: null,
      },
      {
        id: 'POD-202',
        title: 'Pod B: Private 5G Ultra-Low Latency Telemetry',
        hypothesis: 'Sub-10ms 5G slicing eliminates Wi-Fi handover drops for wafer transport robots.',
        leadPartner: 'DNB & Industrial Telco Partner',
        status: 'Scoping',
        progress: 35,
        estCost: 520000,
        actualCost: 180000,
        targetRevenue: 780000,
        actualRevenue: 150000,
        evidenceVerified: false,
        verifiedBy: null,
      },
    ],
    expenses: [
      { id: 'EXP-21', description: 'Cleanroom Testbed Bay Retrofit', category: 'Anchor Co-Investment', fundingSource: 'Anchor Private Co-Investment', date: '2026-03-28', amount: 160000, podId: 'POD-201' },
      { id: 'EXP-22', description: 'MRANTI Prototyping & R&D Matching Grant', category: 'R&D / Tech Transfer', fundingSource: 'MRANTI / Public Grant', date: '2026-04-10', amount: 120000, podId: 'POD-201' },
    ],
    revenues: [
      { id: 'REV-21', title: 'OSAT Anchor Fleet Orchestration License & Units', stream: 'Anchor Off-Take / Procurement', date: '2026-04-19', amount: 680000, podId: 'POD-201' },
      { id: 'REV-22', title: 'Industrial 5G Telemetry Trial Contract', stream: 'Pilot Service & SaaS Fees', date: '2026-05-02', amount: 150000, podId: 'POD-202' },
    ],
  },
  {
    id: 'MSN-NMI-03',
    name: 'Precision Agri-Tech & Food Security Mission',
    track: 'NMI',
    missionOwnerEntity: 'Ministry of Agriculture & Food Security (KPKM)',
    missionDriverOrEnabler: 'Sime Darby Plantation & AgriTech Startups',
    leadUserId: 'u2',
    anchorRepId: 'u4',
    startDate: '2025-09-01',
    targetEndDate: '2026-04-30',
    closedDate: '2026-04-28',
    budget: 1300000,
    stage: 'Closed · Institutionalised',
    headlineMetric: {
      indicator: 'Paddy yield per hectare & fertilizer input efficiency',
      baseline: '4.2 MT/ha Baseline',
      current: '5.6 MT/ha Institutionalised',
      target: '5.5 MT/ha (+30% Yield)',
      progressPct: 100,
    },
    description:
      'Deployed drone variable-rate spraying, soil IoT telemetry, and AI weather advisory across 12,000 hectares in Kedah and Perak, now institutionalised into national granary operations.',
    gateLog: [
      { gate: 'SG1', decision: 'Approved', date: '2025-09-10', approver: 'Dato’ Dr. Amirul Hakim', notes: 'National rice self-sufficiency mandate.' },
      { gate: 'SG2', decision: 'Approved', date: '2025-09-25', approver: 'Dato’ Dr. Amirul Hakim', notes: 'KPKM Mission Charter signed.' },
      { gate: 'SG3', decision: 'Approved', date: '2025-10-14', approver: 'Dato’ Dr. Amirul Hakim', notes: 'Anchor consortium committed.' },
      { gate: 'SG4', decision: 'Approved', date: '2025-11-05', approver: 'Dato’ Dr. Amirul Hakim', notes: '2 field Pods launched.' },
      { gate: 'SG5', decision: 'Approved', date: '2026-02-20', approver: 'Dato’ Dr. Amirul Hakim', notes: 'Harvest audit confirmed 5.6 MT/ha (+33%).' },
      { gate: 'SG6', decision: 'Approved', date: '2026-04-28', approver: 'Dato’ Dr. Amirul Hakim', notes: 'Handed over to MADA & KPKM for nationwide scale-up.' },
    ],
    pods: [
      {
        id: 'POD-301',
        title: 'Pod 1: Autonomous Drone Variable Spraying',
        hypothesis: 'Multispectral NDVI mapping cuts chemical input cost by 24% while boosting panicle fill.',
        leadPartner: 'Poladrone & MADA',
        status: 'Validated',
        progress: 100,
        estCost: 620000,
        actualCost: 605000,
        targetRevenue: 1100000,
        actualRevenue: 1280000,
        evidenceVerified: true,
        verifiedBy: 'Dr. Kelvin Tan',
      },
      {
        id: 'POD-302',
        title: 'Pod 2: Granary Soil Moisture & Salinity Grid',
        hypothesis: 'LoRaWAN solar sensors optimize irrigation scheduling across 400 smallholder plots.',
        leadPartner: 'UM & AgroIoT Sdn Bhd',
        status: 'Validated',
        progress: 100,
        estCost: 480000,
        actualCost: 465000,
        targetRevenue: 750000,
        actualRevenue: 810000,
        evidenceVerified: true,
        verifiedBy: 'Dr. Kelvin Tan',
      },
    ],
    expenses: [
      { id: 'EXP-31', description: 'Commercial Scale-Up Playbook & MADA Handover', category: 'Commercialisation', fundingSource: 'MRANTI / Public Grant', date: '2026-04-15', amount: 95000, podId: 'POD-301' },
      { id: 'EXP-32', description: 'Anchor Field Agronomy Co-Investment', category: 'Anchor Co-Investment', fundingSource: 'Anchor Private Co-Investment', date: '2026-01-20', amount: 85000, podId: 'POD-302' },
    ],
    revenues: [
      { id: 'REV-31', title: 'MADA & Estate Drone Spraying Service Contracts', stream: 'Anchor Off-Take / Procurement', date: '2026-03-12', amount: 920000, podId: 'POD-301' },
      { id: 'REV-32', title: 'ASEAN Regional Agri-Drone Export Order', stream: 'Export / B2B Sales', date: '2026-04-18', amount: 360000, podId: 'POD-301' },
      { id: 'REV-33', title: 'LoRaWAN Granary Telemetry Annual Subscriptions', stream: 'Pilot Service & SaaS Fees', date: '2026-04-22', amount: 810000, podId: 'POD-302' },
    ],
  },
];

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-MY', {
    style: 'currency',
    currency: 'MYR',
    maximumFractionDigits: 0,
  }).format(amount || 0);
};

const getStageInfo = (stageLabel) => {
  return SISTEM_STAGES.find((s) => s.label === stageLabel) || SISTEM_STAGES[0];
};

const calculateMissionFinancials = (mission) => {
  const podsActualSum = (mission.pods || []).reduce((acc, pod) => acc + (Number(pod.actualCost) || 0), 0);
  const podsEstSum = (mission.pods || []).reduce((acc, pod) => acc + (Number(pod.estCost) || 0), 0);
  const podsTargetRevenueSum = (mission.pods || []).reduce((acc, pod) => acc + (Number(pod.targetRevenue) || 0), 0);
  const podsActualRevenueSum = (mission.pods || []).reduce((acc, pod) => acc + (Number(pod.actualRevenue) || 0), 0);
  const missionWideRevenuesSum = (mission.revenues || [])
    .filter((r) => !r.podId)
    .reduce((acc, r) => acc + (Number(r.amount) || 0), 0);
  const totalRevenue = podsActualRevenueSum + missionWideRevenuesSum;

  const expensesSum = (mission.expenses || []).reduce((acc, exp) => acc + (Number(exp.amount) || 0), 0);

  const publicGrantExpenses = (mission.expenses || [])
    .filter((e) => e.fundingSource === 'MRANTI / Public Grant')
    .reduce((acc, e) => acc + (Number(e.amount) || 0), 0);

  const anchorCoInvestExpenses = (mission.expenses || [])
    .filter((e) => e.fundingSource === 'Anchor Private Co-Investment')
    .reduce((acc, e) => acc + (Number(e.amount) || 0), 0);

  const totalActualCost = podsActualSum + expensesSum;
  const remainingBudget = (Number(mission.budget) || 0) - totalActualCost;
  const netCommercialReturn = totalRevenue - totalActualCost;
  const utilizationPct = mission.budget > 0 ? Math.round((totalActualCost / mission.budget) * 100) : 0;

  const avgProgress =
    mission.pods && mission.pods.length > 0
      ? Math.round(mission.pods.reduce((acc, pod) => acc + (Number(pod.progress) || 0), 0) / mission.pods.length)
      : mission.stage === 'Closed · Institutionalised'
      ? 100
      : 0;

  const validatedPodsCount = (mission.pods || []).filter((p) => p.evidenceVerified).length;

  return {
    podsActualSum,
    podsEstSum,
    podsTargetRevenueSum,
    podsActualRevenueSum,
    missionWideRevenuesSum,
    totalRevenue,
    netCommercialReturn,
    expensesSum,
    publicGrantExpenses,
    anchorCoInvestExpenses,
    totalActualCost,
    remainingBudget,
    utilizationPct,
    avgProgress,
    validatedPodsCount,
  };
};

// ============================================================================
// REUSABLE BADGES & DIALOGS
// ============================================================================

const TrackBadge = ({ track }) => {
  const cfg = MISSION_TRACKS[track] || MISSION_TRACKS.NMI;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[11px] font-bold tracking-wide border ${cfg.badge}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
      {cfg.code} · {track === 'NMI' ? 'Gov-Led' : 'Industry-Led'}
    </span>
  );
};

const StageBadge = ({ stage }) => {
  const cfg = getStageInfo(stage);
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${cfg.color}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
      {cfg.label}
    </span>
  );
};

const ConfirmDialog = ({ isOpen, title, message, confirmLabel = 'Confirm', confirmTone = 'indigo', onConfirm, onCancel }) => {
  if (!isOpen) return null;
  const btnColors = {
    indigo: 'bg-indigo-600 hover:bg-indigo-700 text-white',
    danger: 'bg-rose-600 hover:bg-rose-700 text-white',
    emerald: 'bg-emerald-600 hover:bg-emerald-700 text-white',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 max-w-md w-full p-6 animate-in fade-in zoom-in-95 duration-150">
        <h3 className="text-lg font-bold text-slate-900">{title}</h3>
        <p className="text-sm text-slate-600 mt-2 leading-relaxed">{message}</p>
        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onCancel}
            className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className={`px-4 py-2 text-sm font-semibold rounded-xl transition-colors shadow-xs ${btnColors[confirmTone] || btnColors.indigo}`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  const [missions, setMissions] = useState(() => {
    try {
      const saved = localStorage.getItem('mranti_sistem_missions_v3');
      return saved ? JSON.parse(saved) : INITIAL_MISSIONS;
    } catch {
      return INITIAL_MISSIONS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('mranti_sistem_missions_v3', JSON.stringify(missions));
    } catch (e) {
      console.error('Failed to persist missions', e);
    }
  }, [missions]);

  // Active SISTEM Governance User Switcher
  const [currentUserId, setCurrentUserId] = useState('u1');
  const currentUser = useMemo(() => USERS.find((u) => u.id === currentUserId) || USERS[0], [currentUserId]);

  const isSteeringAdmin = currentUser.role === 'Admin';
  const isPilotLead = currentUser.role === 'PilotLead';
  const isEvidenceLead = currentUser.role === 'EvidenceLead';
  const isAnchorRep = currentUser.role === 'AnchorRep';

  // Navigation & View State
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' | 'missions' | 'detail'
  const [selectedMissionId, setSelectedMissionId] = useState(null);
  const [detailSubTab, setDetailSubTab] = useState('pods'); // 'pods' | 'costs' | 'revenues' | 'report'

  // Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [trackFilter, setTrackFilter] = useState('All'); // 'All' | 'NMI' | 'IMI'
  const [stageFilter, setStageFilter] = useState('All');
  const [onlyMyMissions, setOnlyMyMissions] = useState(false);

  // Modal & Toast States
  const [isMissionModalOpen, setIsMissionModalOpen] = useState(false);
  const [editingMission, setEditingMission] = useState(null);
  const [confirmModal, setConfirmModal] = useState({ isOpen: false });
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const selectedMission = useMemo(
    () => missions.find((m) => m.id === selectedMissionId) || null,
    [missions, selectedMissionId]
  );

  // Role-based Permission Rules (aligned with SISTEM Playbook)
  const canEditMission = (mission) => {
    if (!mission) return false;
    if (isSteeringAdmin) return true;
    if (mission.stage === 'Closed · Institutionalised') return false;
    if (isPilotLead || isEvidenceLead) return true;
    if (isAnchorRep) {
      return mission.leadUserId === currentUser.id || mission.anchorRepId === currentUser.id;
    }
    return false;
  };

  const canApproveGate = () => isSteeringAdmin;

  const canVerifyEvidence = () => isSteeringAdmin || isEvidenceLead;

  const canCloseMission = (mission) => {
    if (!mission || mission.stage === 'Closed · Institutionalised') return false;
    return isSteeringAdmin || isPilotLead || mission.leadUserId === currentUser.id || mission.anchorRepId === currentUser.id;
  };

  // Filtered Missions
  const filteredMissions = useMemo(() => {
    return missions.filter((m) => {
      if (onlyMyMissions && m.leadUserId !== currentUser.id && m.anchorRepId !== currentUser.id) return false;
      if (trackFilter !== 'All' && m.track !== trackFilter) return false;
      if (stageFilter !== 'All' && m.stage !== stageFilter) return false;
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const match =
          m.name.toLowerCase().includes(q) ||
          m.id.toLowerCase().includes(q) ||
          m.missionOwnerEntity.toLowerCase().includes(q) ||
          m.missionDriverOrEnabler.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });
  }, [missions, onlyMyMissions, currentUser.id, trackFilter, stageFilter, searchQuery]);

  // Portfolio-wide KPI Metrics
  const portfolioStats = useMemo(() => {
    const scope = onlyMyMissions
      ? missions.filter((m) => m.leadUserId === currentUser.id || m.anchorRepId === currentUser.id)
      : missions;

    let totalBudget = 0;
    let totalSpend = 0;
    let totalRevenue = 0;
    let totalPublicGrant = 0;
    let totalAnchorCoInvest = 0;
    let nmiCount = 0;
    let imiCount = 0;
    let totalPods = 0;
    let validatedPods = 0;
    let closedCount = 0;

    scope.forEach((m) => {
      const fin = calculateMissionFinancials(m);
      totalBudget += Number(m.budget) || 0;
      totalSpend += fin.totalActualCost;
      totalRevenue += fin.totalRevenue;
      totalPublicGrant += fin.publicGrantExpenses;
      totalAnchorCoInvest += fin.anchorCoInvestExpenses;
      if (m.track === 'NMI') nmiCount++;
      else imiCount++;
      totalPods += (m.pods || []).length;
      validatedPods += fin.validatedPodsCount;
      if (m.stage === 'Closed · Institutionalised') closedCount++;
    });

    const utilization = totalBudget > 0 ? Math.round((totalSpend / totalBudget) * 100) : 0;

    return {
      totalMissions: scope.length,
      nmiCount,
      imiCount,
      closedCount,
      activeCount: scope.length - closedCount,
      totalPods,
      validatedPods,
      totalBudget,
      totalSpend,
      totalRevenue,
      netCommercialReturn: totalRevenue - totalSpend,
      totalPublicGrant,
      totalAnchorCoInvest,
      remaining: totalBudget - totalSpend,
      utilization,
      scopeMissions: scope,
    };
  }, [missions, onlyMyMissions, currentUser.id]);

  // ============================================================================
  // CRUD & STAGE-GATE HANDLERS
  // ============================================================================

  const handleSaveMission = (formData) => {
    if (editingMission) {
      setMissions((prev) =>
        prev.map((m) => (m.id === editingMission.id ? { ...m, ...formData } : m))
      );
      showToast(`Updated mission "${formData.name}"`);
    } else {
      const prefix = formData.track === 'NMI' ? 'MSN-NMI' : 'MSN-IMI';
      const newMission = {
        ...formData,
        id: `${prefix}-${Math.floor(10 + Math.random() * 89)}`,
        closedDate: formData.stage === 'Closed · Institutionalised' ? new Date().toISOString().split('T')[0] : null,
        gateLog: [
          {
            gate: 'SG1',
            decision: 'Approved',
            date: new Date().toISOString().split('T')[0],
            approver: currentUser.name,
            notes: `Initial ${formData.track} challenge mandate logged into SISTEM tracker.`,
          },
        ],
        pods: [],
        expenses: [],
        revenues: [],
      };
      setMissions((prev) => [newMission, ...prev]);
      showToast(`Created ${formData.track} Mission "${newMission.name}"`);
    }
    setIsMissionModalOpen(false);
    setEditingMission(null);
  };

  const handleStageChange = (missionId, newStage, gateDecisionNotes = null) => {
    const target = missions.find((m) => m.id === missionId);
    if (!target) return;

    if (newStage === 'Closed · Institutionalised') {
      setConfirmModal({
        isOpen: true,
        title: 'Close & Institutionalise Mission?',
        message: `Closing "${target.name}" marks the mission as completed and institutionalised. All Pods and Cost Ledgers will be locked unless reopened by the Steering Committee.`,
        confirmLabel: 'Close & Institutionalise',
        confirmTone: 'emerald',
        onCancel: () => setConfirmModal({ isOpen: false }),
        onConfirm: () => {
          setMissions((prev) =>
            prev.map((m) => {
              if (m.id !== missionId) return m;
              const nextLog = gateDecisionNotes
                ? [
                    ...(m.gateLog || []),
                    {
                      gate: 'SG6',
                      decision: 'Approved',
                      date: new Date().toISOString().split('T')[0],
                      approver: currentUser.name,
                      notes: gateDecisionNotes,
                    },
                  ]
                : m.gateLog;
              return {
                ...m,
                stage: 'Closed · Institutionalised',
                closedDate: new Date().toISOString().split('T')[0],
                gateLog: nextLog,
              };
            })
          );
          setConfirmModal({ isOpen: false });
          showToast(`Mission "${target.name}" closed & institutionalised.`);
        },
      });
      return;
    }

    const stageObj = getStageInfo(newStage);
    setMissions((prev) =>
      prev.map((m) => {
        if (m.id !== missionId) return m;
        const updatedLog = gateDecisionNotes
          ? [
              ...(m.gateLog || []),
              {
                gate: stageObj.gate,
                decision: 'Approved',
                date: new Date().toISOString().split('T')[0],
                approver: currentUser.name,
                notes: gateDecisionNotes,
              },
            ]
          : m.gateLog;

        return {
          ...m,
          stage: newStage,
          closedDate: null,
          gateLog: updatedLog,
        };
      })
    );
    showToast(`Mission advanced to ${newStage}`);
  };

  const handleLogGateDecision = (missionId, gateEntry) => {
    setMissions((prev) =>
      prev.map((m) => {
        if (m.id !== missionId) return m;
        return {
          ...m,
          gateLog: [...(m.gateLog || []), { ...gateEntry, date: new Date().toISOString().split('T')[0], approver: currentUser.name }],
        };
      })
    );
    showToast(`Logged ${gateEntry.gate} decision (${gateEntry.decision})`);
  };

  const handleReopenMission = (missionId) => {
    if (!isSteeringAdmin) return;
    setMissions((prev) =>
      prev.map((m) =>
        m.id === missionId ? { ...m, stage: 'S6 · Commercialise & Scale', closedDate: null } : m
      )
    );
    showToast('Mission reopened by Steering Committee.');
  };

  const handleDeleteMission = (mission) => {
    if (!isSteeringAdmin) return;
    setConfirmModal({
      isOpen: true,
      title: 'Delete Mission Permanently?',
      message: `Are you sure you want to delete "${mission.name}" (${mission.id}) including all Pods, Gate logs, and Cost entries?`,
      confirmLabel: 'Delete Mission',
      confirmTone: 'danger',
      onCancel: () => setConfirmModal({ isOpen: false }),
      onConfirm: () => {
        setMissions((prev) => prev.filter((m) => m.id !== mission.id));
        if (selectedMissionId === mission.id) {
          setSelectedMissionId(null);
          setActiveTab('missions');
        }
        setConfirmModal({ isOpen: false });
        showToast(`Deleted mission "${mission.name}"`);
      },
    });
  };

  const handleResetDemoData = () => {
    setConfirmModal({
      isOpen: true,
      title: 'Reset MRANTI SISTEM Demo Workspace?',
      message: 'This will restore the default NMI & IMI Missions (Healthy Ageing, Smart E&E Robotics, Precision Agri-Tech) and their Pods.',
      confirmLabel: 'Reset Data',
      confirmTone: 'indigo',
      onCancel: () => setConfirmModal({ isOpen: false }),
      onConfirm: () => {
        setMissions(INITIAL_MISSIONS);
        localStorage.removeItem('mranti_sistem_missions_v3');
        setSelectedMissionId(null);
        setActiveTab('dashboard');
        setConfirmModal({ isOpen: false });
        showToast('MRANTI SISTEM demo dataset restored.');
      },
    });
  };

  // Pod, Cost & Revenue Ledger Mutations
  const handleAddPod = (missionId, newPod) => {
    setMissions((prev) =>
      prev.map((m) => {
        if (m.id !== missionId) return m;
        const created = {
          ...newPod,
          id: `POD-${Math.floor(100 + Math.random() * 899)}`,
          targetRevenue: Number(newPod.targetRevenue) || 0,
          actualRevenue: Number(newPod.actualRevenue) || 0,
          evidenceVerified: false,
          verifiedBy: null,
        };
        return { ...m, pods: [...(m.pods || []), created] };
      })
    );
    showToast('New Pod added to Mission');
  };

  const handleUpdatePod = (missionId, updatedPod) => {
    setMissions((prev) =>
      prev.map((m) => {
        if (m.id !== missionId) return m;
        return {
          ...m,
          pods: m.pods.map((p) => (p.id === updatedPod.id ? updatedPod : p)),
        };
      })
    );
    showToast('Pod updated');
  };

  const handleTogglePodEvidence = (missionId, podId) => {
    if (!canVerifyEvidence()) {
      showToast('Governance Rule: Anchor Reps cannot self-verify Pod evidence.');
      return;
    }
    setMissions((prev) =>
      prev.map((m) => {
        if (m.id !== missionId) return m;
        return {
          ...m,
          pods: m.pods.map((p) => {
            if (p.id !== podId) return p;
            const nextVerified = !p.evidenceVerified;
            return {
              ...p,
              evidenceVerified: nextVerified,
              status: nextVerified ? 'Validated' : p.status,
              verifiedBy: nextVerified ? currentUser.name : null,
            };
          }),
        };
      })
    );
    showToast('Pod evidence verification updated');
  };

  const handleDeletePod = (missionId, podId) => {
    setMissions((prev) =>
      prev.map((m) => {
        if (m.id !== missionId) return m;
        return {
          ...m,
          pods: m.pods.filter((p) => p.id !== podId),
          revenues: (m.revenues || []).map((r) => (r.podId === podId ? { ...r, podId: null } : r)),
        };
      })
    );
    showToast('Pod removed');
  };

  const handleAddRevenue = (missionId, revenueEntry) => {
    setMissions((prev) =>
      prev.map((m) => {
        if (m.id !== missionId) return m;
        const amount = Number(revenueEntry.amount) || 0;
        const newRev = {
          ...revenueEntry,
          amount,
          id: `REV-${Date.now().toString().slice(-4)}`,
        };
        const updatedPods = revenueEntry.podId
          ? (m.pods || []).map((p) =>
              p.id === revenueEntry.podId
                ? { ...p, actualRevenue: (Number(p.actualRevenue) || 0) + amount }
                : p
            )
          : m.pods;
        return {
          ...m,
          pods: updatedPods,
          revenues: [newRev, ...(m.revenues || [])],
        };
      })
    );
    showToast('Commercial revenue recorded & synced to Pod');
  };

  const handleDeleteRevenue = (missionId, revId) => {
    setMissions((prev) =>
      prev.map((m) => {
        if (m.id !== missionId) return m;
        const target = (m.revenues || []).find((r) => r.id === revId);
        const amount = Number(target?.amount) || 0;
        const updatedPods =
          target && target.podId
            ? (m.pods || []).map((p) =>
                p.id === target.podId
                  ? { ...p, actualRevenue: Math.max(0, (Number(p.actualRevenue) || 0) - amount) }
                  : p
              )
            : m.pods;
        return {
          ...m,
          pods: updatedPods,
          revenues: (m.revenues || []).filter((r) => r.id !== revId),
        };
      })
    );
    showToast('Revenue entry deleted');
  };

  const handleAddExpense = (missionId, expense) => {
    setMissions((prev) =>
      prev.map((m) => {
        if (m.id !== missionId) return m;
        const newExp = {
          ...expense,
          id: `EXP-${Date.now().toString().slice(-4)}`,
        };
        return { ...m, expenses: [newExp, ...(m.expenses || [])] };
      })
    );
    showToast('Cost / Co-Investment entry recorded');
  };

  const handleDeleteExpense = (missionId, expId) => {
    setMissions((prev) =>
      prev.map((m) => {
        if (m.id !== missionId) return m;
        return {
          ...m,
          expenses: m.expenses.filter((e) => e.id !== expId),
        };
      })
    );
    showToast('Cost entry deleted');
  };

  const handleUpdateHeadlineMetric = (missionId, updatedMetric) => {
    setMissions((prev) =>
      prev.map((m) => (m.id === missionId ? { ...m, headlineMetric: updatedMetric } : m))
    );
    showToast('Headline Mission KPI updated');
  };

  const openMissionWorkspace = (missionId, subTab = 'pods') => {
    setSelectedMissionId(missionId);
    setDetailSubTab(subTab);
    setActiveTab('detail');
  };

  // ============================================================================
  // RENDER
  // ============================================================================

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-lg text-sm font-medium animate-in fade-in slide-in-from-bottom-4">
          <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand & Primary Nav */}
          <div className="flex items-center gap-6">
            <button
              onClick={() => setActiveTab('dashboard')}
              className="flex items-center gap-2.5 text-left group"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-700 to-teal-600 flex items-center justify-center text-white shadow-sm group-hover:opacity-95 transition-opacity">
                <Compass className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-slate-900 tracking-tight text-base leading-none">
                    MRANTI SISTEM
                  </span>
                  <span className="text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 px-1.5 py-0.5 rounded">
                    v2
                  </span>
                </div>
                <span className="text-[11px] font-medium text-slate-500 tracking-wide block mt-0.5">
                  Mission · Stage-Gate · Pod Tracker
                </span>
              </div>
            </button>

            <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 p-1 rounded-xl border border-slate-200/60">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  activeTab === 'dashboard'
                    ? 'bg-white text-indigo-700 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                Portfolio Dashboard
              </button>
              <button
                onClick={() => setActiveTab('missions')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  activeTab === 'missions' || activeTab === 'detail'
                    ? 'bg-white text-indigo-700 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Layers className="w-4 h-4" />
                Missions & Pods ({missions.length})
              </button>
            </nav>
          </div>

          {/* Governance Role Switcher & Action */}
          <div className="flex items-center gap-3">
            <div
              className={`hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                isSteeringAdmin
                  ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
                  : isEvidenceLead
                  ? 'bg-amber-50 text-amber-800 border-amber-200'
                  : 'bg-teal-50 text-teal-800 border-teal-200'
              }`}
            >
              {isSteeringAdmin ? <ShieldCheck className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
              {currentUser.layer}
            </div>

            <div className="relative flex items-center">
              <label htmlFor="role-switcher" className="sr-only">
                Switch SISTEM Governance Role
              </label>
              <select
                id="role-switcher"
                value={currentUserId}
                onChange={(e) => {
                  setCurrentUserId(e.target.value);
                  const chosen = USERS.find((u) => u.id === e.target.value);
                  showToast(`Switched session to ${chosen?.name} — ${chosen?.sistemRole}`);
                }}
                className="appearance-none bg-slate-100 hover:bg-slate-200/70 border border-slate-200 text-slate-800 text-xs sm:text-sm font-medium rounded-xl pl-3 pr-8 py-2 cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors max-w-[230px] sm:max-w-none truncate"
              >
                {USERS.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} · {u.sistemRole}
                  </option>
                ))}
              </select>
              <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500 pointer-events-none absolute right-2.5" />
            </div>

            <button
              onClick={() => {
                setEditingMission(null);
                setIsMissionModalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold px-3.5 py-2 rounded-xl shadow-xs transition-colors shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Key In Mission</span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="flex md:hidden border-t border-slate-200 bg-slate-50 px-4 py-2 gap-2">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold ${
              activeTab === 'dashboard' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-700 border border-slate-200'
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab('missions')}
            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold ${
              activeTab === 'missions' || activeTab === 'detail'
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-slate-700 border border-slate-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Missions ({missions.length})
          </button>
        </div>
      </header>

      {/* SISTEM Governance Context Strip */}
      <div className="bg-slate-900 text-slate-300 text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
            <span>
              Active Session: <strong className="text-white">{currentUser.name}</strong> ({currentUser.sistemRole}) —{' '}
              {isSteeringAdmin && (
                <span className="text-indigo-300">
                  Gate Authority: Approve SG1–SG6 stage-gates, verify evidence, reopen or delete missions.
                </span>
              )}
              {isPilotLead && (
                <span className="text-sky-300">
                  Working Group: Key in NMI/IMI missions, design Pods, advance stages, log costs & close missions.
                </span>
              )}
              {isEvidenceLead && (
                <span className="text-amber-300">
                  Impact & Validation: Verify Pod evidence independently & update Headline Metric progress.
                </span>
              )}
              {isAnchorRep && (
                <span className="text-teal-300">
                  Delivery Layer: Update assigned Pods, log Anchor co-investment & close completed missions (independent evidence audit required).
                </span>
              )}
            </span>
          </div>
          <button
            onClick={handleResetDemoData}
            className="inline-flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            Reset Playbook Data
          </button>
        </div>
      </div>

      {/* Main Content Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeTab === 'dashboard' && (
          <ExecutiveDashboard
            stats={portfolioStats}
            users={USERS}
            onlyMyMissions={onlyMyMissions}
            setOnlyMyMissions={setOnlyMyMissions}
            onOpenMission={openMissionWorkspace}
            onNewMission={() => {
              setEditingMission(null);
              setIsMissionModalOpen(true);
            }}
          />
        )}

        {activeTab === 'missions' && (
          <MissionsDirectory
            missions={filteredMissions}
            users={USERS}
            isSteeringAdmin={isSteeringAdmin}
            currentUser={currentUser}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            trackFilter={trackFilter}
            setTrackFilter={setTrackFilter}
            stageFilter={stageFilter}
            setStageFilter={setStageFilter}
            onlyMyMissions={onlyMyMissions}
            setOnlyMyMissions={setOnlyMyMissions}
            canEditMission={canEditMission}
            canCloseMission={canCloseMission}
            onOpenMission={openMissionWorkspace}
            onEditMission={(m) => {
              setEditingMission(m);
              setIsMissionModalOpen(true);
            }}
            onStageChange={handleStageChange}
            onReopenMission={handleReopenMission}
            onDeleteMission={handleDeleteMission}
            onNewMission={() => {
              setEditingMission(null);
              setIsMissionModalOpen(true);
            }}
          />
        )}

        {activeTab === 'detail' && selectedMission && (
          <MissionDetailWorkspace
            mission={selectedMission}
            users={USERS}
            isSteeringAdmin={isSteeringAdmin}
            canVerifyEvidence={canVerifyEvidence()}
            canApproveGate={canApproveGate()}
            editable={canEditMission(selectedMission)}
            canClose={canCloseMission(selectedMission)}
            activeSubTab={detailSubTab}
            setActiveSubTab={setDetailSubTab}
            onBack={() => setActiveTab('missions')}
            onEditMission={() => {
              setEditingMission(selectedMission);
              setIsMissionModalOpen(true);
            }}
            onStageChange={(stage, notes) => handleStageChange(selectedMission.id, stage, notes)}
            onLogGateDecision={(entry) => handleLogGateDecision(selectedMission.id, entry)}
            onReopenMission={() => handleReopenMission(selectedMission.id)}
            onDeleteMission={() => handleDeleteMission(selectedMission)}
            onAddPod={(pod) => handleAddPod(selectedMission.id, pod)}
            onUpdatePod={(pod) => handleUpdatePod(selectedMission.id, pod)}
            onTogglePodEvidence={(podId) => handleTogglePodEvidence(selectedMission.id, podId)}
            onDeletePod={(podId) => handleDeletePod(selectedMission.id, podId)}
            onAddExpense={(exp) => handleAddExpense(selectedMission.id, exp)}
            onDeleteExpense={(expId) => handleDeleteExpense(selectedMission.id, expId)}
            onAddRevenue={(rev) => handleAddRevenue(selectedMission.id, rev)}
            onDeleteRevenue={(revId) => handleDeleteRevenue(selectedMission.id, revId)}
            onUpdateHeadlineMetric={(metric) => handleUpdateHeadlineMetric(selectedMission.id, metric)}
          />
        )}
      </main>

      {/* Create / Edit Mission Modal */}
      {isMissionModalOpen && (
        <MissionFormModal
          isOpen={isMissionModalOpen}
          initialData={editingMission}
          users={USERS}
          currentUser={currentUser}
          onClose={() => {
            setIsMissionModalOpen(false);
            setEditingMission(null);
          }}
          onSave={handleSaveMission}
        />
      )}

      {/* Confirmation Dialog */}
      <ConfirmDialog {...confirmModal} />
    </div>
  );
}

// ============================================================================
// 1. EXECUTIVE PORTFOLIO DASHBOARD
// ============================================================================

function ExecutiveDashboard({
  stats,
  users,
  onlyMyMissions,
  setOnlyMyMissions,
  onOpenMission,
  onNewMission,
}) {
  // Stage distribution S1..Closed
  const stageBreakdown = useMemo(() => {
    return SISTEM_STAGES.map((st) => {
      const count = stats.scopeMissions.filter((m) => m.stage === st.label).length;
      const pct = stats.totalMissions > 0 ? Math.round((count / stats.totalMissions) * 100) : 0;
      return { ...st, count, pct };
    });
  }, [stats]);

  const totalLedgerSplit = stats.totalPublicGrant + stats.totalAnchorCoInvest;
  const publicPct = totalLedgerSplit > 0 ? Math.round((stats.totalPublicGrant / totalLedgerSplit) * 100) : 50;
  const anchorPct = totalLedgerSplit > 0 ? 100 - publicPct : 50;

  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            SISTEM National & Industry Mission Portfolio
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Orchestrating NMI (Ministry-led) and IMI (Industry-led) missions across Stage-Gates SG1–SG6 and Sandbox Pods.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <label className="inline-flex items-center gap-2 bg-white border border-slate-200 px-3 py-2 rounded-xl text-xs font-medium text-slate-700 cursor-pointer shadow-2xs">
            <input
              type="checkbox"
              checked={onlyMyMissions}
              onChange={(e) => setOnlyMyMissions(e.target.checked)}
              className="rounded text-indigo-600 focus:ring-indigo-500"
            />
            My Assigned Missions
          </label>
          <button
            onClick={onNewMission}
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-4 py-2 rounded-xl shadow-xs transition-colors"
          >
            <Plus className="w-4 h-4" />
            Key In Mission
          </button>
        </div>
      </div>

      {/* Top 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Active & Closed Missions
            </span>
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Compass className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-slate-900">{stats.totalMissions}</span>
            <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md">
              {stats.nmiCount} NMI
            </span>
            <span className="text-xs font-semibold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md">
              {stats.imiCount} IMI
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            {stats.activeCount} Active in SG1–SG6 · {stats.closedCount} Institutionalised
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Delivery Pods & Validation
            </span>
            <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
              <Layers className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-slate-900">{stats.totalPods}</span>
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
              {stats.validatedPods} Evidence-Verified
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            Cross-functional sandbox workstreams across portfolio
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Commercial Revenue & Net Return
            </span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <BadgeDollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl sm:text-3xl font-bold text-emerald-700">
              {formatCurrency(stats.totalRevenue)}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            Net Commercial Return:{' '}
            <strong className={stats.netCommercialReturn >= 0 ? 'text-emerald-700' : 'text-amber-700'}>
              {stats.netCommercialReturn >= 0 ? '+' : ''}
              {formatCurrency(stats.netCommercialReturn)}
            </strong>
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Committed Budget & Spend
            </span>
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-slate-900">{formatCurrency(stats.totalSpend)}</span>
            <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md">
              {stats.utilization}% of {formatCurrency(stats.totalBudget)}
            </span>
          </div>
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden flex mt-2">
            <div className="h-full bg-indigo-600" style={{ width: `${publicPct}%` }} />
            <div className="h-full bg-teal-500" style={{ width: `${anchorPct}%` }} />
          </div>
          <p className="text-[11px] text-slate-500 mt-1.5">
            Public {publicPct}% · Anchor Co-Invest {anchorPct}%
          </p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Budget vs Actual Spend by Mission (2 cols) */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-200/90 shadow-2xs">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-indigo-600" />
                Mission Budget vs. Actual Spend & KPI Progress
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Click any mission bar to inspect SG1–SG6 stage-gates, Pods, and evidence report
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5 text-slate-600">
                <span className="w-2.5 h-2.5 rounded-xs bg-slate-200 inline-block" /> Budget
              </span>
              <span className="flex items-center gap-1.5 text-slate-600">
                <span className="w-2.5 h-2.5 rounded-xs bg-indigo-600 inline-block" /> Actual
              </span>
            </div>
          </div>

          <div className="space-y-4">
            {stats.scopeMissions.map((msn) => {
              const fin = calculateMissionFinancials(msn);
              const maxScale = Math.max(
                ...stats.scopeMissions.map((m) => Math.max(m.budget, calculateMissionFinancials(m).totalActualCost)),
                1
              );
              const budgetWidth = Math.round((msn.budget / maxScale) * 100);
              const spendWidth = Math.round((fin.totalActualCost / maxScale) * 100);
              const isOver = fin.totalActualCost > msn.budget;

              return (
                <div
                  key={msn.id}
                  onClick={() => onOpenMission(msn.id, 'report')}
                  className="group cursor-pointer p-3 -mx-3 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-200/70"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-1.5">
                    <div className="flex items-center gap-2 min-w-0">
                      <TrackBadge track={msn.track} />
                      <span className="font-bold text-slate-900 group-hover:text-indigo-600 truncate">
                        {msn.name}
                      </span>
                      <StageBadge stage={msn.stage} />
                    </div>
                    <div className="shrink-0 font-mono text-slate-600">
                      <span className={isOver ? 'text-rose-600 font-bold' : 'text-slate-900 font-semibold'}>
                        {formatCurrency(fin.totalActualCost)}
                      </span>{' '}
                      / {formatCurrency(msn.budget)} ({fin.utilizationPct}%)
                    </div>
                  </div>
                  <div className="relative h-3.5 bg-slate-100 rounded-md overflow-hidden">
                    <div
                      className="absolute top-0 left-0 h-full bg-slate-200/90 rounded-md transition-all duration-500"
                      style={{ width: `${budgetWidth}%` }}
                    />
                    <div
                      className={`absolute top-0.5 left-0 h-2.5 rounded-r-md transition-all duration-500 ${
                        isOver ? 'bg-rose-500' : 'bg-indigo-600'
                      }`}
                      style={{ width: `${spendWidth}%` }}
                    />
                  </div>
                  {msn.headlineMetric && (
                    <div className="mt-1.5 flex items-center justify-between text-[11px] text-slate-500">
                      <span className="truncate">
                        Headline KPI: <strong className="text-slate-700">{msn.headlineMetric.indicator}</strong>
                      </span>
                      <span className="shrink-0 font-semibold text-teal-700">
                        {msn.headlineMetric.baseline} → {msn.headlineMetric.target}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* SISTEM Stage-Gate Distribution */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-2xs flex flex-col justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-1">
              <PieChart className="w-4 h-4 text-indigo-600" />
              Missions by SISTEM Stage-Gate
            </h2>
            <p className="text-xs text-slate-500 mb-4">S1 Challenge Definition to S6 Scale</p>

            {/* Stacked Bar */}
            <div className="w-full h-3.5 rounded-full overflow-hidden flex bg-slate-100 mb-5">
              {stageBreakdown.map(
                (st) =>
                  st.count > 0 && (
                    <div
                      key={st.label}
                      style={{ width: `${st.pct}%` }}
                      className={`${st.dot} transition-all duration-500`}
                      title={`${st.label}: ${st.count} (${st.pct}%)`}
                    />
                  )
              )}
            </div>

            <div className="space-y-2.5">
              {stageBreakdown.map((st) => (
                <div key={st.label} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${st.dot}`} />
                    <span className="font-medium text-slate-700">{st.label}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900">{st.count}</span>
                    <span className="text-slate-400 w-9 text-right">({st.pct}%)</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 bg-slate-50/80 -mx-2 px-3 py-2.5 rounded-xl text-[11px] text-slate-600 leading-relaxed">
            <strong className="text-slate-800">SISTEM Playbook Rule:</strong> Every transition across S1–S6 requires a documented Stage-Gate (SG1–SG6) sign-off and independent Pod evidence audit.
          </div>
        </div>
      </div>

      {/* Portfolio Matrix Table */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900">SISTEM Mission Governance & Pod Matrix</h2>
          <span className="text-xs text-slate-500">Click any row to open Stage-Gate & Pod workspace</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <th className="py-3 px-6">Mission & Track</th>
                <th className="py-3 px-4">Owner / Driver</th>
                <th className="py-3 px-4">Current Stage-Gate</th>
                <th className="py-3 px-4">Pods & Progress</th>
                <th className="py-3 px-4 text-right">Budget (RM)</th>
                <th className="py-3 px-4 text-right">Actual (RM)</th>
                <th className="py-3 px-6 text-right">Report</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {stats.scopeMissions.map((msn) => {
                const fin = calculateMissionFinancials(msn);
                const lead = users.find((u) => u.id === msn.leadUserId);
                return (
                  <tr
                    key={msn.id}
                    onClick={() => onOpenMission(msn.id)}
                    className="hover:bg-indigo-50/40 cursor-pointer transition-colors"
                  >
                    <td className="py-3.5 px-6">
                      <div className="flex items-center gap-2 mb-1">
                        <TrackBadge track={msn.track} />
                        <span className="text-[11px] font-mono text-slate-400">{msn.id}</span>
                      </div>
                      <div className="font-bold text-slate-900">{msn.name}</div>
                    </td>
                    <td className="py-3.5 px-4 text-xs">
                      <div className="font-semibold text-slate-800">{msn.missionOwnerEntity}</div>
                      <div className="text-slate-500">Lead: {lead?.name}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <StageBadge stage={msn.stage} />
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="text-xs font-semibold text-slate-800 mb-1">
                        {msn.pods?.length || 0} Pods ({fin.validatedPodsCount} Verified)
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-indigo-600 rounded-full"
                            style={{ width: `${fin.avgProgress}%` }}
                          />
                        </div>
                        <span className="text-xs font-semibold text-slate-600">{fin.avgProgress}%</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-xs text-slate-600">
                      <div>{formatCurrency(msn.budget)}</div>
                      <div className="text-emerald-700 font-semibold mt-0.5">
                        Rev: {formatCurrency(fin.totalRevenue)}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-xs font-bold text-slate-900">
                      <div>{formatCurrency(fin.totalActualCost)}</div>
                      <div
                        className={`text-[11px] mt-0.5 ${
                          fin.netCommercialReturn >= 0 ? 'text-emerald-600' : 'text-amber-600'
                        }`}
                      >
                        Net: {fin.netCommercialReturn >= 0 ? '+' : ''}
                        {formatCurrency(fin.netCommercialReturn)}
                      </div>
                    </td>
                    <td className="py-3.5 px-6 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenMission(msn.id, 'report');
                        }}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800"
                      >
                        KPI & Cost <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 2. MISSIONS DIRECTORY VIEW
// ============================================================================

function MissionsDirectory({
  missions,
  users,
  isSteeringAdmin,
  currentUser,
  searchQuery,
  setSearchQuery,
  trackFilter,
  setTrackFilter,
  stageFilter,
  setStageFilter,
  onlyMyMissions,
  setOnlyMyMissions,
  canEditMission,
  canCloseMission,
  onOpenMission,
  onEditMission,
  onStageChange,
  onReopenMission,
  onDeleteMission,
  onNewMission,
}) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Missions & Sandbox Pods Directory
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Key in NMI or IMI missions, advance Stage-Gates SG1–SG6, manage Pods, and close institutionalised missions.
          </p>
        </div>
        <button
          onClick={onNewMission}
          className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-xs transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          Key In Mission
        </button>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by Mission name, ID, Ministry, or Industry Anchor..."
            className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Dual Track Filter */}
          <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200">
            {['All', 'NMI', 'IMI'].map((tr) => (
              <button
                key={tr}
                onClick={() => setTrackFilter(tr)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  trackFilter === tr ? 'bg-white text-indigo-700 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tr === 'All' ? 'All Tracks' : tr}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
              value={stageFilter}
              onChange={(e) => setStageFilter(e.target.value)}
              className="text-sm bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="All">All Stage-Gates (S1–S6)</option>
              {SISTEM_STAGES.map((s) => (
                <option key={s.label} value={s.label}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>

          <label className="inline-flex items-center gap-2 bg-indigo-50/70 border border-indigo-200 px-3 py-2 rounded-xl text-xs font-semibold text-indigo-800 cursor-pointer">
            <input
              type="checkbox"
              checked={onlyMyMissions}
              onChange={(e) => setOnlyMyMissions(e.target.checked)}
              className="rounded text-indigo-600 focus:ring-indigo-500"
            />
            My Missions Only
          </label>
        </div>
      </div>

      {/* Mission Cards Grid */}
      {missions.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <Compass className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-900">No matching missions found</h3>
          <p className="text-sm text-slate-500 mt-1 max-w-md mx-auto">
            Adjust your NMI/IMI track or stage-gate filters, or key in a new mission to begin Pod orchestration.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {missions.map((msn) => {
            const lead = users.find((u) => u.id === msn.leadUserId);
            const fin = calculateMissionFinancials(msn);
            const editable = canEditMission(msn);
            const closable = canCloseMission(msn);
            const isMine = msn.leadUserId === currentUser.id || msn.anchorRepId === currentUser.id;
            const isOverBudget = fin.totalActualCost > msn.budget;
            const trackCfg = MISSION_TRACKS[msn.track] || MISSION_TRACKS.NMI;

            return (
              <div
                key={msn.id}
                className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-indigo-200 transition-all flex flex-col justify-between overflow-hidden"
              >
                <div className="p-6">
                  {/* Top Meta Row */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <TrackBadge track={msn.track} />
                        <span className="text-xs font-mono font-semibold text-slate-400">{msn.id}</span>
                        {isMine && (
                          <span className="text-[11px] font-semibold bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-md">
                            Assigned
                          </span>
                        )}
                      </div>
                      <h3
                        onClick={() => onOpenMission(msn.id)}
                        className="text-lg font-bold text-slate-900 hover:text-indigo-600 cursor-pointer transition-colors"
                      >
                        {msn.name}
                      </h3>
                      <div>
                        <StageBadge stage={msn.stage} />
                      </div>
                    </div>

                    {editable && (
                      <select
                        aria-label="Advance mission stage"
                        value={msn.stage}
                        onChange={(e) => onStageChange(msn.id, e.target.value)}
                        className="text-xs font-semibold bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-700 cursor-pointer hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 max-w-[165px]"
                      >
                        {SISTEM_STAGES.map((s) => (
                          <option key={s.label} value={s.label}>
                            {s.label}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>

                  {/* Headline KPI Callout */}
                  {msn.headlineMetric && (
                    <div className="mt-3.5 bg-gradient-to-r from-slate-50 to-indigo-50/40 border border-slate-200/80 rounded-xl p-3">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 flex items-center gap-1">
                        <Award className="w-3.5 h-3.5" />
                        Headline Metric
                      </div>
                      <div className="text-xs font-semibold text-slate-800 mt-0.5">
                        {msn.headlineMetric.indicator}
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-slate-500 mt-1">
                        <span>{msn.headlineMetric.baseline}</span>
                        <span className="font-bold text-teal-700">{msn.headlineMetric.target}</span>
                      </div>
                    </div>
                  )}

                  {/* Governance Roles */}
                  <div className="mt-4 pt-3.5 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    <div className="flex items-start gap-2 text-slate-600">
                      <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <span className="text-[10px] uppercase text-slate-400 block">{trackCfg.ownerLabel}</span>
                        <span className="font-semibold text-slate-800 truncate block">{msn.missionOwnerEntity}</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 text-slate-600">
                      <User className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <span className="text-[10px] uppercase text-slate-400 block">MRANTI Lead</span>
                        <span className="font-semibold text-slate-800 truncate block">{lead?.name}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-slate-600">
                      <Layers className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>
                        <strong>{msn.pods?.length || 0}</strong> Pods ({fin.validatedPodsCount} Verified)
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-600">
                      <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>Target: {msn.targetEndDate}</span>
                    </div>
                  </div>

                  {/* Financial Meter */}
                  <div className="mt-4 bg-slate-50 rounded-xl p-3 border border-slate-100 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-500 font-medium">Actual Spend vs. Committed Budget</span>
                      <span className="font-mono font-semibold text-slate-900">
                        <span className={isOverBudget ? 'text-rose-600' : ''}>
                          {formatCurrency(fin.totalActualCost)}
                        </span>{' '}
                        / {formatCurrency(msn.budget)}
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          isOverBudget ? 'bg-rose-500' : fin.utilizationPct > 85 ? 'bg-amber-500' : 'bg-indigo-600'
                        }`}
                        style={{ width: `${Math.min(100, fin.utilizationPct)}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-200/70">
                      <span className="text-emerald-700 font-semibold flex items-center gap-1">
                        <Coins className="w-3.5 h-3.5" />
                        Pod Revenue: {formatCurrency(fin.totalRevenue)}
                      </span>
                      <span
                        className={`font-mono font-bold ${
                          fin.netCommercialReturn >= 0 ? 'text-emerald-700' : 'text-slate-500'
                        }`}
                      >
                        Net: {fin.netCommercialReturn >= 0 ? '+' : ''}
                        {formatCurrency(fin.netCommercialReturn)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="px-6 py-3.5 bg-slate-50/80 border-t border-slate-200/80 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    {editable && (
                      <button
                        onClick={() => onEditMission(msn)}
                        className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-white rounded-lg transition-colors"
                        title="Edit Mission Charter"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                    )}

                    {closable && (
                      <button
                        onClick={() => onStageChange(msn.id, 'Closed · Institutionalised', 'Mission completed and closed via directory.')}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors"
                      >
                        <Lock className="w-3.5 h-3.5" />
                        Close Mission
                      </button>
                    )}

                    {msn.stage === 'Closed · Institutionalised' && isSteeringAdmin && (
                      <button
                        onClick={() => onReopenMission(msn.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-lg transition-colors"
                      >
                        <Unlock className="w-3.5 h-3.5" />
                        Reopen
                      </button>
                    )}

                    {isSteeringAdmin && (
                      <button
                        onClick={() => onDeleteMission(msn)}
                        className="p-2 text-slate-400 hover:text-rose-600 hover:bg-white rounded-lg transition-colors"
                        title="Steering Committee: Delete Mission"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onOpenMission(msn.id, 'report')}
                      className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors"
                    >
                      KPI Report
                    </button>
                    <button
                      onClick={() => onOpenMission(msn.id, 'pods')}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-2xs transition-colors"
                    >
                      Open Pods
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 3. MISSION DETAIL WORKSPACE (6-Stage Stepper, Pods, Co-Investment & Report)
// ============================================================================

function MissionDetailWorkspace({
  mission,
  users,
  isSteeringAdmin,
  canVerifyEvidence,
  canApproveGate,
  editable,
  canClose,
  activeSubTab,
  setActiveSubTab,
  onBack,
  onEditMission,
  onStageChange,
  onLogGateDecision,
  onReopenMission,
  onDeleteMission,
  onAddPod,
  onUpdatePod,
  onTogglePodEvidence,
  onDeletePod,
  onAddExpense,
  onDeleteExpense,
  onAddRevenue,
  onDeleteRevenue,
  onUpdateHeadlineMetric,
}) {
  const lead = users.find((u) => u.id === mission.leadUserId);
  const fin = calculateMissionFinancials(mission);
  const currentStageObj = getStageInfo(mission.stage);
  const trackCfg = MISSION_TRACKS[mission.track] || MISSION_TRACKS.NMI;

  // Stage-Gate Review Modal / Inline Form State
  const [gateNotes, setGateNotes] = useState('');
  const [gateDecision, setGateDecision] = useState('Approved');
  const [showGateForm, setShowGateForm] = useState(false);

  // New Pod Inline Form State
  const [podTitle, setPodTitle] = useState('');
  const [podHypothesis, setPodHypothesis] = useState('');
  const [podPartner, setPodPartner] = useState('');
  const [podEstCost, setPodEstCost] = useState('');
  const [podActualCost, setPodActualCost] = useState('');
  const [podTargetRevenue, setPodTargetRevenue] = useState('');

  // New Expense / Co-Investment Inline Form State
  const [expDesc, setExpDesc] = useState('');
  const [expCategory, setExpCategory] = useState('Sandbox & Testbed');
  const [expFunding, setExpFunding] = useState('MRANTI / Public Grant');
  const [expDate, setExpDate] = useState(new Date().toISOString().split('T')[0]);
  const [expAmount, setExpAmount] = useState('');
  const [expPodId, setExpPodId] = useState('');

  // New Commercial Revenue Inline Form State
  const [revTitle, setRevTitle] = useState('');
  const [revStream, setRevStream] = useState('Anchor Off-Take / Procurement');
  const [revDate, setRevDate] = useState(new Date().toISOString().split('T')[0]);
  const [revAmount, setRevAmount] = useState('');
  const [revPodId, setRevPodId] = useState('');

  // Headline Metric Edit State
  const [isEditingKpi, setIsEditingKpi] = useState(false);
  const [kpiCurrent, setKpiCurrent] = useState(mission.headlineMetric?.current || '');
  const [kpiProgress, setKpiProgress] = useState(mission.headlineMetric?.progressPct || 0);

  const submitPod = (e) => {
    e.preventDefault();
    if (!podTitle.trim()) return;
    onAddPod({
      title: podTitle.trim(),
      hypothesis: podHypothesis.trim() || 'Real-world sandbox validation of mission intervention.',
      leadPartner: podPartner.trim() || mission.missionDriverOrEnabler,
      status: 'Scoping',
      progress: 10,
      estCost: Number(podEstCost) || 0,
      actualCost: Number(podActualCost) || 0,
      targetRevenue: Number(podTargetRevenue) || 0,
      actualRevenue: 0,
    });
    setPodTitle('');
    setPodHypothesis('');
    setPodPartner('');
    setPodEstCost('');
    setPodActualCost('');
    setPodTargetRevenue('');
  };

  const submitRevenue = (e) => {
    e.preventDefault();
    if (!revTitle.trim() || !revAmount) return;
    onAddRevenue({
      title: revTitle.trim(),
      stream: revStream,
      date: revDate,
      amount: Number(revAmount) || 0,
      podId: revPodId || null,
    });
    setRevTitle('');
    setRevAmount('');
    setRevPodId('');
  };

  const submitExpense = (e) => {
    e.preventDefault();
    if (!expDesc.trim() || !expAmount) return;
    onAddExpense({
      description: expDesc.trim(),
      category: expCategory,
      fundingSource: expFunding,
      date: expDate,
      amount: Number(expAmount) || 0,
      podId: expPodId || null,
    });
    setExpDesc('');
    setExpAmount('');
    setExpPodId('');
  };

  const handleAdvanceNextStage = () => {
    const nextStep = currentStageObj.step + 1;
    const nextStageObj = SISTEM_STAGES.find((s) => s.step === nextStep);
    if (!nextStageObj) return;
    onStageChange(
      nextStageObj.label,
      gateNotes.trim() || `${currentStageObj.gate} cleared; advancing mission to ${nextStageObj.label}.`
    );
    setGateNotes('');
    setShowGateForm(false);
  };

  const handleRecordGateOnly = (e) => {
    e.preventDefault();
    onLogGateDecision({
      gate: currentStageObj.gate,
      decision: gateDecision,
      notes: gateNotes.trim() || `Stage-gate ${currentStageObj.gate} review recorded.`,
    });
    setGateNotes('');
    setShowGateForm(false);
  };

  // CSV Export of MRANTI SISTEM Mission Report
  const handleExportCSV = () => {
    const rows = [
      ['MRANTI SISTEM PLAYBOOK - MISSION EXECUTIVE REPORT'],
      ['Mission ID', mission.id],
      ['Mission Name', `"${mission.name}"`],
      ['Track', `${mission.track} (${trackCfg.name})`],
      [trackCfg.ownerLabel, `"${mission.missionOwnerEntity}"`],
      [trackCfg.driverLabel, `"${mission.missionDriverOrEnabler}"`],
      ['MRANTI Orchestrator Lead', `"${lead?.name || ''}"`],
      ['Current Stage-Gate', mission.stage],
      ['Headline KPI Indicator', `"${mission.headlineMetric?.indicator || ''}"`],
      ['Baseline', `"${mission.headlineMetric?.baseline || ''}"`],
      ['Current Status', `"${mission.headlineMetric?.current || ''}"`],
      ['Target', `"${mission.headlineMetric?.target || ''}"`],
      ['Committed Budget (RM)', mission.budget],
      ['Total Actual Spend (RM)', fin.totalActualCost],
      ['Total Commercial Revenue Generated (RM)', fin.totalRevenue],
      ['Net Commercial Return (RM)', fin.netCommercialReturn],
      ['Public Grant Spend (RM)', fin.publicGrantExpenses],
      ['Anchor Co-Investment Spend (RM)', fin.anchorCoInvestExpenses],
      ['Remaining Variance (RM)', fin.remainingBudget],
      [],
      ['DELIVERY PODS (COST & REVENUE)'],
      ['Pod ID', 'Pod Title', 'Lead Partner', 'Status', 'Completion %', 'Evidence Verified', 'Est Budget (RM)', 'Actual Cost (RM)', 'Target Revenue (RM)', 'Actual Revenue (RM)', 'Pod Net Return (RM)'],
      ...(mission.pods || []).map((p) => {
        const podNet = (Number(p.actualRevenue) || 0) - (Number(p.actualCost) || 0);
        return [
          p.id,
          `"${p.title}"`,
          `"${p.leadPartner}"`,
          p.status,
          p.progress,
          p.evidenceVerified ? `Yes (${p.verifiedBy})` : 'Pending Audit',
          p.estCost,
          p.actualCost,
          p.targetRevenue || 0,
          p.actualRevenue || 0,
          podNet,
        ];
      }),
      [],
      ['COMMERCIAL REVENUE LEDGER'],
      ['ID', 'Date', 'Revenue Stream', 'Description', 'Linked Pod', 'Amount (RM)'],
      ...(mission.revenues || []).map((rev) => [
        rev.id,
        rev.date,
        `"${rev.stream}"`,
        `"${rev.title}"`,
        rev.podId || 'Mission-Wide',
        rev.amount,
      ]),
      [],
      ['COST & CO-INVESTMENT LEDGER'],
      ['ID', 'Date', 'Funding Source', 'Category', 'Description', 'Linked Pod', 'Amount (RM)'],
      ...(mission.expenses || []).map((exp) => [
        exp.id,
        exp.date,
        `"${exp.fundingSource}"`,
        exp.category,
        `"${exp.description}"`,
        exp.podId || 'Mission-Wide',
        exp.amount,
      ]),
      [],
      ['STAGE-GATE GOVERNANCE LOG (SG1-SG6)'],
      ['Gate', 'Decision', 'Date', 'Approver', 'Notes'],
      ...(mission.gateLog || []).map((g) => [g.gate, g.decision, g.date, `"${g.approver}"`, `"${g.notes}"`]),
    ];

    const csvContent = 'data:text/csv;charset=utf-8,' + rows.map((r) => r.join(',')).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `${mission.id}_SISTEM_Report.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Cost Breakdown by Category for Report
  const categoryBreakdown = useMemo(() => {
    const map = {};
    if (fin.podsActualSum > 0) {
      map['Pod Sandbox Execution'] = fin.podsActualSum;
    }
    (mission.expenses || []).forEach((exp) => {
      map[exp.category] = (map[exp.category] || 0) + (Number(exp.amount) || 0);
    });
    return Object.entries(map)
      .map(([name, amount]) => ({
        name,
        amount,
        pct: fin.totalActualCost > 0 ? Math.round((amount / fin.totalActualCost) * 100) : 0,
      }))
      .sort((a, b) => b.amount - a.amount);
  }, [mission.expenses, fin.podsActualSum, fin.totalActualCost]);

  const catColors = ['bg-indigo-600', 'bg-teal-500', 'bg-amber-500', 'bg-blue-500', 'bg-purple-500', 'bg-rose-500'];

  return (
    <div className="space-y-6">
      {/* Top Breadcrumb & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Missions
        </button>

        <div className="flex flex-wrap items-center gap-2">
          {editable && (
            <>
              <select
                value={mission.stage}
                onChange={(e) => onStageChange(e.target.value)}
                className="text-xs sm:text-sm font-semibold bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-800 shadow-2xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {SISTEM_STAGES.map((s) => (
                  <option key={s.label} value={s.label}>
                    Stage: {s.label}
                  </option>
                ))}
              </select>

              <button
                onClick={onEditMission}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl shadow-2xs transition-colors"
              >
                <Edit3 className="w-4 h-4" />
                Edit Charter
              </button>
            </>
          )}

          {canClose && (
            <button
              onClick={() =>
                onStageChange(
                  'Closed · Institutionalised',
                  'Mission completed, validated, and closed into institutional operations.'
                )
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-xs transition-colors"
            >
              <Lock className="w-4 h-4" />
              Close Mission
            </button>
          )}

          {mission.stage === 'Closed · Institutionalised' && isSteeringAdmin && (
            <button
              onClick={onReopenMission}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-amber-800 bg-amber-100 hover:bg-amber-200 border border-amber-300 rounded-xl transition-colors"
            >
              <Unlock className="w-4 h-4" />
              Steering Comm: Reopen
            </button>
          )}

          {isSteeringAdmin && (
            <button
              onClick={onDeleteMission}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold text-rose-600 bg-white hover:bg-rose-50 border border-slate-200 rounded-xl transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Closed / Read-Only Banner */}
      {!editable && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-center gap-3 text-xs sm:text-sm text-amber-900">
          <Lock className="w-5 h-5 text-amber-600 shrink-0" />
          <div>
            {mission.stage === 'Closed · Institutionalised' ? (
              <span>
                <strong>Mission Closed & Institutionalised ({mission.closedDate}):</strong> All Pods and Cost Ledgers are locked.{' '}
                {isSteeringAdmin
                  ? 'As Steering Committee, you can reopen this mission above.'
                  : 'Only Steering Committee members can reopen an institutionalised mission.'}
              </span>
            ) : (
              <span>
                <strong>Read-Only View:</strong> You are viewing a mission assigned to another Delivery Anchor. Switch to{' '}
                <strong>Pilot Design Lead</strong>, <strong>Steering Committee</strong>, or the assigned{' '}
                <strong>Anchor Rep</strong> to edit Pods & Costs.
              </span>
            )}
          </div>
        </div>
      )}

      {/* Interactive 6-Stage & SG1–SG6 Stepper Card */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/90 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <GitCommitHorizontal className="w-4 h-4 text-indigo-600" />
              MRANTI SISTEM 6-Stage & Stage-Gate (SG1–SG6) Lifecycle
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Current Gate Focus: <strong className="text-slate-800">{currentStageObj.gateTitle}</strong> —{' '}
              {mission.track === 'NMI' ? currentStageObj.nmiDesc : currentStageObj.imiDesc}
            </p>
          </div>

          {editable && mission.stage !== 'Closed · Institutionalised' && (
            <button
              onClick={() => setShowGateForm((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200 rounded-xl transition-colors"
            >
              <CheckSquare className="w-3.5 h-3.5" />
              {showGateForm ? 'Hide Gate Review' : `Review / Advance ${currentStageObj.gate}`}
            </button>
          )}
        </div>

        {/* 6 Stages Visual Stepper */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {SISTEM_STAGES.slice(0, 6).map((st) => {
            const isCompleted = currentStageObj.step > st.step;
            const isCurrent = currentStageObj.step === st.step;
            return (
              <div
                key={st.code}
                className={`p-3 rounded-xl border transition-all ${
                  isCurrent
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                    : isCompleted
                    ? 'bg-emerald-50/80 text-emerald-900 border-emerald-200'
                    : 'bg-slate-50 text-slate-500 border-slate-200/80'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-bold mb-1">
                  <span>{st.code}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] ${
                      isCurrent
                        ? 'bg-white/20 text-white'
                        : isCompleted
                        ? 'bg-emerald-200/70 text-emerald-900'
                        : 'bg-slate-200/70 text-slate-600'
                    }`}
                  >
                    {isCompleted ? '✓ ' : ''}
                    {st.gate}
                  </span>
                </div>
                <div className="text-xs font-bold leading-snug">{st.shortLabel}</div>
              </div>
            );
          })}
        </div>

        {/* Stage-Gate Review & Advancement Drawer */}
        {showGateForm && editable && (
          <div className="mt-4 pt-4 border-t border-slate-200 bg-slate-50 p-4 rounded-xl space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-900">
                Stage-Gate Governance Action ({currentStageObj.gateTitle})
              </span>
              {!canApproveGate && (
                <span className="text-[11px] text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-md font-medium">
                  Working Group / Anchor mode: You can submit gate notes or advance stage; formal SG sign-off is logged by Steering Committee.
                </span>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-500 uppercase mb-1">
                  Gate Decision
                </label>
                <select
                  value={gateDecision}
                  onChange={(e) => setGateDecision(e.target.value)}
                  className="w-full text-xs font-semibold px-3 py-2 bg-white border border-slate-200 rounded-xl"
                >
                  <option value="Approved">Approved (Go)</option>
                  <option value="Conditional">Conditional Go</option>
                  <option value="No / Hold">No / Hold</option>
                </select>
              </div>
              <div className="sm:col-span-3">
                <label className="block text-[11px] font-semibold text-slate-500 uppercase mb-1">
                  Gate Evidence & Governance Notes
                </label>
                <input
                  type="text"
                  value={gateNotes}
                  onChange={(e) => setGateNotes(e.target.value)}
                  placeholder="Enter sandbox evidence summary, anchor commitment status, or conditions..."
                  className="w-full text-xs px-3 py-2 bg-white border border-slate-200 rounded-xl"
                />
              </div>
            </div>
            <div className="flex flex-wrap justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={handleRecordGateOnly}
                className="px-3.5 py-2 text-xs font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 rounded-xl"
              >
                Log {currentStageObj.gate} Decision Only
              </button>
              {currentStageObj.step < 6 && (
                <button
                  type="button"
                  onClick={handleAdvanceNextStage}
                  className="px-4 py-2 text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-2xs"
                >
                  Approve & Advance to S{currentStageObj.step + 1} →
                </button>
              )}
              {currentStageObj.step === 6 && (
                <button
                  type="button"
                  onClick={() =>
                    onStageChange(
                      'Closed · Institutionalised',
                      gateNotes.trim() || 'SG6 Scale & Institutionalisation gate approved.'
                    )
                  }
                  className="px-4 py-2 text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-2xs"
                >
                  Approve SG6 & Close Mission
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Mission Hero & Dual-Track Charter Card */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-2xs">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2.5 flex-wrap">
              <TrackBadge track={mission.track} />
              <span className="text-xs font-mono font-bold bg-slate-100 text-slate-600 px-2.5 py-1 rounded-lg">
                {mission.id}
              </span>
              <StageBadge stage={mission.stage} />
            </div>

            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">{mission.name}</h1>
            <p className="text-sm text-slate-600 leading-relaxed">{mission.description}</p>

            {/* Dual-Track Governance Matrix */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/70">
                <span className="text-[10px] font-bold uppercase text-slate-400 block">
                  {trackCfg.ownerLabel}
                </span>
                <span className="text-xs font-bold text-slate-900 mt-0.5 block">
                  {mission.missionOwnerEntity}
                </span>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/70">
                <span className="text-[10px] font-bold uppercase text-slate-400 block">
                  {trackCfg.driverLabel}
                </span>
                <span className="text-xs font-bold text-slate-900 mt-0.5 block">
                  {mission.missionDriverOrEnabler}
                </span>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/70">
                <span className="text-[10px] font-bold uppercase text-slate-400 block">
                  {trackCfg.orchestrator}
                </span>
                <span className="text-xs font-bold text-slate-900 mt-0.5 block">
                  {lead?.name} · Due {mission.targetEndDate}
                </span>
              </div>
            </div>
          </div>

          {/* Financial & Pod KPI Box */}
          <div className="grid grid-cols-2 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200/80 shrink-0 min-w-[300px]">
            <div>
              <span className="text-[11px] font-semibold uppercase text-slate-400 block">Mission Budget</span>
              <span className="text-base font-bold text-slate-900 font-mono">{formatCurrency(mission.budget)}</span>
            </div>
            <div>
              <span className="text-[11px] font-semibold uppercase text-slate-400 block">Actual Spend</span>
              <span
                className={`text-base font-bold font-mono ${
                  fin.totalActualCost > mission.budget ? 'text-rose-600' : 'text-indigo-600'
                }`}
              >
                {formatCurrency(fin.totalActualCost)}
              </span>
            </div>
            <div>
              <span className="text-[11px] font-semibold uppercase text-emerald-600 block">Pod Revenue</span>
              <span className="text-base font-bold font-mono text-emerald-700">
                {formatCurrency(fin.totalRevenue)}
              </span>
            </div>
            <div>
              <span className="text-[11px] font-semibold uppercase text-slate-400 block">Net Return</span>
              <span
                className={`text-base font-bold font-mono ${
                  fin.netCommercialReturn >= 0 ? 'text-emerald-700' : 'text-amber-700'
                }`}
              >
                {fin.netCommercialReturn >= 0 ? '+' : ''}
                {formatCurrency(fin.netCommercialReturn)}
              </span>
            </div>
          </div>
        </div>

        {/* Workspace Navigation Tabs */}
        <div className="flex items-center gap-2 mt-6 pt-5 border-t border-slate-100 overflow-x-auto">
          <button
            onClick={() => setActiveSubTab('pods')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
              activeSubTab === 'pods'
                ? 'bg-indigo-600 text-white shadow-2xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Layers className="w-4 h-4" />
            Delivery Pods ({mission.pods?.length || 0})
          </button>

          <button
            onClick={() => setActiveSubTab('revenues')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
              activeSubTab === 'revenues'
                ? 'bg-emerald-600 text-white shadow-2xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <BadgeDollarSign className="w-4 h-4" />
            Revenue Ledger ({mission.revenues?.length || 0})
          </button>

          <button
            onClick={() => setActiveSubTab('costs')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
              activeSubTab === 'costs'
                ? 'bg-indigo-600 text-white shadow-2xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Receipt className="w-4 h-4" />
            Cost & Co-Investment Ledger ({mission.expenses?.length || 0})
          </button>

          <button
            onClick={() => setActiveSubTab('report')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
              activeSubTab === 'report'
                ? 'bg-indigo-600 text-white shadow-2xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            Mission KPI & Financial Report
          </button>
        </div>
      </div>

      {/* TAB 1: DELIVERY PODS (Unit of Delivery in SISTEM) */}
      {activeSubTab === 'pods' && (
        <div className="space-y-5">
          {editable && (
            <form
              onSubmit={submitPod}
              className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Plus className="w-4 h-4 text-indigo-600" />
                  Add Delivery Pod (Sandbox Workstream)
                </h3>
                <span className="text-[11px] text-slate-500">
                  Pods test specific hypotheses in real-world sandboxes toward the Mission Headline KPI
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
                <div className="lg:col-span-2">
                  <label className="block text-[11px] font-semibold text-slate-500 uppercase mb-1">
                    Pod Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={podTitle}
                    onChange={(e) => setPodTitle(e.target.value)}
                    placeholder="e.g., Pod 6: Digital Biomarker Triage"
                    className="w-full text-sm px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div className="lg:col-span-2">
                  <label className="block text-[11px] font-semibold text-slate-500 uppercase mb-1">
                    Testable Hypothesis / Operational Focus
                  </label>
                  <input
                    type="text"
                    value={podHypothesis}
                    onChange={(e) => setPodHypothesis(e.target.value)}
                    placeholder="e.g., Reduces hospital readmission by 25%..."
                    className="w-full text-sm px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 uppercase mb-1">
                    Est. Budget (RM)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={podEstCost}
                    onChange={(e) => setPodEstCost(e.target.value)}
                    placeholder="250000"
                    className="w-full text-sm px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    type="submit"
                    className="w-full py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl shadow-2xs transition-colors"
                  >
                    Create Pod
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 uppercase mb-1">
                    Lead Partner / Anchor Entity
                  </label>
                  <input
                    type="text"
                    value={podPartner}
                    onChange={(e) => setPodPartner(e.target.value)}
                    placeholder={mission.missionDriverOrEnabler}
                    className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 uppercase mb-1">
                    Initial Actual Spend (RM)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={podActualCost}
                    onChange={(e) => setPodActualCost(e.target.value)}
                    placeholder="0"
                    className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-emerald-700 uppercase mb-1">
                    Target Commercial Revenue (RM)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={podTargetRevenue}
                    onChange={(e) => setPodTargetRevenue(e.target.value)}
                    placeholder="500000"
                    className="w-full text-xs px-3 py-2 bg-emerald-50/40 border border-emerald-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono"
                  />
                </div>
              </div>
            </form>
          )}

          {/* Pods Cards / Table */}
              mission.pods.map((pod) => {
                const podActualRev = Number(pod.actualRevenue) || 0;
                const podTargetRev = Number(pod.targetRevenue) || 0;
                const podActualCost = Number(pod.actualCost) || 0;
                const podNetReturn = podActualRev - podActualCost;
                const revTargetPct = podTargetRev > 0 ? Math.min(100, Math.round((podActualRev / podTargetRev) * 100)) : 0;
                const maxBarVal = Math.max(podActualRev, podActualCost, podTargetRev, 1);

                return (
                <div
                  key={pod.id}
                  className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-2xs hover:border-indigo-200 transition-all space-y-4"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="space-y-1.5 max-w-2xl">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[11px] font-mono font-bold text-slate-400">{pod.id}</span>
                        <h4 className="text-base font-bold text-slate-900">{pod.title}</h4>
                        {pod.evidenceVerified ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full">
                            <FileCheck2 className="w-3 h-3" />
                            Verified ({pod.verifiedBy})
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                            Pending Independent Audit
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-600 italic">“{pod.hypothesis}”</p>
                      <div className="text-xs text-slate-500">
                        Lead Partner: <strong className="text-slate-800">{pod.leadPartner}</strong>
                      </div>
                    </div>

                    {/* Controls & Financials */}
                    <div className="flex flex-wrap items-center gap-4">
                      {/* Pod Status */}
                      <div>
                        <span className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Pod Status</span>
                        {editable ? (
                          <select
                            value={pod.status}
                            onChange={(e) => {
                              const nextSt = e.target.value;
                              const nextProg = nextSt === 'Validated' ? 100 : pod.progress;
                              onUpdatePod({ ...pod, status: nextSt, progress: nextProg });
                            }}
                            className="text-xs font-semibold bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-800"
                          >
                            {POD_STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800">
                            {pod.status}
                          </span>
                        )}
                      </div>

                      {/* Completion Slider */}
                      <div>
                        <span className="block text-[10px] font-bold uppercase text-slate-400 mb-1">
                          Completion ({pod.progress}%)
                        </span>
                        <div className="flex items-center gap-2">
                          {editable ? (
                            <input
                              type="range"
                              min="0"
                              max="100"
                              step="5"
                              value={pod.progress}
                              onChange={(e) => {
                                const val = Number(e.target.value);
                                onUpdatePod({
                                  ...pod,
                                  progress: val,
                                  status: val === 100 && pod.status === 'Scoping' ? 'Evidence Review' : pod.progress === 0 && val > 0 ? 'Sandbox Active' : pod.status,
                                });
                              }}
                              className="w-24 accent-indigo-600 cursor-pointer"
                            />
                          ) : (
                            <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                              <div className="h-full bg-indigo-600" style={{ width: `${pod.progress}%` }} />
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Est vs Actual Cost */}
                      <div className="text-right">
                        <span className="block text-[10px] font-bold uppercase text-slate-400 mb-1">
                          Actual / Est Cost (RM)
                        </span>
                        <div className="flex items-center gap-1.5 font-mono text-xs">
                          {editable ? (
                            <input
                              type="number"
                              min="0"
                              value={pod.actualCost}
                              onChange={(e) =>
                                onUpdatePod({ ...pod, actualCost: Number(e.target.value) || 0 })
                              }
                              className="w-24 text-right px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg font-bold text-slate-900"
                            />
                          ) : (
                            <span className="font-bold text-slate-900">{formatCurrency(pod.actualCost)}</span>
                          )}
                          <span className="text-slate-400">/ {formatCurrency(pod.estCost)}</span>
                        </div>
                      </div>

                      {/* Evidence Audit Button (Governance Rule Enforced) */}
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => onTogglePodEvidence(pod.id)}
                          disabled={mission.stage === 'Closed · Institutionalised'}
                          className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                            pod.evidenceVerified
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                              : canVerifyEvidence
                              ? 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
                              : 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                          }`}
                          title={
                            canVerifyEvidence
                              ? 'Evidence Lead / Steering Comm: Verify Pod Sandbox Evidence'
                              : 'SISTEM Governance Rule: Only Evidence & Measurement Lead or Steering Committee can verify Pod evidence'
                          }
                        >
                          {pod.evidenceVerified ? 'Verified ✓' : 'Verify Evidence'}
                        </button>

                        {editable && (
                          <button
                            onClick={() => onDeletePod(pod.id)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg transition-colors"
                            title="Delete Pod"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Pod Revenue & Commercial Margin Strip */}
                  <div className="pt-3 border-t border-slate-100 bg-slate-50/80 -mx-5 -mb-5 px-5 py-3.5 rounded-b-2xl grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                    <div className="lg:col-span-5 flex flex-wrap items-center gap-4 text-xs">
                      <div>
                        <span className="text-[10px] font-bold uppercase text-emerald-700 block">
                          Actual Revenue ({revTargetPct}% of Target)
                        </span>
                        <div className="flex items-center gap-1.5 font-mono mt-0.5">
                          <span className="font-bold text-emerald-700 text-sm">
                            {formatCurrency(podActualRev)}
                          </span>
                          <span className="text-slate-400">/</span>
                          {editable ? (
                            <input
                              type="number"
                              min="0"
                              aria-label="Target Revenue"
                              value={podTargetRev}
                              onChange={(e) =>
                                onUpdatePod({ ...pod, targetRevenue: Number(e.target.value) || 0 })
                              }
                              className="w-24 text-right px-2 py-0.5 bg-white border border-slate-200 rounded-md text-xs text-slate-700"
                              title="Edit Target Revenue (RM)"
                            />
                          ) : (
                            <span className="text-slate-600">{formatCurrency(podTargetRev)}</span>
                          )}
                        </div>
                      </div>

                      <div className="pl-3 border-l border-slate-200">
                        <span className="text-[10px] font-bold uppercase text-slate-400 block">
                          Net Margin / ROI
                        </span>
                        <span
                          className={`font-mono font-bold text-sm mt-0.5 block ${
                            podNetReturn >= 0 ? 'text-emerald-700' : 'text-amber-700'
                          }`}
                        >
                          {podNetReturn >= 0 ? '+' : ''}
                          {formatCurrency(podNetReturn)}
                        </span>
                      </div>
                    </div>

                    {/* Visual Revenue-to-Cost Comparison Bar */}
                    <div className="lg:col-span-5 space-y-1.5">
                      <div className="flex items-center justify-between text-[10px] font-semibold">
                        <span className="text-emerald-700">Revenue: {formatCurrency(podActualRev)}</span>
                        <span className="text-indigo-700">Cost: {formatCurrency(podActualCost)}</span>
                      </div>
                      <div className="space-y-1">
                        <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                            style={{ width: `${Math.round((podActualRev / maxBarVal) * 100)}%` }}
                          />
                        </div>
                        <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-indigo-500 rounded-full transition-all duration-300"
                            style={{ width: `${Math.round((podActualCost / maxBarVal) * 100)}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-2 flex lg:justify-end">
                      <button
                        type="button"
                        onClick={() => {
                          setRevPodId(pod.id);
                          setActiveSubTab('revenues');
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors"
                      >
                        + Log Revenue
                      </button>
                    </div>
                  </div>
                </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* TAB 2: COMMERCIAL REVENUE LEDGER */}
      {activeSubTab === 'revenues' && (
        <div className="space-y-5">
          {editable && (
            <form
              onSubmit={submitRevenue}
              className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <BadgeDollarSign className="w-4 h-4 text-emerald-600" />
                  Record Commercial Revenue / Off-Take Inflow
                </h3>
                <span className="text-[11px] text-slate-500">
                  Linked entries automatically update the Delivery Pod&apos;s Actual Revenue & Net Return
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
                <div className="lg:col-span-2">
                  <label className="block text-[11px] font-semibold text-slate-500 uppercase mb-1">
                    Revenue Description *
                  </label>
                  <input
                    type="text"
                    required
                    value={revTitle}
                    onChange={(e) => setRevTitle(e.target.value)}
                    placeholder="e.g., Anchor Hospital Licensing & Sensor Off-Take"
                    className="w-full text-sm px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 uppercase mb-1">
                    Revenue Stream
                  </label>
                  <select
                    value={revStream}
                    onChange={(e) => setRevStream(e.target.value)}
                    className="w-full text-sm px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    {REVENUE_STREAMS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 uppercase mb-1">
                    Linked Delivery Pod
                  </label>
                  <select
                    value={revPodId}
                    onChange={(e) => setRevPodId(e.target.value)}
                    className="w-full text-sm px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="">Mission-Wide Commercial Revenue</option>
                    {(mission.pods || []).map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 uppercase mb-1">
                    Amount (RM) *
                  </label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={revAmount}
                    onChange={(e) => setRevAmount(e.target.value)}
                    placeholder="120000"
                    className="w-full text-sm px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    type="submit"
                    className="w-full py-2 px-4 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-xl shadow-2xs transition-colors"
                  >
                    Add Revenue
                  </button>
                </div>
              </div>
              <div className="max-w-xs">
                <label className="block text-[11px] font-semibold text-slate-500 uppercase mb-1">
                  Recognition Date
                </label>
                <input
                  type="date"
                  value={revDate}
                  onChange={(e) => setRevDate(e.target.value)}
                  className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
            </form>
          )}

          {/* Revenue Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-200/90">
              <span className="text-[11px] font-semibold text-slate-500 uppercase">Target Pod Revenue</span>
              <p className="text-lg font-bold text-slate-900 font-mono mt-1">
                {formatCurrency(fin.podsTargetRevenueSum)}
              </p>
            </div>
            <div className="bg-emerald-50/70 p-4 rounded-2xl border border-emerald-200">
              <span className="text-[11px] font-semibold text-emerald-700 uppercase">Total Actual Revenue</span>
              <p className="text-lg font-bold text-emerald-900 font-mono mt-1">
                {formatCurrency(fin.totalRevenue)}
              </p>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-200/90">
              <span className="text-[11px] font-semibold text-indigo-600 uppercase">Total Mission Spend</span>
              <p className="text-lg font-bold text-indigo-900 font-mono mt-1">
                {formatCurrency(fin.totalActualCost)}
              </p>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-200/90">
              <span className="text-[11px] font-semibold text-slate-500 uppercase">Net Commercial Return</span>
              <p
                className={`text-lg font-bold font-mono mt-1 ${
                  fin.netCommercialReturn >= 0 ? 'text-emerald-700' : 'text-amber-700'
                }`}
              >
                {fin.netCommercialReturn >= 0 ? '+' : ''}
                {formatCurrency(fin.netCommercialReturn)}
              </p>
            </div>
          </div>

          {/* Revenue Ledger Table */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
            {!mission.revenues || mission.revenues.length === 0 ? (
              <div className="p-10 text-center text-sm text-slate-500">
                No commercial revenue entries recorded yet.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      <th className="py-3 px-6">Date</th>
                      <th className="py-3 px-4">Description</th>
                      <th className="py-3 px-4">Revenue Stream</th>
                      <th className="py-3 px-4">Linked Pod</th>
                      <th className="py-3 px-4 text-right">Amount (RM)</th>
                      {editable && <th className="py-3 px-6 text-right">Action</th>}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {mission.revenues.map((rev) => {
                      const linkedPod = (mission.pods || []).find((p) => p.id === rev.podId);
                      return (
                        <tr key={rev.id} className="hover:bg-slate-50/70">
                          <td className="py-3.5 px-6 text-xs font-mono text-slate-500">{rev.date}</td>
                          <td className="py-3.5 px-4 font-semibold text-slate-900">{rev.title}</td>
                          <td className="py-3.5 px-4">
                            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                              {rev.stream}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-xs text-slate-600">
                            {linkedPod ? linkedPod.title : <span className="text-slate-400">Mission-Wide</span>}
                          </td>
                          <td className="py-3.5 px-4 text-right font-mono text-xs font-bold text-emerald-700">
                            +{formatCurrency(rev.amount)}
                          </td>
                          {editable && (
                            <td className="py-3.5 px-6 text-right">
                              <button
                                onClick={() => onDeleteRevenue(rev.id)}
                                className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg transition-colors"
                                title="Delete Revenue Entry"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          )}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: COST & CO-INVESTMENT LEDGER */}
      {activeSubTab === 'costs' && (
        <div className="space-y-5">
          {editable && (
            <form
              onSubmit={submitExpense}
              className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4"
            >
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Plus className="w-4 h-4 text-indigo-600" />
                Record Mission Cost or Anchor Co-Investment
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
                <div className="lg:col-span-2">
                  <label className="block text-[11px] font-semibold text-slate-500 uppercase mb-1">
                    Item Description *
                  </label>
                  <input
                    type="text"
                    required
                    value={expDesc}
                    onChange={(e) => setExpDesc(e.target.value)}
                    placeholder="e.g., NTIS Clinical Testbed Equipment"
                    className="w-full text-sm px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 uppercase mb-1">
                    Funding Source
                  </label>
                  <select
                    value={expFunding}
                    onChange={(e) => setExpFunding(e.target.value)}
                    className="w-full text-sm px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    {FUNDING_SOURCES.map((fs) => (
                      <option key={fs} value={fs}>
                        {fs}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 uppercase mb-1">
                    Category
                  </label>
                  <select
                    value={expCategory}
                    onChange={(e) => setExpCategory(e.target.value)}
                    className="w-full text-sm px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    {EXPENSE_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 uppercase mb-1">
                    Amount (RM) *
                  </label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={expAmount}
                    onChange={(e) => setExpAmount(e.target.value)}
                    placeholder="50000"
                    className="w-full text-sm px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    type="submit"
                    className="w-full py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl shadow-2xs transition-colors"
                  >
                    Add Ledger Entry
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 uppercase mb-1">
                    Linked Delivery Pod
                  </label>
                  <select
                    value={expPodId}
                    onChange={(e) => setExpPodId(e.target.value)}
                    className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    <option value="">Mission-Wide Orchestration Cost</option>
                    {(mission.pods || []).map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 uppercase mb-1">
                    Transaction Date
                  </label>
                  <input
                    type="date"
                    value={expDate}
                    onChange={(e) => setExpDate(e.target.value)}
                    className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>
            </form>
          )}

          {/* Co-Investment Split Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-200/90">
              <span className="text-[11px] font-semibold text-slate-500 uppercase">Pod Direct Costs</span>
              <p className="text-lg font-bold text-slate-900 font-mono mt-1">
                {formatCurrency(fin.podsActualSum)}
              </p>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-200/90">
              <span className="text-[11px] font-semibold text-indigo-600 uppercase">MRANTI / Public Grant</span>
              <p className="text-lg font-bold text-indigo-900 font-mono mt-1">
                {formatCurrency(fin.publicGrantExpenses)}
              </p>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-200/90">
              <span className="text-[11px] font-semibold text-teal-600 uppercase">Anchor Co-Investment</span>
              <p className="text-lg font-bold text-teal-900 font-mono mt-1">
                {formatCurrency(fin.anchorCoInvestExpenses)}
              </p>
            </div>
            <div className="bg-indigo-50/70 p-4 rounded-2xl border border-indigo-200">
              <span className="text-[11px] font-semibold text-indigo-800 uppercase">Combined Mission Spend</span>
              <p className="text-lg font-bold text-indigo-950 font-mono mt-1">
                {formatCurrency(fin.totalActualCost)}
              </p>
            </div>
          </div>

          {/* Ledger Table */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
            {!mission.expenses || mission.expenses.length === 0 ? (
              <div className="p-10 text-center text-sm text-slate-500">
                No itemized ledger entries recorded yet.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      <th className="py-3 px-6">Date</th>
                      <th className="py-3 px-4">Description</th>
                      <th className="py-3 px-4">Funding Source</th>
                      <th className="py-3 px-4">Category</th>
                      <th className="py-3 px-4">Pod</th>
                      <th className="py-3 px-4 text-right">Amount (RM)</th>
                      {editable && <th className="py-3 px-6 text-right">Action</th>}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {mission.expenses.map((exp) => {
                      const linkedPod = (mission.pods || []).find((p) => p.id === exp.podId);
                      const isAnchor = exp.fundingSource === 'Anchor Private Co-Investment';
                      return (
                        <tr key={exp.id} className="hover:bg-slate-50/70">
                          <td className="py-3.5 px-6 text-xs font-mono text-slate-500">{exp.date}</td>
                          <td className="py-3.5 px-4 font-semibold text-slate-900">{exp.description}</td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                                isAnchor
                                  ? 'bg-teal-50 text-teal-800 border border-teal-200'
                                  : 'bg-indigo-50 text-indigo-800 border border-indigo-200'
                              }`}
                            >
                              {exp.fundingSource}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-xs text-slate-600">{exp.category}</td>
                          <td className="py-3.5 px-4 text-xs text-slate-600">
                            {linkedPod ? linkedPod.title : <span className="text-slate-400">Mission-Wide</span>}
                          </td>
                          <td className="py-3.5 px-4 text-right font-mono text-xs font-bold text-slate-900">
                            {formatCurrency(exp.amount)}
                          </td>
                          {editable && (
                            <td className="py-3.5 px-6 text-right">
                              <button
                                onClick={() => onDeleteExpense(exp.id)}
                                className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          )}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: PER-MISSION KPI, EVIDENCE & FINANCIAL REPORT */}
      {activeSubTab === 'report' && (
        <div className="space-y-6">
          {/* Export Action Bar */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                MRANTI SISTEM Mission Evidence & Financial Dossier
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Live Stage-Gate SG1–SG6 audit log, Headline Metric trajectory, and Pod cost breakdown for{' '}
                <strong>{mission.name}</strong>
              </p>
            </div>
            <button
              onClick={handleExportCSV}
              className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold rounded-xl shadow-2xs transition-colors self-start sm:self-auto"
            >
              <FileSpreadsheet className="w-4 h-4 text-teal-400" />
              Export SISTEM CSV Dossier
            </button>
          </div>

          {/* Headline Metric Trajectory Card */}
          {mission.headlineMetric && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    Mission Headline Metric (Baseline → Target Trajectory)
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 mt-1">
                    {mission.headlineMetric.indicator}
                  </h3>
                </div>

                {editable && (
                  <button
                    onClick={() => {
                      if (isEditingKpi) {
                        onUpdateHeadlineMetric({
                          ...mission.headlineMetric,
                          current: kpiCurrent,
                          progressPct: Number(kpiProgress) || 0,
                        });
                      } else {
                        setKpiCurrent(mission.headlineMetric.current);
                        setKpiProgress(mission.headlineMetric.progressPct);
                      }
                      setIsEditingKpi(!isEditingKpi);
                    }}
                    className="px-3 py-1.5 text-xs font-semibold bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded-xl border border-indigo-200"
                  >
                    {isEditingKpi ? 'Save Metric Progress' : 'Update Metric Reading'}
                  </button>
                )}
              </div>

              {isEditingKpi ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                      Current Sandbox / Field Reading
                    </label>
                    <input
                      type="text"
                      value={kpiCurrent}
                      onChange={(e) => setKpiCurrent(e.target.value)}
                      className="w-full text-sm px-3 py-2 bg-white border border-slate-200 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                      Target Achievement Progress ({kpiProgress}%)
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      step="5"
                      value={kpiProgress}
                      onChange={(e) => setKpiProgress(e.target.value)}
                      className="w-full accent-indigo-600 mt-2"
                    />
                  </div>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                    <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/70">
                      <span className="text-[10px] font-bold uppercase text-slate-400 block">Starting Baseline</span>
                      <span className="text-sm font-bold text-slate-800 mt-0.5 block">
                        {mission.headlineMetric.baseline}
                      </span>
                    </div>
                    <div className="bg-indigo-50/70 p-3.5 rounded-xl border border-indigo-200">
                      <span className="text-[10px] font-bold uppercase text-indigo-600 block">Current Measured</span>
                      <span className="text-sm font-bold text-indigo-950 mt-0.5 block">
                        {mission.headlineMetric.current}
                      </span>
                    </div>
                    <div className="bg-teal-50/70 p-3.5 rounded-xl border border-teal-200">
                      <span className="text-[10px] font-bold uppercase text-teal-700 block">Mission Target</span>
                      <span className="text-sm font-bold text-teal-950 mt-0.5 block">
                        {mission.headlineMetric.target}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-indigo-600 to-teal-500 rounded-full transition-all duration-500"
                        style={{ width: `${mission.headlineMetric.progressPct}%` }}
                      />
                    </div>
                    <span className="text-xs font-extrabold text-slate-800">
                      {mission.headlineMetric.progressPct}% to Target
                    </span>
                  </div>
                </>
              )}
            </div>
          )}

          {/* Budget Burn & Category Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">
                Mission Budget Burn & Commercial Position
              </h3>
              <div className="flex items-end justify-between mb-2">
                <div>
                  <span className="text-3xl font-extrabold text-slate-900">{fin.utilizationPct}%</span>
                  <span className="text-xs text-slate-500 ml-2">of committed budget utilised</span>
                </div>
                <span
                  className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                    fin.netCommercialReturn >= 0
                      ? 'bg-emerald-100 text-emerald-700'
                      : fin.utilizationPct > 100
                      ? 'bg-rose-100 text-rose-700'
                      : 'bg-amber-100 text-amber-700'
                  }`}
                >
                  {fin.netCommercialReturn >= 0 ? 'Commercial Surplus' : 'Net Investment Phase'}
                </span>
              </div>
              <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden mb-5">
                <div
                  className={`h-full rounded-full ${
                    fin.utilizationPct > 100 ? 'bg-rose-500' : 'bg-indigo-600'
                  }`}
                  style={{ width: `${Math.min(100, fin.utilizationPct)}%` }}
                />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-100 text-xs">
                <div>
                  <span className="text-slate-400 block">Committed</span>
                  <span className="font-mono font-bold text-slate-900 text-sm">
                    {formatCurrency(mission.budget)}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block">Actual Spend</span>
                  <span className="font-mono font-bold text-indigo-600 text-sm">
                    {formatCurrency(fin.totalActualCost)}
                  </span>
                </div>
                <div>
                  <span className="text-emerald-600 block">Revenue Gen.</span>
                  <span className="font-mono font-bold text-emerald-700 text-sm">
                    {formatCurrency(fin.totalRevenue)}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block">Net Position</span>
                  <span
                    className={`font-mono font-bold text-sm ${
                      fin.netCommercialReturn >= 0 ? 'text-emerald-600' : 'text-amber-600'
                    }`}
                  >
                    {fin.netCommercialReturn >= 0 ? '+' : ''}
                    {formatCurrency(fin.netCommercialReturn)}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">
                Spend Breakdown by SISTEM Category
              </h3>
              {categoryBreakdown.length === 0 ? (
                <p className="text-xs text-slate-500 py-8 text-center">No spend recorded yet.</p>
              ) : (
                <div className="space-y-3.5">
                  <div className="w-full h-3.5 rounded-full overflow-hidden flex bg-slate-100">
                    {categoryBreakdown.map((cat, idx) => (
                      <div
                        key={cat.name}
                        style={{ width: `${cat.pct}%` }}
                        className={catColors[idx % catColors.length]}
                      />
                    ))}
                  </div>
                  <div className="space-y-2 pt-2">
                    {categoryBreakdown.map((cat, idx) => (
                      <div key={cat.name} className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <span className={`w-2.5 h-2.5 rounded-full ${catColors[idx % catColors.length]}`} />
                          <span className="font-semibold text-slate-700">{cat.name}</span>
                        </div>
                        <div className="font-mono">
                          <span className="font-bold text-slate-900">{formatCurrency(cat.amount)}</span>
                          <span className="text-slate-400 ml-2">({cat.pct}%)</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Pod-by-Pod Revenue vs. Cost Financial Table */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <Coins className="w-4 h-4 text-emerald-600" />
                Pod-by-Pod Revenue vs. Cost Financial Breakdown
              </h3>
              <span className="text-xs text-slate-500">Commercial ROI per Sandbox Pod</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th className="py-3 px-6">Delivery Pod</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actual Cost (RM)</th>
                    <th className="py-3 px-4 text-right">Target Revenue (RM)</th>
                    <th className="py-3 px-4 text-right">Actual Revenue (RM)</th>
                    <th className="py-3 px-6 text-right">Net Margin (RM)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {(mission.pods || []).map((p) => {
                    const pCost = Number(p.actualCost) || 0;
                    const pTargetRev = Number(p.targetRevenue) || 0;
                    const pActualRev = Number(p.actualRevenue) || 0;
                    const pNet = pActualRev - pCost;
                    return (
                      <tr key={p.id} className="hover:bg-slate-50/70">
                        <td className="py-3.5 px-6 font-bold text-slate-900">{p.title}</td>
                        <td className="py-3.5 px-4 text-slate-600">{p.status}</td>
                        <td className="py-3.5 px-4 text-right font-mono text-slate-800">
                          {formatCurrency(pCost)}
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono text-slate-500">
                          {formatCurrency(pTargetRev)}
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono font-bold text-emerald-700">
                          {formatCurrency(pActualRev)}
                        </td>
                        <td
                          className={`py-3.5 px-6 text-right font-mono font-bold ${
                            pNet >= 0 ? 'text-emerald-700' : 'text-amber-700'
                          }`}
                        >
                          {pNet >= 0 ? '+' : ''}
                          {formatCurrency(pNet)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Stage-Gate Governance Audit Log */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Flag className="w-4 h-4 text-indigo-600" />
              Stage-Gate (SG1–SG6) Governance Decision Log
            </h3>
            {!mission.gateLog || mission.gateLog.length === 0 ? (
              <p className="text-xs text-slate-500">No stage-gate decisions recorded yet.</p>
            ) : (
              <div className="space-y-3">
                {mission.gateLog.map((entry, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 text-xs"
                  >
                    <div className="flex items-start gap-3">
                      <span className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white font-bold shrink-0">
                        {entry.gate}
                      </span>
                      <div>
                        <div className="font-bold text-slate-900">
                          Decision: <span className="text-emerald-700">{entry.decision}</span> · Approved by{' '}
                          {entry.approver}
                        </div>
                        <p className="text-slate-600 mt-0.5">{entry.notes}</p>
                      </div>
                    </div>
                    <span className="font-mono text-slate-400 shrink-0">{entry.date}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 4. CREATE / EDIT MISSION MODAL (Dual-Track NMI & IMI)
// ============================================================================

function MissionFormModal({ isOpen, initialData, users, currentUser, onClose, onSave }) {
  const [name, setName] = useState(initialData?.name || '');
  const [track, setTrack] = useState(initialData?.track || 'NMI');
  const [missionOwnerEntity, setMissionOwnerEntity] = useState(
    initialData?.missionOwnerEntity || 'Ministry of Health (MOH)'
  );
  const [missionDriverOrEnabler, setMissionDriverOrEnabler] = useState(
    initialData?.missionDriverOrEnabler || 'Private Sector Anchor Consortium'
  );
  const [leadUserId, setLeadUserId] = useState(initialData?.leadUserId || 'u2');
  const [anchorRepId, setAnchorRepId] = useState(initialData?.anchorRepId || 'u4');
  const [startDate, setStartDate] = useState(
    initialData?.startDate || new Date().toISOString().split('T')[0]
  );
  const [targetEndDate, setTargetEndDate] = useState(initialData?.targetEndDate || '2026-12-31');
  const [budget, setBudget] = useState(initialData?.budget || 1500000);
  const [stage, setStage] = useState(initialData?.stage || 'S1 · Challenge Definition');
  const [description, setDescription] = useState(initialData?.description || '');

  // Headline KPI fields
  const [kpiIndicator, setKpiIndicator] = useState(
    initialData?.headlineMetric?.indicator || 'Target Outcome Indicator'
  );
  const [kpiBaseline, setKpiBaseline] = useState(initialData?.headlineMetric?.baseline || 'Baseline (2026)');
  const [kpiTarget, setKpiTarget] = useState(initialData?.headlineMetric?.target || 'Target Outcome by 2030');

  if (!isOpen) return null;

  const trackCfg = MISSION_TRACKS[track];

  const handleTrackSwitch = (newTrack) => {
    setTrack(newTrack);
    if (!initialData) {
      if (newTrack === 'NMI') {
        setMissionOwnerEntity('Lead Ministry (e.g., MOSTI / MOH)');
        setMissionDriverOrEnabler('Private Sector Anchor Consortium');
      } else {
        setMissionOwnerEntity('Industry Anchor (e.g., E&E / BioTech Consortium)');
        setMissionDriverOrEnabler('Enabler Ministry (e.g., MITI / MOSTI)');
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSave({
      name: name.trim(),
      track,
      missionOwnerEntity: missionOwnerEntity.trim(),
      missionDriverOrEnabler: missionDriverOrEnabler.trim(),
      leadUserId,
      anchorRepId,
      startDate,
      targetEndDate,
      budget: Number(budget) || 0,
      stage,
      description: description.trim(),
      headlineMetric: {
        indicator: kpiIndicator.trim(),
        baseline: kpiBaseline.trim(),
        current: initialData?.headlineMetric?.current || kpiBaseline.trim(),
        target: kpiTarget.trim(),
        progressPct: initialData?.headlineMetric?.progressPct || 15,
      },
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-2xl w-full overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-150">
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {initialData ? `Edit SISTEM Mission (${initialData.id})` : 'Key In New MRANTI SISTEM Mission'}
            </h2>
            <p className="text-xs text-slate-500">
              Select NMI (Government-led) or IMI (Industry-led) track and define the Headline KPI
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          {/* Dual Track Selector */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
              SISTEM Mission Track *
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {['NMI', 'IMI'].map((tr) => {
                const cfg = MISSION_TRACKS[tr];
                const selected = track === tr;
                return (
                  <button
                    type="button"
                    key={tr}
                    onClick={() => handleTrackSwitch(tr)}
                    className={`p-3.5 rounded-xl border text-left transition-all ${
                      selected
                        ? 'bg-indigo-50/80 border-indigo-600 ring-1 ring-indigo-600'
                        : 'bg-white border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-slate-900">
                        {tr} · {cfg.name}
                      </span>
                      <span className={`w-2.5 h-2.5 rounded-full ${cfg.dot}`} />
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1">
                      {cfg.ownerLabel} · {cfg.driverLabel}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
              Mission Title *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., National Circular Plastics & Bio-Materials Mission"
              className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                {trackCfg.ownerLabel} *
              </label>
              <input
                type="text"
                required
                value={missionOwnerEntity}
                onChange={(e) => setMissionOwnerEntity(e.target.value)}
                className="w-full text-sm px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                {trackCfg.driverLabel} *
              </label>
              <input
                type="text"
                required
                value={missionDriverOrEnabler}
                onChange={(e) => setMissionDriverOrEnabler(e.target.value)}
                className="w-full text-sm px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* Headline KPI Charter Block */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
            <span className="text-xs font-bold text-indigo-700 uppercase block">
              Mission Charter Headline Metric (SG2 Requirement)
            </span>
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Primary Impact Indicator
              </label>
              <input
                type="text"
                required
                value={kpiIndicator}
                onChange={(e) => setKpiIndicator(e.target.value)}
                placeholder="e.g., Pre-frailty prevalence among adults aged 60+"
                className="w-full text-xs px-3 py-2 bg-white border border-slate-200 rounded-lg"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">Baseline</label>
                <input
                  type="text"
                  required
                  value={kpiBaseline}
                  onChange={(e) => setKpiBaseline(e.target.value)}
                  placeholder="e.g., 60% Baseline"
                  className="w-full text-xs px-3 py-2 bg-white border border-slate-200 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">Target</label>
                <input
                  type="text"
                  required
                  value={kpiTarget}
                  onChange={(e) => setKpiTarget(e.target.value)}
                  placeholder="e.g., <50% Target by 2030"
                  className="w-full text-xs px-3 py-2 bg-white border border-slate-200 rounded-lg"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Committed Budget (RM) *
              </label>
              <input
                type="number"
                min="0"
                required
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full text-sm px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Initial SISTEM Stage
              </label>
              <select
                value={stage}
                onChange={(e) => setStage(e.target.value)}
                className="w-full text-sm px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
              >
                {SISTEM_STAGES.map((s) => (
                  <option key={s.label} value={s.label}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Target Completion
              </label>
              <input
                type="date"
                required
                value={targetEndDate}
                onChange={(e) => setTargetEndDate(e.target.value)}
                className="w-full text-sm px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                MRANTI Pilot Lead
              </label>
              <select
                value={leadUserId}
                onChange={(e) => setLeadUserId(e.target.value)}
                className="w-full text-sm px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
              >
                {users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Assigned Anchor Rep
              </label>
              <select
                value={anchorRepId}
                onChange={(e) => setAnchorRepId(e.target.value)}
                className="w-full text-sm px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
              >
                {users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
              Mission Mandate & Challenge Statement
            </label>
            <textarea
              rows="2"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the systemic challenge, sandbox scope, and intended national/industry outcome..."
              className="w-full text-sm px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-xs transition-colors"
            >
              {initialData ? 'Save Mission Changes' : 'Create SISTEM Mission'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
