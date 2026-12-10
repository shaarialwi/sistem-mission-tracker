import React, { useState, useMemo } from 'react';
import {
  LayoutDashboard,
  FolderKanban,
  Plus,
  Search,
  DollarSign,
  CheckCircle2,
  Clock,
  AlertCircle,
  Lock,
  Unlock,
  Trash2,
  ChevronRight,
  ChevronLeft,
  UserCheck,
  ShieldCheck,
  Briefcase,
  Layers,
  Receipt,
  PieChart,
  TrendingUp,
  X,
  Download,
  Flag,
  Target,
  Building2,
  FlaskConical,
  Scale,
  ArrowRight,
  FileCheck2,
  Sparkles,
} from 'lucide-react';

// --- SISTEM PLAYBOOK ROLES & GOVERNANCE ---
const USERS = [
  {
    id: 'u1',
    name: 'Dr. Amina Razak',
    role: 'admin',
    sistemRole: 'Head of Mission (Steering Committee)',
    org: 'MRANTI · Chair',
    avatar: 'AR',
    color: 'bg-indigo-600',
  },
  {
    id: 'u2',
    name: 'Hafiz Shamsudin',
    role: 'user',
    sistemRole: 'Pilot Design Lead (Working Group)',
    org: 'MRANTI Mission Team',
    avatar: 'HS',
    color: 'bg-emerald-600',
  },
  {
    id: 'u3',
    name: 'Mei Ling Tan',
    role: 'user',
    sistemRole: 'Evidence & Measurement Lead',
    org: 'MRANTI Analytics',
    avatar: 'MT',
    color: 'bg-amber-600',
  },
  {
    id: 'u4',
    name: 'Dato’ Azlan Karim',
    role: 'user',
    sistemRole: 'Pod Delivery & Anchor Rep',
    org: 'Private Sector Anchor',
    avatar: 'AK',
    color: 'bg-sky-600',
  },
];

// --- SISTEM 6 STAGES & 6 STAGE-GATES (SG1 - SG6) ---
const SISTEM_STAGES = [
  {
    code: 'S1',
    gate: 'SG1',
    name: 'Challenge Definition',
    shortName: 'S1 · Challenge',
    gateQuestion: 'Is the challenge nationally/industrially critical & measurable?',
    badge: 'bg-slate-100 text-slate-700 border-slate-300',
    dot: 'bg-slate-500',
  },
  {
    code: 'S2',
    gate: 'SG2',
    name: 'Mission Activation & Charter',
    shortName: 'S2 · Charter',
    gateQuestion: 'Are scope, baseline metric, and KPI tree formally endorsed?',
    badge: 'bg-blue-50 text-blue-700 border-blue-200',
    dot: 'bg-blue-500',
  },
  {
    code: 'S3',
    gate: 'SG3',
    name: 'Anchor & Consortium',
    shortName: 'S3 · Anchor',
    gateQuestion: 'Are anchor buyer commitments & co-investment locked in?',
    badge: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    dot: 'bg-indigo-500',
  },
  {
    code: 'S4',
    gate: 'SG4',
    name: 'Innovation Pipeline',
    shortName: 'S4 · Pipeline',
    gateQuestion: 'Are solutions shortlisted and matched to Pod hypotheses?',
    badge: 'bg-violet-50 text-violet-700 border-violet-200',
    dot: 'bg-violet-500',
  },
  {
    code: 'S5',
    gate: 'SG5',
    name: 'Sandbox & Validate (Pods)',
    shortName: 'S5 · Sandbox Pods',
    gateQuestion: 'Do verified Pod results prove operational & commercial viability?',
    badge: 'bg-amber-50 text-amber-800 border-amber-200',
    dot: 'bg-amber-500',
  },
  {
    code: 'S6',
    gate: 'SG6',
    name: 'Commercialise & Scale',
    shortName: 'S6 · Scale',
    gateQuestion: 'Is route-to-market, procurement & replication funded?',
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dot: 'bg-emerald-500',
  },
  {
    code: 'CLOSED',
    gate: 'DONE',
    name: 'Institutionalised & Closed',
    shortName: 'Closed · Institutionalised',
    gateQuestion: 'Mission handed over to permanent ecosystem & archived.',
    badge: 'bg-teal-50 text-teal-800 border-teal-200',
    dot: 'bg-teal-600',
  },
];

const FUNDING_SOURCES = [
  'MRANTI Mission Grant',
  'Anchor Co-Investment',
  'Ministry Allocation',
  'Sandbox & Regulatory',
  'R&D / TTO Transfer',
];

const INITIAL_MISSIONS = [
  {
    id: 'm1',
    code: 'MDI-NMI-01',
    name: 'Healthy Ageing & Preventive Care Systems',
    track: 'NMI',
    missionOwner: 'Ministry of Health (MOH)',
    missionDriver: 'KPJ Healthcare & Sunway Medical Consortium',
    orchestrator: 'MRANTI',
    headlineMetric: 'Reduce pre-frailty prevalence in target cohorts',
    baselineValue: '60% Baseline',
    targetValue: '< 50% by 2030',
    currentMetricProgress: 42,
    description:
      'First flagship NMI mission under SISTEM. Establishing preventative continuity and age-resilient care through 5 live sandbox pods ahead of National Science Council (NSC) institutionalisation.',
    ownerId: 'u2',
    stage: 'S5',
    gateStatus: 'SG4 Approved · SG5 Evidence Review',
    budget: 2500000,
    startDate: '2026-01-15',
    endDate: '2026-12-15',
    gateLog: [
      { gate: 'SG1', decision: 'Approved', date: '2026-01-20', by: 'Dr. Amina Razak', note: 'Aligned with RMK-13 & ASM MDI priority.' },
      { gate: 'SG2', decision: 'Approved', date: '2026-02-10', by: 'Dr. Amina Razak', note: 'MOH endorsed Charter & pre-frailty headline metric.' },
      { gate: 'SG3', decision: 'Approved', date: '2026-03-05', by: 'Dr. Amina Razak', note: 'Anchor commitment ledger signed (RM 1.1M private match).' },
      { gate: 'SG4', decision: 'Approved', date: '2026-04-12', by: 'Dr. Amina Razak', note: '5 Pods matched and cleared for clinical sandbox.' },
    ],
    pods: [
      {
        id: 'pod1',
        code: 'POD-01',
        name: 'Community-Empowered Screening',
        hypothesis: 'Community screening detects NCD risk earlier and reduces late-stage complications.',
        status: 'Validating',
        progress: 75,
        estimatedCost: 480000,
        actualCost: 415000,
        evidenceVerified: true,
      },
      {
        id: 'pod2',
        code: 'POD-02',
        name: 'Preventive Genomics',
        hypothesis: 'Affordable genomic screening identifies chronic disease risk to guide preventive care.',
        status: 'Validating',
        progress: 60,
        estimatedCost: 620000,
        actualCost: 540000,
        evidenceVerified: false,
      },
      {
        id: 'pod3',
        code: 'POD-03',
        name: 'Post-Discharge Care & Remote Monitoring',
        hypothesis: 'Remote monitoring after discharge improves adherence and cuts 30-day readmissions.',
        status: 'Validating',
        progress: 82,
        estimatedCost: 550000,
        actualCost: 495000,
        evidenceVerified: true,
      },
      {
        id: 'pod4',
        code: 'POD-04',
        name: 'Targeted Screening & Primary Intervention',
        hypothesis: 'Targeted primary-care interventions shift spend from acute treatment to prevention.',
        status: 'Validating',
        progress: 50,
        estimatedCost: 420000,
        actualCost: 310000,
        evidenceVerified: false,
      },
      {
        id: 'pod5',
        code: 'POD-05',
        name: 'Community & Home-Based Care',
        hypothesis: 'Tech-enabled home care reduces avoidable hospital visits and supports independent living.',
        status: 'Validating',
        progress: 68,
        estimatedCost: 430000,
        actualCost: 365000,
        evidenceVerified: true,
      },
    ],
    costs: [
      { id: 'c1', podId: 'pod1', title: 'Mobile Biomarker & Point-of-Care Kits', source: 'MRANTI Mission Grant', amount: 245000, date: '2026-04-20' },
      { id: 'c2', podId: 'pod1', title: 'Community Nurse Field Deployment', source: 'Anchor Co-Investment', amount: 170000, date: '2026-05-12' },
      { id: 'c3', podId: 'pod2', title: 'Sequencing Lab Batch Run (500 Pax)', source: 'R&D / TTO Transfer', amount: 540000, date: '2026-06-02' },
      { id: 'c4', podId: 'pod3', title: 'Wearable Telemetry & Clinical Dashboard', source: 'Anchor Co-Investment', amount: 495000, date: '2026-06-18' },
      { id: 'c5', podId: 'pod4', title: 'Primary Care Triage Integration', source: 'Ministry Allocation', amount: 310000, date: '2026-07-08' },
      { id: 'c6', podId: 'pod5', title: 'Home Care Dispatch & Sensor Trial', source: 'Sandbox & Regulatory', amount: 365000, date: '2026-08-01' },
    ],
  },
  {
    id: 'm2',
    code: 'MDI-IMI-02',
    name: 'Smart Agri-Commodity Yield & Traceability',
    track: 'IMI',
    missionOwner: 'Sime Darby & Palm Consortium (Industry Anchor)',
    missionDriver: 'AgriTech Startup & Drone Cluster',
    orchestrator: 'MRANTI (Endorsed by KPK)',
    headlineMetric: 'Increase smallholder fresh fruit bunch yield & EUDR compliance',
    baselineValue: '17.2 t/ha · 22% Traceable',
    targetValue: '21.5 t/ha · 100% Traceable',
    currentMetricProgress: 28,
    description:
      'Industry-led mission capturing global export compliance and precision agronomy value chains through autonomous spraying and digital passport pods.',
    ownerId: 'u4',
    stage: 'S3',
    gateStatus: 'SG2 Approved · Preparing SG3 Anchor Ledger',
    budget: 1800000,
    startDate: '2026-03-01',
    endDate: '2027-02-28',
    gateLog: [
      { gate: 'SG1', decision: 'Approved', date: '2026-03-10', by: 'Dr. Amina Razak', note: 'Strong export demand & industry anchor appetite.' },
      { gate: 'SG2', decision: 'Approved', date: '2026-04-02', by: 'Dr. Amina Razak', note: 'Ministry of Plantation & Commodities endorsement letter secured.' },
    ],
    pods: [
      {
        id: 'pod201',
        code: 'POD-A1',
        name: 'Autonomous Precision Spraying',
        hypothesis: 'Swarm drone application cuts fertiliser wastage by 30% on hilly terrain.',
        status: 'Design',
        progress: 40,
        estimatedCost: 900000,
        actualCost: 340000,
        evidenceVerified: false,
      },
      {
        id: 'pod202',
        code: 'POD-A2',
        name: 'Blockchain EUDR Origin Ledger',
        hypothesis: 'Farm-to-mill geolocation ledger satisfies EU deforestation-free audit rules.',
        status: 'Design',
        progress: 30,
        estimatedCost: 900000,
        actualCost: 210000,
        evidenceVerified: false,
      },
    ],
    costs: [
      { id: 'c201', podId: 'pod201', title: 'BVLOS Sandbox Flight Permits & Airspace', source: 'Sandbox & Regulatory', amount: 140000, date: '2026-04-15' },
      { id: 'c202', podId: 'pod201', title: 'Heavy-Lift Agras Drone Fleet Lease', source: 'Anchor Co-Investment', amount: 200000, date: '2026-05-03' },
      { id: 'c203', podId: 'pod202', title: 'Satellite Polygon Mapping Engine', source: 'MRANTI Mission Grant', amount: 210000, date: '2026-05-22' },
    ],
  },
  {
    id: 'm3',
    code: 'MDI-NMI-03',
    name: 'Autonomous Grid Micro-Storage & EV V2G',
    track: 'NMI',
    missionOwner: 'Ministry of Energy Transition (PETRA)',
    missionDriver: 'TNB & Local Battery OEMs',
    orchestrator: 'MRANTI',
    headlineMetric: 'Peak-load shaving across industrial parks via second-life EV batteries',
    baselineValue: '0 MWh Distributed BESS',
    targetValue: '50 MWh Deployed Across 5 Parks',
    currentMetricProgress: 100,
    description:
      'Completed sandbox validation at MRANTI Park; commercial procurement contracts signed with 3 industrial estates and handed over for national replication.',
    ownerId: 'u3',
    stage: 'CLOSED',
    gateStatus: 'SG6 Passed · Mission Institutionalised',
    budget: 1450000,
    startDate: '2025-02-01',
    endDate: '2026-01-30',
    gateLog: [
      { gate: 'SG1', decision: 'Approved', date: '2025-02-12', by: 'Dr. Amina Razak', note: 'NETR grid resilience priority.' },
      { gate: 'SG2', decision: 'Approved', date: '2025-03-01', by: 'Dr. Amina Razak', note: 'PETRA charter signed.' },
      { gate: 'SG3', decision: 'Approved', date: '2025-04-10', by: 'Dr. Amina Razak', note: 'TNB off-take agreement committed.' },
      { gate: 'SG4', decision: 'Approved', date: '2025-05-15', by: 'Dr. Amina Razak', note: '2 battery chemistry pods selected.' },
      { gate: 'SG5', decision: 'Approved', date: '2025-10-20', by: 'Dr. Amina Razak', note: '99.4% uptime & 18% peak tariff savings verified.' },
      { gate: 'SG6', decision: 'Approved', date: '2026-01-25', by: 'Dr. Amina Razak', note: 'Commercial rollout live; mission closed.' },
    ],
    pods: [
      {
        id: 'pod301',
        code: 'POD-E1',
        name: 'MRANTI Park V2G Microgrid',
        hypothesis: 'Bidirectional chargers stabilize campus peak demand during afternoon surges.',
        status: 'Scaled',
        progress: 100,
        estimatedCost: 850000,
        actualCost: 820000,
        evidenceVerified: true,
      },
      {
        id: 'pod302',
        code: 'POD-E2',
        name: 'Second-Life LFP Containerised BESS',
        hypothesis: 'Repurposed EV packs deliver 4-hour industrial backup at 40% lower CAPEX.',
        status: 'Scaled',
        progress: 100,
        estimatedCost: 600000,
        actualCost: 590000,
        evidenceVerified: true,
      },
    ],
    costs: [
      { id: 'c301', podId: 'pod301', title: 'Bidirectional Inverter Hardware', source: 'Anchor Co-Investment', amount: 520000, date: '2025-06-10' },
      { id: 'c302', podId: 'pod301', title: 'Energy Commission Sandbox Exemption', source: 'Sandbox & Regulatory', amount: 300000, date: '2025-07-14' },
      { id: 'c303', podId: 'pod302', title: 'Battery Cell Grading & BMS Integration', source: 'MRANTI Mission Grant', amount: 590000, date: '2025-08-29' },
    ],
  },
];

const formatCurrency = (val) =>
  new Intl.NumberFormat('en-MY', {
    style: 'currency',
    currency: 'MYR',
    maximumFractionDigits: 0,
  }).format(val || 0);

const getStageInfo = (stageCode) =>
  SISTEM_STAGES.find((s) => s.code === stageCode) || SISTEM_STAGES[0];

export default function App() {
  const [currentUserId, setCurrentUserId] = useState('u1');
  const [missions, setMissions] = useState(INITIAL_MISSIONS);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedMissionId, setSelectedMissionId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [trackFilter, setTrackFilter] = useState('ALL');
  const [stageFilter, setStageFilter] = useState('ALL');
  const [isNewMissionModalOpen, setIsNewMissionModalOpen] = useState(false);

  const currentUser = useMemo(
    () => USERS.find((u) => u.id === currentUserId) || USERS[0],
    [currentUserId]
  );
  const isAdmin = currentUser.role === 'admin';

  const selectedMission = useMemo(
    () => missions.find((m) => m.id === selectedMissionId) || null,
    [missions, selectedMissionId]
  );

  // Portfolio-wide SISTEM metrics
  const portfolioStats = useMemo(() => {
    const total = missions.length;
    const nmiCount = missions.filter((m) => m.track === 'NMI').length;
    const imiCount = missions.filter((m) => m.track === 'IMI').length;
    const inSandbox = missions.filter((m) => m.stage === 'S5').length;
    const closedCount = missions.filter((m) => m.stage === 'CLOSED').length;
    const totalPods = missions.reduce((sum, m) => sum + m.pods.length, 0);
    const verifiedPods = missions.reduce(
      (sum, m) => sum + m.pods.filter((p) => p.evidenceVerified).length,
      0
    );
    const totalBudget = missions.reduce((sum, m) => sum + m.budget, 0);
    const totalActualCost = missions.reduce(
      (sum, m) => sum + m.costs.reduce((cSum, c) => cSum + c.amount, 0),
      0
    );
    const anchorCoInvest = missions.reduce(
      (sum, m) =>
        sum +
        m.costs
          .filter((c) => c.source === 'Anchor Co-Investment')
          .reduce((cSum, c) => cSum + c.amount, 0),
      0
    );
    return {
      total,
      nmiCount,
      imiCount,
      inSandbox,
      closedCount,
      totalPods,
      verifiedPods,
      totalBudget,
      totalActualCost,
      anchorCoInvest,
    };
  }, [missions]);

  const filteredMissions = useMemo(() => {
    return missions.filter((m) => {
      const matchesSearch =
        m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.missionOwner.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.missionDriver.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesTrack = trackFilter === 'ALL' || m.track === trackFilter;
      const matchesStage = stageFilter === 'ALL' || m.stage === stageFilter;
      return matchesSearch && matchesTrack && matchesStage;
    });
  }, [missions, searchQuery, trackFilter, stageFilter]);

  const canModifyMission = (mission) => {
    if (!mission) return false;
    if (isAdmin) return true;
    return mission.stage !== 'CLOSED';
  };

  // --- MUTATIONS ---
  const handleCreateMission = (newMissionData) => {
    const newMission = {
      id: `m-${Date.now()}`,
      code: `MDI-${newMissionData.track}-0${missions.length + 1}`,
      ...newMissionData,
      ownerId: currentUser.id,
      stage: 'S1',
      gateStatus: 'Drafting SG1 Submission',
      currentMetricProgress: 5,
      gateLog: [],
      pods: [],
      costs: [],
    };
    setMissions([newMission, ...missions]);
    setIsNewMissionModalOpen(false);
    setSelectedMissionId(newMission.id);
    setActiveTab('missions');
  };

  const handleStageGateAction = (missionId, targetStage, decision, note) => {
    setMissions((prev) =>
      prev.map((m) => {
        if (m.id !== missionId) return m;
        const currentStageObj = getStageInfo(m.stage);
        const newLogEntry = {
          gate: currentStageObj.gate,
          decision,
          date: new Date().toISOString().split('T')[0],
          by: currentUser.name,
          note: note || `${decision} at ${currentStageObj.gate}`,
        };
        const nextStage = decision === 'Approved' ? targetStage : m.stage;
        const nextStageObj = getStageInfo(nextStage);
        return {
          ...m,
          stage: nextStage,
          gateStatus:
            nextStage === 'CLOSED'
              ? 'SG6 Passed · Mission Institutionalised'
              : `${currentStageObj.gate} ${decision} · Active in ${nextStageObj.shortName}`,
          gateLog: [...m.gateLog, newLogEntry],
        };
      })
    );
  };

  const handleReopenMission = (missionId) => {
    if (!isAdmin) return;
    setMissions((prev) =>
      prev.map((m) =>
        m.id === missionId
          ? {
              ...m,
              stage: 'S6',
              gateStatus: 'Reopened by Steering Committee (Stage 6)',
              gateLog: [
                ...m.gateLog,
                {
                  gate: 'SG6',
                  decision: 'Reopened',
                  date: new Date().toISOString().split('T')[0],
                  by: currentUser.name,
                  note: 'Mission reopened for post-scale review.',
                },
              ],
            }
          : m
      )
    );
  };

  const handleDeleteMission = (missionId) => {
    if (!isAdmin) return;
    setMissions((prev) => prev.filter((m) => m.id !== missionId));
    if (selectedMissionId === missionId) setSelectedMissionId(null);
  };

  const handleAddPod = (missionId, podData) => {
    setMissions((prev) =>
      prev.map((m) => {
        if (m.id !== missionId) return m;
        const newPod = {
          id: `pod-${Date.now()}`,
          code: `POD-0${m.pods.length + 1}`,
          ...podData,
          actualCost: 0,
          evidenceVerified: false,
        };
        return { ...m, pods: [...m.pods, newPod] };
      })
    );
  };

  const handleUpdatePod = (missionId, podId, updates) => {
    setMissions((prev) =>
      prev.map((m) => {
        if (m.id !== missionId) return m;
        return {
          ...m,
          pods: m.pods.map((p) => (p.id === podId ? { ...p, ...updates } : p)),
        };
      })
    );
  };

  const handleDeletePod = (missionId, podId) => {
    setMissions((prev) =>
      prev.map((m) => {
        if (m.id !== missionId) return m;
        return {
          ...m,
          pods: m.pods.filter((p) => p.id !== podId),
          costs: m.costs.map((c) => (c.podId === podId ? { ...c, podId: '' } : c)),
        };
      })
    );
  };

  const handleAddCost = (missionId, costData) => {
    setMissions((prev) =>
      prev.map((m) => {
        if (m.id !== missionId) return m;
        const newCost = {
          id: `cost-${Date.now()}`,
          ...costData,
        };
        const updatedPods = costData.podId
          ? m.pods.map((p) =>
              p.id === costData.podId
                ? { ...p, actualCost: p.actualCost + costData.amount }
                : p
            )
          : m.pods;
        return {
          ...m,
          pods: updatedPods,
          costs: [newCost, ...m.costs],
        };
      })
    );
  };

  const handleDeleteCost = (missionId, costId) => {
    setMissions((prev) =>
      prev.map((m) => {
        if (m.id !== missionId) return m;
        const target = m.costs.find((c) => c.id === costId);
        const updatedPods =
          target && target.podId
            ? m.pods.map((p) =>
                p.id === target.podId
                  ? { ...p, actualCost: Math.max(0, p.actualCost - target.amount) }
                  : p
              )
            : m.pods;
        return {
          ...m,
          pods: updatedPods,
          costs: m.costs.filter((c) => c.id !== costId),
        };
      })
    );
  };

  const handleUpdateMetricProgress = (missionId, val) => {
    setMissions((prev) =>
      prev.map((m) => (m.id === missionId ? { ...m, currentMetricProgress: val } : m))
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      {/* TOP NAVIGATION BAR */}
      <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg shadow-inner flex items-center justify-center">
              <Target className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-base tracking-tight text-white">
                  MRANTI SISTEM
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  Playbook v2
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Mission-Driven Initiatives · Stage-Gate (SG1–SG6) & Pod Tracker
              </p>
            </div>
          </div>

          {/* Center Nav */}
          <nav className="flex items-center bg-slate-800/80 p-1 rounded-xl border border-slate-700">
            <button
              onClick={() => {
                setActiveTab('dashboard');
                setSelectedMissionId(null);
              }}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'dashboard' && !selectedMission
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Mission Control</span>
            </button>
            <button
              onClick={() => {
                setActiveTab('missions');
                setSelectedMissionId(null);
              }}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'missions' || selectedMission
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <FolderKanban className="w-4 h-4" />
              <span>Missions & Pods</span>
              <span className="ml-1 text-xs bg-slate-700 text-slate-200 px-1.5 py-0.5 rounded-full">
                {missions.length}
              </span>
            </button>
          </nav>

          {/* Governance Role Switcher */}
          <div className="flex items-center gap-3">
            <div className="hidden md:flex flex-col items-end">
              <div className="flex items-center gap-1.5">
                {isAdmin ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2 py-0.5 rounded-full">
                    <ShieldCheck className="w-3 h-3" /> Steering Committee
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded-full">
                    <UserCheck className="w-3 h-3" /> Working Group / Delivery
                  </span>
                )}
              </div>
              <span className="text-[10px] text-slate-400 mt-0.5">{currentUser.sistemRole}</span>
            </div>

            <select
              aria-label="Switch Governance Role"
              value={currentUserId}
              onChange={(e) => setCurrentUserId(e.target.value)}
              className="bg-slate-800 border border-slate-700 text-white text-xs sm:text-sm rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
            >
              {USERS.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name} ({u.role === 'admin' ? 'Admin' : 'Lead'})
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {selectedMission ? (
          <MissionDetailView
            mission={selectedMission}
            currentUser={currentUser}
            isAdmin={isAdmin}
            canEdit={canModifyMission(selectedMission)}
            onBack={() => setSelectedMissionId(null)}
            onStageGateAction={(targetStage, decision, note) =>
              handleStageGateAction(selectedMission.id, targetStage, decision, note)
            }
            onReopenMission={() => handleReopenMission(selectedMission.id)}
            onDeleteMission={() => handleDeleteMission(selectedMission.id)}
            onAddPod={(data) => handleAddPod(selectedMission.id, data)}
            onUpdatePod={(podId, updates) =>
              handleUpdatePod(selectedMission.id, podId, updates)
            }
            onDeletePod={(podId) => handleDeletePod(selectedMission.id, podId)}
            onAddCost={(data) => handleAddCost(selectedMission.id, data)}
            onDeleteCost={(costId) => handleDeleteCost(selectedMission.id, costId)}
            onUpdateMetricProgress={(val) =>
              handleUpdateMetricProgress(selectedMission.id, val)
            }
          />
        ) : activeTab === 'dashboard' ? (
          <MissionControlDashboard
            missions={missions}
            stats={portfolioStats}
            onSelectMission={(id) => {
              setSelectedMissionId(id);
              setActiveTab('missions');
            }}
            onOpenNewModal={() => setIsNewMissionModalOpen(true)}
          />
        ) : (
          <MissionDirectoryView
            missions={filteredMissions}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            trackFilter={trackFilter}
            setTrackFilter={setTrackFilter}
            stageFilter={stageFilter}
            setStageFilter={setStageFilter}
            isAdmin={isAdmin}
            onSelectMission={(id) => setSelectedMissionId(id)}
            onOpenNewModal={() => setIsNewMissionModalOpen(true)}
            onDeleteMission={handleDeleteMission}
          />
        )}
      </main>

      {/* ACTIVATE NEW MISSION MODAL */}
      {isNewMissionModalOpen && (
        <NewMissionModal
          onClose={() => setIsNewMissionModalOpen(false)}
          onCreate={handleCreateMission}
        />
      )}
    </div>
  );
}

// ============================================================================
// 1. EXECUTIVE MISSION CONTROL DASHBOARD
// ============================================================================
function MissionControlDashboard({
  missions,
  stats,
  onSelectMission,
  onOpenNewModal,
}) {
  const coInvestRatio =
    stats.totalActualCost > 0
      ? Math.round((stats.anchorCoInvest / stats.totalActualCost) * 100)
      : 0;

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            SISTEM Mission Control Dashboard
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Dual-track orchestration across National Mission Initiatives (NMI) and Industry Mission Initiatives (IMI).
          </p>
        </div>
        <button
          onClick={onOpenNewModal}
          className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-sm transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Activate New Mission (S1)</span>
        </button>
      </div>

      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Active Missions
            </span>
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
              <Target className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-slate-900">{stats.total}</span>
            <span className="text-xs font-medium text-slate-500">
              ({stats.nmiCount} NMI · {stats.imiCount} IMI)
            </span>
          </div>
          <div className="mt-3 flex items-center gap-2 text-xs text-slate-600">
            <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-700 font-medium">
              {stats.inSandbox} in Sandbox (S5)
            </span>
            <span className="px-2 py-0.5 rounded bg-teal-50 text-teal-700 font-medium">
              {stats.closedCount} Scaled/Closed
            </span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Delivery Pods & Evidence
            </span>
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
              <FlaskConical className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-slate-900">{stats.totalPods}</span>
            <span className="text-xs font-medium text-emerald-600">
              {stats.verifiedPods} Verified Evidence
            </span>
          </div>
          <div className="mt-3 w-full bg-slate-100 rounded-full h-1.5">
            <div
              className="bg-emerald-500 h-1.5 rounded-full"
              style={{
                width: `${
                  stats.totalPods > 0
                    ? Math.round((stats.verifiedPods / stats.totalPods) * 100)
                    : 0
                }%`,
              }}
            />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Mission Commitment Pool
            </span>
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl font-bold text-slate-900">
              {formatCurrency(stats.totalBudget)}
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-500">
            Disbursed: <span className="font-semibold text-slate-700">{formatCurrency(stats.totalActualCost)}</span>
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Anchor Co-Investment
            </span>
            <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
              <Scale className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900">
              {formatCurrency(stats.anchorCoInvest)}
            </span>
          </div>
          <p className="mt-2 text-xs text-amber-700 font-medium">
            {coInvestRatio}% private sector risk-sharing match
          </p>
        </div>
      </div>

      {/* Stage-Gate Funnel Overview */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              SISTEM 6-Stage & Gate Pipeline (SG1 → SG6)
            </h2>
            <p className="text-xs text-slate-500">
              Every gate can say no. Click any mission below to inspect its gate decisions, pods, and cost ledger.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {SISTEM_STAGES.map((st) => {
            const count = missions.filter((m) => m.stage === st.code).length;
            return (
              <div
                key={st.code}
                className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-indigo-700">{st.code}</span>
                  <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-600">
                    {st.gate}
                  </span>
                </div>
                <p className="text-xs font-semibold text-slate-800 mt-2 line-clamp-2">
                  {st.name}
                </p>
                <div className="mt-3 flex items-baseline justify-between">
                  <span className="text-xl font-bold text-slate-900">{count}</span>
                  <span className="text-[11px] text-slate-400">
                    {count === 1 ? 'mission' : 'missions'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mission Portfolio Scorecards */}
      <div className="space-y-4">
        <h2 className="text-base font-bold text-slate-900">
          Mission Portfolio & Headline Metric Progress
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {missions.map((mission) => {
            const stageObj = getStageInfo(mission.stage);
            const spent = mission.costs.reduce((sum, c) => sum + c.amount, 0);
            const spendPct =
              mission.budget > 0 ? Math.min(100, Math.round((spent / mission.budget) * 100)) : 0;

            return (
              <div
                key={mission.id}
                onClick={() => onSelectMission(mission.id)}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md hover:border-indigo-300 transition-all cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                        mission.track === 'NMI'
                          ? 'bg-blue-50 text-blue-700 border-blue-200'
                          : 'bg-purple-50 text-purple-700 border-purple-200'
                      }`}
                    >
                      {mission.track} · {mission.track === 'NMI' ? 'Gov-Led' : 'Industry-Led'}
                    </span>
                    <span
                      className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${stageObj.badge}`}
                    >
                      {stageObj.shortName}
                    </span>
                  </div>

                  <p className="text-[11px] font-mono text-slate-400">{mission.code}</p>
                  <h3 className="text-base font-bold text-slate-900 mt-0.5 leading-snug">
                    {mission.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1.5">
                    <span className="font-semibold text-slate-700">Owner:</span> {mission.missionOwner}
                  </p>
                  <p className="text-xs text-slate-500">
                    <span className="font-semibold text-slate-700">Anchor:</span> {mission.missionDriver}
                  </p>

                  {/* Headline Metric Box */}
                  <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-slate-700">
                      <span>Headline Metric Target</span>
                      <span className="text-indigo-600">{mission.currentMetricProgress}%</span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-1">
                      {mission.headlineMetric}
                    </p>
                    <div className="flex items-center justify-between text-[10px] text-slate-400 mt-1.5">
                      <span>{mission.baselineValue}</span>
                      <span>→ {mission.targetValue}</span>
                    </div>
                    <div className="mt-1.5 w-full bg-slate-200 rounded-full h-1.5">
                      <div
                        className="bg-indigo-600 h-1.5 rounded-full"
                        style={{ width: `${mission.currentMetricProgress}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-slate-400 block">Pods & Spend</span>
                    <span className="font-bold text-slate-800">
                      {mission.pods.length} Pods · {formatCurrency(spent)} ({spendPct}%)
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 font-semibold text-indigo-600">
                    Open Workspace <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 2. MISSIONS DIRECTORY VIEW
// ============================================================================
function MissionDirectoryView({
  missions,
  searchQuery,
  setSearchQuery,
  trackFilter,
  setTrackFilter,
  stageFilter,
  setStageFilter,
  isAdmin,
  onSelectMission,
  onOpenNewModal,
  onDeleteMission,
}) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Missions & Delivery Pods</h1>
          <p className="text-sm text-slate-500 mt-1">
            Key in new missions, advance through SG1–SG6 gates, manage pilot pods, and close institutionalised missions.
          </p>
        </div>
        <button
          onClick={onOpenNewModal}
          className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-sm transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Key-In New Mission</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search mission title, code, ministry owner, or anchor company..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <select
          value={trackFilter}
          onChange={(e) => setTrackFilter(e.target.value)}
          className="px-3.5 py-2 text-sm border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="ALL">All Tracks (NMI + IMI)</option>
          <option value="NMI">NMI · Government-Led</option>
          <option value="IMI">IMI · Industry-Led</option>
        </select>
        <select
          value={stageFilter}
          onChange={(e) => setStageFilter(e.target.value)}
          className="px-3.5 py-2 text-sm border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="ALL">All Stages (S1 – Closed)</option>
          {SISTEM_STAGES.map((s) => (
            <option key={s.code} value={s.code}>
              {s.shortName} ({s.gate})
            </option>
          ))}
        </select>
      </div>

      {/* Mission Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3.5 px-4">Mission & Track</th>
                <th className="py-3.5 px-4">Owner & Anchor</th>
                <th className="py-3.5 px-4">SISTEM Stage / Gate</th>
                <th className="py-3.5 px-4">Pods</th>
                <th className="py-3.5 px-4">Budget vs Spend</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {missions.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-400">
                    No missions match the selected filters.
                  </td>
                </tr>
              ) : (
                missions.map((mission) => {
                  const stageObj = getStageInfo(mission.stage);
                  const spent = mission.costs.reduce((s, c) => s + c.amount, 0);
                  return (
                    <tr
                      key={mission.id}
                      onClick={() => onSelectMission(mission.id)}
                      className="hover:bg-slate-50/80 transition-colors cursor-pointer"
                    >
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                              mission.track === 'NMI'
                                ? 'bg-blue-50 text-blue-700 border-blue-200'
                                : 'bg-purple-50 text-purple-700 border-purple-200'
                            }`}
                          >
                            {mission.track}
                          </span>
                          <span className="text-xs font-mono text-slate-400">{mission.code}</span>
                        </div>
                        <p className="font-bold text-slate-900 mt-1">{mission.name}</p>
                        <p className="text-xs text-slate-500 line-clamp-1">
                          Metric: {mission.headlineMetric}
                        </p>
                      </td>
                      <td className="py-4 px-4 text-xs">
                        <p className="font-semibold text-slate-800">{mission.missionOwner}</p>
                        <p className="text-slate-500 mt-0.5">{mission.missionDriver}</p>
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border ${stageObj.badge}`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${stageObj.dot}`} />
                          {stageObj.shortName}
                        </span>
                        <p className="text-[11px] text-slate-400 mt-1">{mission.gateStatus}</p>
                      </td>
                      <td className="py-4 px-4 text-xs">
                        <span className="font-bold text-slate-800">
                          {mission.pods.length} Pods
                        </span>
                        <span className="block text-emerald-600">
                          {mission.pods.filter((p) => p.evidenceVerified).length} verified
                        </span>
                      </td>
                      <td className="py-4 px-4 text-xs">
                        <p className="font-bold text-slate-900">{formatCurrency(spent)}</p>
                        <p className="text-slate-400">of {formatCurrency(mission.budget)}</p>
                      </td>
                      <td
                        className="py-4 px-4 text-right"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="inline-flex items-center gap-2">
                          <button
                            onClick={() => onSelectMission(mission.id)}
                            className="px-3 py-1.5 text-xs font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors cursor-pointer"
                          >
                            Manage
                          </button>
                          {isAdmin && (
                            <button
                              onClick={() => onDeleteMission(mission.id)}
                              title="Delete Mission (Steering Committee Only)"
                              className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 3. MISSION WORKSPACE (STAGE-GATES, PODS, CO-INVESTMENT & REPORTING)
// ============================================================================
function MissionDetailView({
  mission,
  currentUser,
  isAdmin,
  canEdit,
  onBack,
  onStageGateAction,
  onReopenMission,
  onDeleteMission,
  onAddPod,
  onUpdatePod,
  onDeletePod,
  onAddCost,
  onDeleteCost,
  onUpdateMetricProgress,
}) {
  const [subTab, setSubTab] = useState('pods');
  const [gateDecision, setGateDecision] = useState('Approved');
  const [gateNote, setGateNote] = useState('');

  // Pod form state
  const [podName, setPodName] = useState('');
  const [podHypothesis, setPodHypothesis] = useState('');
  const [podEstCost, setPodEstCost] = useState('');

  // Cost form state
  const [costTitle, setCostTitle] = useState('');
  const [costSource, setCostSource] = useState(FUNDING_SOURCES[0]);
  const [costAmount, setCostAmount] = useState('');
  const [costPodId, setCostPodId] = useState('');

  const currentStageIndex = SISTEM_STAGES.findIndex((s) => s.code === mission.stage);
  const currentStageObj = SISTEM_STAGES[currentStageIndex] || SISTEM_STAGES[0];
  const nextStageObj =
    currentStageIndex >= 0 && currentStageIndex < SISTEM_STAGES.length - 1
      ? SISTEM_STAGES[currentStageIndex + 1]
      : null;

  const isClosed = mission.stage === 'CLOSED';
  const totalSpent = mission.costs.reduce((s, c) => s + c.amount, 0);
  const remainingBudget = mission.budget - totalSpent;
  const spendPct =
    mission.budget > 0 ? Math.min(100, Math.round((totalSpent / mission.budget) * 100)) : 0;

  // Source breakdown
  const costBySource = useMemo(() => {
    const map = {};
    FUNDING_SOURCES.forEach((src) => (map[src] = 0));
    mission.costs.forEach((c) => {
      map[c.source] = (map[c.source] || 0) + c.amount;
    });
    return Object.entries(map).filter(([, val]) => val > 0);
  }, [mission.costs]);

  const submitGate = (e) => {
    e.preventDefault();
    if (!nextStageObj) return;
    onStageGateAction(nextStageObj.code, gateDecision, gateNote);
    setGateNote('');
  };

  const submitPod = (e) => {
    e.preventDefault();
    if (!podName.trim()) return;
    onAddPod({
      name: podName.trim(),
      hypothesis: podHypothesis.trim() || 'Operational & commercial validation hypothesis.',
      status: 'Sandbox',
      progress: 10,
      estimatedCost: Number(podEstCost) || 0,
    });
    setPodName('');
    setPodHypothesis('');
    setPodEstCost('');
  };

  const submitCost = (e) => {
    e.preventDefault();
    if (!costTitle.trim() || !Number(costAmount)) return;
    onAddCost({
      title: costTitle.trim(),
      source: costSource,
      amount: Number(costAmount),
      podId: costPodId,
      date: new Date().toISOString().split('T')[0],
    });
    setCostTitle('');
    setCostAmount('');
  };

  const exportDossierCSV = () => {
    const rows = [
      ['Mission Code', mission.code],
      ['Mission Name', mission.name],
      ['Track', mission.track],
      ['Mission Owner', mission.missionOwner],
      ['Anchor / Driver', mission.missionDriver],
      ['Current Stage', `${currentStageObj.code} - ${currentStageObj.name}`],
      ['Headline Metric', mission.headlineMetric],
      ['Baseline -> Target', `${mission.baselineValue} -> ${mission.targetValue}`],
      ['Total Budget (MYR)', mission.budget],
      ['Total Disbursed (MYR)', totalSpent],
      [],
      ['POD CODE', 'POD NAME', 'HYPOTHESIS', 'STATUS', 'PROGRESS %', 'ESTIMATED (MYR)', 'ACTUAL (MYR)', 'EVIDENCE VERIFIED'],
      ...mission.pods.map((p) => [
        p.code,
        p.name,
        p.hypothesis,
        p.status,
        p.progress,
        p.estimatedCost,
        p.actualCost,
        p.evidenceVerified ? 'YES' : 'PENDING',
      ]),
      [],
      ['DATE', 'EXPENSE ITEM', 'FUNDING SOURCE', 'LINKED POD', 'AMOUNT (MYR)'],
      ...mission.costs.map((c) => {
        const linked = mission.pods.find((p) => p.id === c.podId);
        return [c.date, c.title, c.source, linked ? linked.code : 'Mission-Wide', c.amount];
      }),
    ];

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      rows.map((r) => r.map((cell) => `"${String(cell ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `${mission.code}_SISTEM_Evidence_Dossier.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Top Breadcrumb & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Missions</span>
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          {isClosed && isAdmin && (
            <button
              onClick={onReopenMission}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100 rounded-xl transition-colors cursor-pointer"
            >
              <Unlock className="w-3.5 h-3.5" />
              <span>Reopen Mission (Admin)</span>
            </button>
          )}
          {isAdmin && (
            <button
              onClick={onDeleteMission}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100 rounded-xl transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete Mission</span>
            </button>
          )}
        </div>
      </div>

      {/* Mission Charter Header Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${
                  mission.track === 'NMI'
                    ? 'bg-blue-50 text-blue-700 border-blue-200'
                    : 'bg-purple-50 text-purple-700 border-purple-200'
                }`}
              >
                {mission.track === 'NMI'
                  ? 'NMI · National Mission Initiative (Ministry-Led)'
                  : 'IMI · Industry Mission Initiative (Industry-Led)'}
              </span>
              <span className="text-xs font-mono text-slate-400">{mission.code}</span>
              <span
                className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${currentStageObj.badge}`}
              >
                {currentStageObj.shortName}
              </span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900">{mission.name}</h1>
            <p className="text-sm text-slate-600">{mission.description}</p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Mission Owner
                </span>
                <span className="text-xs font-bold text-slate-800">{mission.missionOwner}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Private Sector Anchor / Driver
                </span>
                <span className="text-xs font-bold text-slate-800">{mission.missionDriver}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Orchestrator
                </span>
                <span className="text-xs font-bold text-indigo-700">{mission.orchestrator}</span>
              </div>
            </div>
          </div>

          {/* Headline North Star Metric Box */}
          <div className="lg:w-80 bg-indigo-950 text-white p-5 rounded-2xl shadow-sm shrink-0">
            <div className="flex items-center justify-between text-xs text-indigo-300 font-semibold">
              <span>ONE HEADLINE METRIC</span>
              <Target className="w-4 h-4 text-indigo-400" />
            </div>
            <p className="text-sm font-bold mt-2 leading-snug">{mission.headlineMetric}</p>
            <div className="mt-3 flex items-center justify-between text-xs text-indigo-200">
              <span>{mission.baselineValue}</span>
              <span>→ {mission.targetValue}</span>
            </div>
            <div className="mt-2 w-full bg-indigo-900 rounded-full h-2">
              <div
                className="bg-emerald-400 h-2 rounded-full transition-all"
                style={{ width: `${mission.currentMetricProgress}%` }}
              />
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-xs text-indigo-300">
                Trajectory: <strong className="text-white">{mission.currentMetricProgress}%</strong>
              </span>
              {canEdit && (
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={mission.currentMetricProgress}
                  onChange={(e) => onUpdateMetricProgress(Number(e.target.value))}
                  className="w-28 accent-emerald-400 cursor-pointer"
                />
              )}
            </div>
          </div>
        </div>

        {/* 6-STAGE & GATE STEPPER BAR */}
        <div className="mt-6 pt-6 border-t border-slate-100">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              SISTEM Lifecycle & Stage-Gate Progression
            </span>
            <span className="text-xs font-medium text-slate-500">{mission.gateStatus}</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
            {SISTEM_STAGES.map((st, idx) => {
              const isCompleted = idx < currentStageIndex || isClosed;
              const isCurrent = idx === currentStageIndex && !isClosed;
              return (
                <div
                  key={st.code}
                  className={`p-2.5 rounded-xl border text-xs transition-all ${
                    isCurrent
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                      : isCompleted
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : 'bg-slate-50 text-slate-400 border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between font-bold">
                    <span>{st.code}</span>
                    <span>{isCompleted ? '✓' : st.gate}</span>
                  </div>
                  <p className="mt-1 font-medium truncate">{st.name}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Closed Lock Banner */}
      {isClosed && (
        <div className="bg-teal-50 border border-teal-200 rounded-2xl p-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Lock className="w-5 h-5 text-teal-700 shrink-0" />
            <div>
              <p className="text-sm font-bold text-teal-900">
                Mission Closed & Institutionalised (SG6 Complete)
              </p>
              <p className="text-xs text-teal-700">
                Pod edits, cost entries, and stage transitions are locked. Only Steering Committee (Admin) can reopen this mission.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* SUB-NAVIGATION TABS */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3">
        <button
          onClick={() => setSubTab('pods')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
            subTab === 'pods'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <FlaskConical className="w-4 h-4" />
          <span>Delivery Pods ({mission.pods.length})</span>
        </button>

        <button
          onClick={() => setSubTab('costs')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
            subTab === 'costs'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <Receipt className="w-4 h-4" />
          <span>Cost & Co-Investment Ledger ({mission.costs.length})</span>
        </button>

        <button
          onClick={() => setSubTab('gates')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
            subTab === 'gates'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <FileCheck2 className="w-4 h-4" />
          <span>Stage-Gate Review & Close ({currentStageObj.gate})</span>
        </button>

        <button
          onClick={() => setSubTab('report')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
            subTab === 'report'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <PieChart className="w-4 h-4" />
          <span>Evidence & Financial Report</span>
        </button>
      </div>

      {/* TAB 1: DELIVERY PODS */}
      {subTab === 'pods' && (
        <div className="space-y-6">
          {canEdit && (
            <form
              onSubmit={submitPod}
              className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
            >
              <div className="md:col-span-4">
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  New Delivery Pod Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Community Screening Sandbox"
                  value={podName}
                  onChange={(e) => setPodName(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div className="md:col-span-4">
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Pilot Hypothesis (Operational & Value Proof)
                </label>
                <input
                  type="text"
                  placeholder="What measurable outcome will this pod prove?"
                  value={podHypothesis}
                  onChange={(e) => setPodHypothesis(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Est. Cost (MYR)
                </label>
                <input
                  type="number"
                  min="0"
                  placeholder="500000"
                  value={podEstCost}
                  onChange={(e) => setPodEstCost(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold py-2 px-4 rounded-xl transition-colors cursor-pointer"
                >
                  + Add Pod
                </button>
              </div>
            </form>
          )}

          {/* SISTEM Conflict-of-Interest Rule Note */}
          <div className="bg-amber-50/80 border border-amber-200 rounded-xl px-4 py-3 text-xs text-amber-900 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              <strong>SISTEM Governance Rule:</strong> Anchor Company Reps execute pilots and log pod data, but cannot verify their own pod’s evidence. Independent verification requires MRANTI Evidence Lead or Steering Committee sign-off.
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {mission.pods.length === 0 ? (
              <div className="col-span-full bg-white p-10 rounded-2xl border border-slate-200 text-center text-slate-400 text-sm">
                No delivery pods created for this mission yet.
              </div>
            ) : (
              mission.pods.map((pod) => {
                const canVerifyEvidence =
                  canEdit && currentUser.id !== 'u4'; // Anchor rep cannot verify own pod evidence
                return (
                  <div
                    key={pod.id}
                    className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-4"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[11px] font-mono font-bold text-indigo-600">
                            {pod.code}
                          </span>
                          <h3 className="text-base font-bold text-slate-900">{pod.name}</h3>
                        </div>
                        <div className="flex items-center gap-2">
                          {canEdit ? (
                            <select
                              value={pod.status}
                              onChange={(e) =>
                                onUpdatePod(pod.id, { status: e.target.value })
                              }
                              className="text-xs font-semibold px-2.5 py-1 rounded-lg border border-slate-200 bg-slate-50"
                            >
                              <option value="Design">Design (S4)</option>
                              <option value="Sandbox">Sandbox (S5)</option>
                              <option value="Validating">Validating (S5)</option>
                              <option value="Scaled">Scaled (S6)</option>
                            </select>
                          ) : (
                            <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700">
                              {pod.status}
                            </span>
                          )}
                          {canEdit && (
                            <button
                              onClick={() => onDeletePod(pod.id)}
                              className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>

                      <p className="text-xs text-slate-600 mt-2 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                        <strong className="text-slate-700">Hypothesis:</strong> {pod.hypothesis}
                      </p>

                      {/* Progress Slider */}
                      <div className="mt-4">
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="font-semibold text-slate-600">Pilot Execution</span>
                          <span className="font-bold text-indigo-600">{pod.progress}%</span>
                        </div>
                        {canEdit ? (
                          <input
                            type="range"
                            min={0}
                            max={100}
                            value={pod.progress}
                            onChange={(e) =>
                              onUpdatePod(pod.id, { progress: Number(e.target.value) })
                            }
                            className="w-full accent-indigo-600 cursor-pointer"
                          />
                        ) : (
                          <div className="w-full bg-slate-100 rounded-full h-2">
                            <div
                              className="bg-indigo-600 h-2 rounded-full"
                              style={{ width: `${pod.progress}%` }}
                            />
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <div>
                        <span className="text-slate-400 block">Actual vs Est. Cost</span>
                        <span className="font-bold text-slate-800">
                          {formatCurrency(pod.actualCost)}
                        </span>{' '}
                        <span className="text-slate-400">
                          / {formatCurrency(pod.estimatedCost)}
                        </span>
                      </div>

                      <button
                        type="button"
                        disabled={!canVerifyEvidence}
                        onClick={() =>
                          onUpdatePod(pod.id, { evidenceVerified: !pod.evidenceVerified })
                        }
                        title={
                          !canVerifyEvidence
                            ? 'Anchor Rep cannot self-verify pod evidence'
                            : 'Toggle independent evidence verification'
                        }
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold border transition-all ${
                          pod.evidenceVerified
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : 'bg-slate-50 text-slate-500 border-slate-200'
                        } ${canVerifyEvidence ? 'cursor-pointer hover:opacity-80' : 'opacity-60 cursor-not-allowed'}`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{pod.evidenceVerified ? 'Evidence Verified' : 'Pending Verification'}</span>
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* TAB 2: COST & CO-INVESTMENT LEDGER */}
      {subTab === 'costs' && (
        <div className="space-y-6">
          {canEdit && (
            <form
              onSubmit={submitCost}
              className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
            >
              <div className="md:col-span-4">
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Expense / Commitment Description
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Clinical Trial Equipment Batch"
                  value={costTitle}
                  onChange={(e) => setCostTitle(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div className="md:col-span-3">
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Funding / Co-Investment Source
                </label>
                <select
                  value={costSource}
                  onChange={(e) => setCostSource(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {FUNDING_SOURCES.map((src) => (
                    <option key={src} value={src}>
                      {src}
                    </option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Linked Pod
                </label>
                <select
                  value={costPodId}
                  onChange={(e) => setCostPodId(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="">Mission-Wide</option>
                  {mission.pods.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.code} · {p.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Amount (MYR)
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  placeholder="150000"
                  value={costAmount}
                  onChange={(e) => setCostAmount(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div className="md:col-span-1">
                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold py-2 px-3 rounded-xl transition-colors cursor-pointer"
                >
                  Add
                </button>
              </div>
            </form>
          )}

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Expense Item</th>
                  <th className="py-3 px-4">Funding Source</th>
                  <th className="py-3 px-4">Pod Allocation</th>
                  <th className="py-3 px-4 text-right">Amount (MYR)</th>
                  {canEdit && <th className="py-3 px-4 text-right">Action</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {mission.costs.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-10 text-center text-slate-400">
                      No cost entries recorded yet.
                    </td>
                  </tr>
                ) : (
                  mission.costs.map((cost) => {
                    const linkedPod = mission.pods.find((p) => p.id === cost.podId);
                    return (
                      <tr key={cost.id} className="hover:bg-slate-50/70">
                        <td className="py-3.5 px-4 text-xs font-mono text-slate-500">
                          {cost.date}
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-slate-800">
                          {cost.title}
                        </td>
                        <td className="py-3.5 px-4">
                          <span
                            className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                              cost.source === 'Anchor Co-Investment'
                                ? 'bg-amber-50 text-amber-800 border border-amber-200'
                                : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            {cost.source}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-xs text-slate-600">
                          {linkedPod ? `${linkedPod.code} · ${linkedPod.name}` : 'Mission-Wide'}
                        </td>
                        <td className="py-3.5 px-4 text-right font-bold text-slate-900">
                          {formatCurrency(cost.amount)}
                        </td>
                        {canEdit && (
                          <td className="py-3.5 px-4 text-right">
                            <button
                              onClick={() => onDeleteCost(cost.id)}
                              className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        )}
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: STAGE-GATE GOVERNANCE & MISSION CLOSURE */}
      {subTab === 'gates' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Gate Decision Form */}
          <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">
                Stage-Gate Decision ({currentStageObj.gate})
              </h3>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-indigo-50 text-indigo-700">
                Current: {currentStageObj.shortName}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
              <strong className="block text-slate-900 mb-1">
                Mandatory {currentStageObj.gate} Gate Question:
              </strong>
              “{currentStageObj.gateQuestion}”
            </div>

            {isClosed ? (
              <div className="p-4 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-800">
                This mission has passed all stage-gates (SG1–SG6) and is formally closed and institutionalised.
              </div>
            ) : (
              <form onSubmit={submitGate} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Gate Verdict
                  </label>
                  <select
                    value={gateDecision}
                    onChange={(e) => setGateDecision(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl bg-white"
                  >
                    <option value="Approved">
                      Approve {currentStageObj.gate} → Advance to {nextStageObj?.shortName}
                    </option>
                    <option value="Conditional Hold">
                      Conditional Hold (Require More Pod Evidence)
                    </option>
                    <option value="No / Reject">
                      No / Stop Gate (SISTEM Gate Discipline)
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Steering Committee / Working Group Decision Note
                  </label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Record evidence rationale, anchor commitment status, or conditions..."
                    value={gateNote}
                    onChange={(e) => setGateNote(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold py-2.5 px-4 rounded-xl shadow-sm transition-colors cursor-pointer"
                >
                  {nextStageObj?.code === 'CLOSED' && gateDecision === 'Approved'
                    ? 'Approve SG6 & Close Mission'
                    : `Record ${currentStageObj.gate} Decision`}
                </button>
              </form>
            )}
          </div>

          {/* Immutable Gate Audit Log */}
          <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900">
              Secretariat Stage-Gate Decision Log
            </h3>
            {mission.gateLog.length === 0 ? (
              <p className="text-xs text-slate-400 py-8 text-center">
                No stage-gate decisions recorded yet.
              </p>
            ) : (
              <div className="space-y-3">
                {mission.gateLog.map((entry, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-indigo-700">
                        {entry.gate} · {entry.decision}
                      </span>
                      <span className="font-mono text-slate-400">{entry.date}</span>
                    </div>
                    <p className="text-slate-700">{entry.note}</p>
                    <p className="text-[11px] text-slate-400">Signed off by: {entry.by}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: EVIDENCE & FINANCIAL REPORT */}
      {subTab === 'report' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Mission Evidence & Financial Dossier
              </h3>
              <p className="text-xs text-slate-500">
                Decision-grade summary for Steering Committee, Anchor Ministry, and NSC reporting.
              </p>
            </div>
            <button
              onClick={exportDossierCSV}
              className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Export CSV Dossier</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-xs font-semibold text-slate-400 uppercase">
                Total Mission Commitment
              </span>
              <p className="text-2xl font-bold text-slate-900 mt-2">
                {formatCurrency(mission.budget)}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Remaining: {formatCurrency(remainingBudget)}
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-xs font-semibold text-slate-400 uppercase">
                Actual Disbursed ({spendPct}%)
              </span>
              <p className="text-2xl font-bold text-indigo-600 mt-2">
                {formatCurrency(totalSpent)}
              </p>
              <div className="mt-2 w-full bg-slate-100 rounded-full h-2">
                <div
                  className="bg-indigo-600 h-2 rounded-full"
                  style={{ width: `${spendPct}%` }}
                />
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-xs font-semibold text-slate-400 uppercase">
                Pod Evidence Readiness
              </span>
              <p className="text-2xl font-bold text-emerald-600 mt-2">
                {mission.pods.filter((p) => p.evidenceVerified).length} / {mission.pods.length} Pods
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Independently verified for SG5/SG6
              </p>
            </div>
          </div>

          {/* Funding & Co-Investment Split */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h4 className="text-sm font-bold text-slate-900">
              Funding & Private Sector Co-Investment Breakdown
            </h4>
            {costBySource.length === 0 ? (
              <p className="text-xs text-slate-400">No financial disbursements logged yet.</p>
            ) : (
              <div className="space-y-3">
                {costBySource.map(([source, amount]) => {
                  const pct =
                    totalSpent > 0 ? Math.round((amount / totalSpent) * 100) : 0;
                  return (
                    <div key={source} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-700">{source}</span>
                        <span className="font-bold text-slate-900">
                          {formatCurrency(amount)} ({pct}%)
                        </span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            source === 'Anchor Co-Investment'
                              ? 'bg-amber-500'
                              : 'bg-indigo-600'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 4. ACTIVATE NEW MISSION MODAL (NMI / IMI)
// ============================================================================
function NewMissionModal({ onClose, onCreate }) {
  const [name, setName] = useState('');
  const [track, setTrack] = useState('NMI');
  const [missionOwner, setMissionOwner] = useState('');
  const [missionDriver, setMissionDriver] = useState('');
  const [headlineMetric, setHeadlineMetric] = useState('');
  const [baselineValue, setBaselineValue] = useState('');
  const [targetValue, setTargetValue] = useState('');
  const [budget, setBudget] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onCreate({
      name: name.trim(),
      track,
      missionOwner:
        missionOwner.trim() ||
        (track === 'NMI' ? 'Anchor Ministry' : 'Industry Consortium Anchor'),
      missionDriver: missionDriver.trim() || 'Private Sector Consortium',
      orchestrator: 'MRANTI',
      headlineMetric: headlineMetric.trim() || 'Measurable national/industry outcome target',
      baselineValue: baselineValue.trim() || 'Baseline TBD',
      targetValue: targetValue.trim() || '2030 Target',
      budget: Number(budget) || 1000000,
      description:
        description.trim() ||
        'Mission activated under MRANTI SISTEM dual-track framework.',
      startDate: new Date().toISOString().split('T')[0],
      endDate: '2027-12-31',
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-slate-200 max-w-xl w-full p-6 shadow-xl space-y-5 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Activate New SISTEM Mission (Stage 1)
            </h2>
            <p className="text-xs text-slate-500">
              Select NMI (Government-led) or IMI (Industry-led) track and define the headline metric.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-sm">
          {/* Track Selector */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setTrack('NMI')}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                track === 'NMI'
                  ? 'border-blue-600 bg-blue-50/70 ring-1 ring-blue-600'
                  : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              <span className="text-xs font-bold text-blue-700 block">
                NMI · National Mission
              </span>
              <span className="text-[11px] text-slate-500">
                Ministry-led challenge, private sector driver
              </span>
            </button>
            <button
              type="button"
              onClick={() => setTrack('IMI')}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                track === 'IMI'
                  ? 'border-purple-600 bg-purple-50/70 ring-1 ring-purple-600'
                  : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              <span className="text-xs font-bold text-purple-700 block">
                IMI · Industry Mission
              </span>
              <span className="text-[11px] text-slate-500">
                Industry-led consortium, ministry-endorsed
              </span>
            </button>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Mission Title *
            </label>
            <input
              type="text"
              required
              placeholder="e.g., National Precision Oncology & Diagnostics"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {track === 'NMI' ? 'Anchor Ministry (Owner)' : 'Industry Anchor (Owner)'}
              </label>
              <input
                type="text"
                placeholder={track === 'NMI' ? 'e.g., MOSTI / MOH' : 'e.g., Petronas / Consortium'}
                value={missionOwner}
                onChange={(e) => setMissionOwner(e.target.value)}
                className="w-full px-3.5 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {track === 'NMI' ? 'Private Sector Driver' : 'Endorsing Ministry'}
              </label>
              <input
                type="text"
                placeholder={track === 'NMI' ? 'e.g., Corporate Buyer Group' : 'e.g., MITI / KKD'}
                value={missionDriver}
                onChange={(e) => setMissionDriver(e.target.value)}
                className="w-full px-3.5 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              One Headline Metric (SISTEM Proof)
            </label>
            <input
              type="text"
              placeholder="e.g., Cut hospital readmission rates across pilot districts"
              value={headlineMetric}
              onChange={(e) => setHeadlineMetric(e.target.value)}
              className="w-full px-3.5 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Baseline
              </label>
              <input
                type="text"
                placeholder="e.g., 24% Baseline"
                value={baselineValue}
                onChange={(e) => setBaselineValue(e.target.value)}
                className="w-full px-3.5 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Target
              </label>
              <input
                type="text"
                placeholder="e.g., < 12% by 2029"
                value={targetValue}
                onChange={(e) => setTargetValue(e.target.value)}
                className="w-full px-3.5 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Budget Pool (MYR)
              </label>
              <input
                type="number"
                min="0"
                placeholder="1500000"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full px-3.5 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Mission Scope & Challenge Summary
            </label>
            <textarea
              rows={2}
              placeholder="Describe the challenge and expected sandbox outcomes..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-sm cursor-pointer"
            >
              Activate Mission (S1)
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
