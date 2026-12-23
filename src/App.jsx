import {disconnect,sync} from './identity.mjs';
import {Login,Access,EditMission} from './Access.jsx';
import React, { useState, useMemo, useEffect, useCallback } from 'react';
import {
  LayoutDashboard,
  FolderKanban,
  Plus,
  Search,
  DollarSign,
  CheckCircle2,
  Lock,
  Unlock,
  Trash2,
  ChevronRight,
  ChevronLeft,
  UserCheck,
  ShieldCheck,
  Receipt,
  PieChart,
  TrendingUp,
  X,
  Download,
  Target,
  BookOpen,
  ExternalLink,
  FlaskConical,
  Scale,
  FileCheck2,
  Coins,
  RefreshCw,
  Cloud,
  CloudOff,
  Settings,
} from 'lucide-react';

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
    badge: 'bg-blue-50 text-blue-700 border-blue-200',
    dot: 'bg-blue-500',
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

const REVENUE_STREAMS = [
  'Anchor Off-Take / Procurement',
  'Commercial Licensing & Royalties',
  'Pilot Service & SaaS Fees',
  'Export / B2B Sales',
  'IP Spin-Off / Joint Venture',
];

const formatCurrency = (val) =>
  new Intl.NumberFormat('en-MY', {
    style: 'currency',
    currency: 'MYR',
    maximumFractionDigits: 0,
  }).format(val || 0);

const getStageInfo = (stageCode) =>
  SISTEM_STAGES.find((s) => s.code === stageCode) || SISTEM_STAGES[0];

function Brand(){
  return <img className="w-36 h-11 object-contain object-left" referrerPolicy="no-referrer" src="https://cdn.prod.website-files.com/6719e3902a71ea8154ba371d/6996a2c470a01e3f32ffa080_M30.png" alt="MRANTI" />;
}

function PlaybookLink() {
  return (
    <a href="https://mranti-sistem.shaarialwi.workers.dev/" target="_blank" rel="noopener noreferrer"
       aria-label="Open Mission Playbook in a new tab" title="Mission Playbook · Opens in a new tab"
       className="inline-flex items-center gap-1.5 rounded-lg border border-blue-300 bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-800 hover:bg-blue-100 focus-visible:outline-2 focus-visible:outline-offset-2">
      <BookOpen size={15} aria-hidden="true" /> Mission Playbook <ExternalLink size={13} aria-hidden="true" />
    </a>
  );
}

export default function App() {
  const [signedInEmail, setSignedInEmail] = useState('');
  const [missions,setMissions]=useState([]);
  const [syncStatus,setSyncStatus]=useState('login');
  const client='1068242884929-iaf5eln4l6o8ccl8ag0bpssl20s3gnqd.apps.googleusercontent.com';
  const [dataView,setView]=useState({role:'',mine:[]})
  const [mine,setMine]=useState(false)
  const admin=dataView.role==='Admin'
  const writable=admin||dataView.role==='Owner'
  const canModifyMission=m=>admin||(dataView.role==='Owner'&&dataView.mine.includes(String(m.id)))
  const [syncError,setSyncError]=useState('');
  const version=React.useRef(null);
  const busy=React.useRef(false);
  async function request(next,login=false){
    if(busy.current) return;
    busy.current=true;
    setSyncError('');
    setSyncStatus(next?'syncing':'loading');
    const fail=e=>{
      busy.current=false;
      version.current=null;
      setView({role:"",mine:[]});setSignedInEmail("");setMissions([]);setSelectedMissionId(null);setActiveTab("dashboard");setIsNewMissionModalOpen(false);
      setSyncError(e.message || 'Unable to verify the sheet. Reload before editing.');
      setSyncStatus('error');
    };
    try {
      const data=await sync(login?null:version.current,next)
      if(login){setActiveTab('dashboard');setSelectedMissionId(null);setMine(false);setIsNewMissionModalOpen(false)}
      setView(data)
      busy.current=false;
      version.current=data.version;
      setSignedInEmail(data.email);
      setMissions(data.missions);
      setSyncStatus('synced');
    } catch(e){fail(e)}
  }

  function updateMissionsAndSync(updater){
    if(!version.current || busy.current) return;
    request(typeof updater==='function'?updater(missions):updater);
  }
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedMissionId, setSelectedMissionId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [trackFilter, setTrackFilter] = useState('ALL');
  const [stageFilter, setStageFilter] = useState('ALL');
  const [isNewMissionModalOpen, setIsNewMissionModalOpen] = useState(false);



  const selectedMission = useMemo(
    () => missions.find((m) => m.id === selectedMissionId) || null,
    [missions, selectedMissionId]
  );

  // Portfolio-wide SISTEM metrics (including Pod Revenue)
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
    const totalTargetRevenue = missions.reduce(
      (sum, m) =>
        sum + m.pods.reduce((pSum, p) => pSum + (Number(p.targetRevenue) || 0), 0),
      0
    );
    const totalActualRevenue = missions.reduce(
      (sum, m) =>
        sum + m.revenues.reduce((rSum, r) => rSum + (Number(r.amount) || 0), 0),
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
      totalTargetRevenue,
      totalActualRevenue,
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

  // --- MUTATIONS ---
  const handleCreateMission = (newMissionData) => {
    const newMission = {
      id: `m-${Date.now()}`,
      code: `MDI-${newMissionData.track}-0${missions.length + 1}`,
      ...newMissionData,
      ownerId: signedInEmail,
      stage: 'S1',
      gateStatus: 'Drafting SG1 Submission',
      currentMetricProgress: 5,
      gateLog: [],
      pods: [],
      costs: [],
      revenues: [],
    };
    updateMissionsAndSync([newMission, ...missions]);
    setIsNewMissionModalOpen(false);
    setSelectedMissionId(newMission.id);
    setActiveTab('missions');
  };

  const handleStageGateAction = (missionId, targetStage, decision, note) => {
    updateMissionsAndSync((prev) =>
      prev.map((m) => {
        if (m.id !== missionId) return m;
        const currentStageObj = getStageInfo(m.stage);
        const newLogEntry = {
          gate: currentStageObj.gate,
          decision,
          date: new Date().toISOString().split('T')[0],
          by: signedInEmail,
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
    if (!admin) return;
    updateMissionsAndSync((prev) =>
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
                  by: signedInEmail,
                  note: 'Mission reopened for post-scale review.',
                },
              ],
            }
          : m
      )
    );
  };

  const handleDeleteMission = (missionId) => {
    if (!missions.some(m=>m.id===missionId&&canModifyMission(m))||!confirm('Delete this mission and its linked records?')) return;
    updateMissionsAndSync((prev) => prev.filter((m) => m.id !== missionId));
    if (selectedMissionId === missionId) setSelectedMissionId(null);
  };

  const handleAddPod = (missionId, podData) => {
    updateMissionsAndSync((prev) =>
      prev.map((m) => {
        if (m.id !== missionId) return m;
        const newPod = {
          id: `pod-${Date.now()}`,
          code: `POD-0${m.pods.length + 1}`,
          ...podData,
          actualCost: 0,
          actualRevenue: 0,
          evidenceVerified: false,
        };
        return { ...m, pods: [...m.pods, newPod] };
      })
    );
  };

  const handleUpdatePod = (missionId, podId, updates) => {
    updateMissionsAndSync((prev) =>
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
    updateMissionsAndSync((prev) =>
      prev.map((m) => {
        if (m.id !== missionId) return m;
        return {
          ...m,
          pods: m.pods.filter((p) => p.id !== podId),
          costs: m.costs.map((c) => (c.podId === podId ? { ...c, podId: '' } : c)),
          revenues: m.revenues.map((r) => (r.podId === podId ? { ...r, podId: '' } : r)),
        };
      })
    );
  };

  const handleAddCost = (missionId, costData) => {
    updateMissionsAndSync((prev) =>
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
    updateMissionsAndSync((prev) =>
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

  const handleAddRevenue = (missionId, revData) => {
    updateMissionsAndSync((prev) =>
      prev.map((m) => {
        if (m.id !== missionId) return m;
        const newRev = {
          id: `rev-${Date.now()}`,
          ...revData,
        };
        const updatedPods = revData.podId
          ? m.pods.map((p) =>
              p.id === revData.podId
                ? { ...p, actualRevenue: (Number(p.actualRevenue) || 0) + revData.amount }
                : p
            )
          : m.pods;
        return {
          ...m,
          pods: updatedPods,
          revenues: [newRev, ...m.revenues],
        };
      })
    );
  };

  const handleDeleteRevenue = (missionId, revId) => {
    updateMissionsAndSync((prev) =>
      prev.map((m) => {
        if (m.id !== missionId) return m;
        const target = m.revenues.find((r) => r.id === revId);
        const updatedPods =
          target && target.podId
            ? m.pods.map((p) =>
                p.id === target.podId
                  ? {
                      ...p,
                      actualRevenue: Math.max(
                        0,
                        (Number(p.actualRevenue) || 0) - target.amount
                      ),
                    }
                  : p
              )
            : m.pods;
        return {
          ...m,
          pods: updatedPods,
          revenues: m.revenues.filter((r) => r.id !== revId),
        };
      })
    );
  };

  const handleUpdateMetricProgress = (missionId, val) => {
    updateMissionsAndSync((prev) =>
      prev.map((m) => (m.id === missionId ? { ...m, currentMetricProgress: val } : m))
    );
  };

  return (
    <div className="workspace min-h-screen flex flex-col">
      <style>{`
      .workspace{--color-blue-600:#2563eb;--color-blue-700:#1d4ed8;--color-slate-900:#0f172a;background:linear-gradient(165deg,#f8fbff,#edf4ff 65%,#f6faff);color:#10182b;font-family:Inter,'Segoe UI',Arial,sans-serif}
      .workspace button{cursor:pointer}.workspace button:disabled{cursor:not-allowed}
      .workspace .paper,.workspace main .bg-white.shadow-sm{background:white;border:1px solid #dce6f4;border-radius:21px;box-shadow:0 10px 26px #285cc810,0 2px 5px #19396906}
      .paper{padding:clamp(16px,1.6vw,24px);min-width:0}
      .workspace .eyebrow{font-size:11px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:#2563eb}
      .workspace .primary{background:#2563eb;color:white;border-radius:13px;font-weight:700;padding:12px 16px;box-shadow:0 7px 18px #2563eb30;display:inline-flex;align-items:center;justify-content:center;gap:7px;font-size:14px}
      .workspace .primary:hover{background:#1d4ed8}
      .workspace header nav>*{display:inline-flex;align-items:center;justify-content:center;gap:6px;background:#fff;border:1px solid #d4dfef;border-radius:12px;padding:0 14px;min-height:44px;color:#334155;font-size:13px;font-weight:700;white-space:nowrap;box-shadow:0 2px 4px #19396908;transition:background .15s,border-color .15s}
      .workspace header nav>*:hover{color:#1d4ed8;background:#eff6ff;border-color:#93baff}
      .workspace header nav>[aria-current=page]{color:white;background:#2563eb;border-color:#2563eb;box-shadow:0 4px 10px #2563eb30}
      .workspace header nav button span{background:#eaf1ff;color:#1d4ed8;padding:1px 6px;border-radius:8px;font-size:11px}
      .workspace header nav>[aria-current=page] span{background:#ffffff33;color:white}
      .workspace header nav>*:focus-visible{outline:2px solid #2563eb;outline-offset:3px}
      .workspace header nav a svg:first-child{display:none}
      @media(max-width:600px){.workspace header nav>*{font-size:11px;padding:7px 4px;white-space:normal;line-height:1.2;gap:3px;flex:1;min-width:0}.workspace header nav a svg{display:none}.workspace header.paper{padding:12px}}
      `}</style>
      <header className="paper xl:sticky top-2 z-30 mx-auto mt-3 flex flex-wrap items-center justify-between gap-3" style={{width:'min(96%,1560px)',paddingBlock:10}}>
        <div className="flex items-center gap-3"><Brand/><Target className="text-blue-600" size={29}/></div>
        <nav className="flex items-center justify-center gap-1.5 sm:gap-2 w-full xl:w-auto order-last xl:order-none">
          <button aria-current={!selectedMission && activeTab==='dashboard'?'page':undefined} onClick={()=>{setActiveTab('dashboard');setSelectedMissionId(null)}}>Dashboard</button>
          <button aria-current={selectedMission || activeTab==='missions'?'page':undefined} onClick={()=>{setActiveTab('missions');setSelectedMissionId(null)}}>Missions &amp; Pods <span className="text-blue-600">{missions.length}</span></button>
          {admin&&<button aria-current={activeTab==='users'?'page':undefined} onClick={()=>{setActiveTab('users');setSelectedMissionId(null)}}>User management</button>}
          <PlaybookLink/>
        </nav>
        <div className="flex flex-wrap items-center gap-3">
          <button onClick={()=>request()} title="Reload from Google Sheets" className="text-emerald-700 text-xs flex gap-1 items-center font-semibold"><Cloud size={15}/>Sheets Live</button>
          {writable&&<button className="primary" onClick={()=>setIsNewMissionModalOpen(true)}><Plus size={17}/>New mission</button>}
          {signedInEmail && <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-2 py-1">
            <span className="rounded-lg bg-blue-100 text-blue-600 p-2"><UserCheck size={18}/></span>
            <div><div title={signedInEmail} className="text-xs font-bold truncate max-w-48">{signedInEmail}</div>
            <button onClick={()=>{disconnect();location.reload()}} className="text-xs text-slate-500 hover:text-blue-700">{dataView.role} · Disconnect</button></div>
          </div>}
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="mx-auto flex-1 py-9" style={{width:"min(96%,1560px)"}}>
         {admin&&activeTab==='users'?<Access key={version.current} data={dataView} save={request}/>:selectedMission ? (<>
          {canModifyMission(selectedMission)&&<EditMission key={version.current} mission={selectedMission} save={updated=>request(missions.map(m=>m.id===updated.id?updated:m))}/>}
          <MissionDetailView
            mission={selectedMission}
            
            hasSession={admin}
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
            onAddRevenue={(data) => handleAddRevenue(selectedMission.id, data)}
            onDeleteRevenue={(revId) => handleDeleteRevenue(selectedMission.id, revId)}
            onUpdateMetricProgress={(val) =>
              handleUpdateMetricProgress(selectedMission.id, val)
            }
          />
        </>) : activeTab === 'dashboard' ? (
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
          <>
          {dataView.role==='Owner'&&<button className="primary mb-4" onClick={()=>setMine(!mine)}>{mine?'Show all missions':'My missions'}</button>}
          <MissionDirectoryView
            missions={mine?filteredMissions.filter(canModifyMission):filteredMissions}
            canModifyMission={canModifyMission}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            trackFilter={trackFilter}
            setTrackFilter={setTrackFilter}
            stageFilter={stageFilter}
            setStageFilter={setStageFilter}
            hasSession={writable}
            onSelectMission={(id) => setSelectedMissionId(id)}
            onOpenNewModal={() => setIsNewMissionModalOpen(true)}
            onDeleteMission={handleDeleteMission}
          /></>
        )}
      </main>

      {writable && isNewMissionModalOpen && (
        <NewMissionModal
          onClose={() => setIsNewMissionModalOpen(false)}
          onCreate={handleCreateMission}
        />
      )}

      {syncStatus!=='synced' && <div style={{position:'fixed',inset:0,zIndex:9999,background:'linear-gradient(145deg,#f8fbff,#e8f1ff)',display:'grid',placeItems:'center',overflow:'auto',padding:16}}>
        <section className="paper w-full max-w-md space-y-5" style={{padding:32}}>
        <Brand/><div className="eyebrow">MRANTI SISTEM workspace</div>
        <h1 className="text-2xl font-bold">Mission &amp; Pod Tracker</h1>
        {['login','error'].includes(syncStatus)?<>
        <p className="text-sm text-slate-600">Use your MRANTI Google account. An active SISTEM role is required.</p>
        {syncError && <p role="alert" className="text-sm text-red-700">{syncError} Check the sheet before retrying an edit.</p>}
        <Login client={client} login={()=>request(null,true)}/>
        </>:<p role="status">{syncStatus==='loading'?'Connecting to Google Sheets…':'Saving changes…'}</p>}
        {syncStatus === 'login' && <PlaybookLink />}
        </section></div>}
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
  const netPortfolioMargin = stats.totalActualRevenue - stats.totalActualCost;

  return (
    <div className="space-y-5">
      <div className="pb-6 border-b border-blue-100">
        <p className="eyebrow">MRANTI SISTEM workspace</p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight">Mission Control</h1>
        <p className="text-sm text-slate-600 mt-2">Track national and industry missions, delivery pods and commercial outcomes.</p>
      </div>
      <div className="grid md:grid-cols-2 gap-5">
        {[
          ['Missions',stats.total, 'National and industry initiatives',stats.nmiCount,stats.imiCount,'NMI','IMI',stats.closedCount+' closed'],
          ['Delivery pods',stats.totalPods,'Evidence verification across all missions',stats.verifiedPods,stats.totalPods-stats.verifiedPods,'Verified','Pending',stats.inSandbox+' missions in S5']
        ].map(([name,total,desc,x,y,l,r,note])=>
          <section className="paper" key={name}>
            <div className="flex justify-between gap-3"><div><h2 className="font-bold">{name}</h2><p className="text-xs text-slate-500 mt-1">{desc}</p></div><b className="text-4xl font-extrabold">{total}</b></div>
            <div className="flex overflow-hidden rounded-full h-3 my-4 bg-slate-100">
              <div className="bg-blue-600" style={{width:(total?100*x/total:0)+'%'}}/>
              <div className="bg-cyan-500" style={{width:(total?100*y/total:0)+'%'}}/>
            </div>
            <div className="grid grid-cols-2 gap-6 text-xs text-slate-600">
              <span><b className="float-right text-slate-900">{x}</b><span className="text-blue-600">●</span> {l}</span>
              <span><b className="float-right text-slate-900">{y}</b><span className="text-cyan-500">●</span> {r}</span>
            </div>
            <div className="mt-5 flex justify-between text-xs"><a className="font-bold text-blue-600" href="#portfolio">Show details ↓</a><span className="text-slate-500">{note}</span></div>
          </section>)}
      </div>
      <div className="grid grid-cols-1 gap-5">
        <section className="paper">
          <p className="eyebrow">Stage gates · SG1–SG6</p>
          <h2 className="text-xl font-extrabold mt-1 tracking-tight">Mission pipeline</h2>
          <p className="text-sm text-slate-500 mt-1 mb-5">Select a mission to review its progress and gate decisions.</p>
          <div role="region" aria-label="Mission pipeline stages" tabIndex={0} className="grid gap-3 overflow-x-auto pb-2" style={{gridTemplateColumns:"repeat(7,minmax(132px,1fr))"}}>
          {SISTEM_STAGES.map(st=>{
            const group=missions.filter(m=>m.stage===st.code);
            return <div key={st.code} className={'border rounded-2xl p-3 min-h-28 '+(group.length?'border-blue-200 bg-blue-50/50':'border-slate-200')}>
              <div className="flex justify-between items-center text-xs font-bold text-blue-700">{st.code}<span className="text-lg text-slate-900">{group.length}</span></div>
              <h3 className="text-xs font-semibold text-slate-700 mt-1">{st.name}</h3>
              {group.map(m=><button key={m.id} title={m.name} onClick={()=>onSelectMission(m.id)} className="block text-xs text-blue-700 font-bold mt-2 text-left hover:underline break-all">{m.code || m.name} ↗</button>)}
            </div>
          })}
          </div>
        </section>
        <section className="paper">
          <p className="eyebrow">Financial overview</p>
          <h2 className="text-xl font-extrabold mt-1 tracking-tight">Budget &amp; returns</h2>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {[[ 'Total budget',stats.totalBudget],['Actual spend',stats.totalActualCost],['Anchor co-investment ('+coInvestRatio+'%)',stats.anchorCoInvest],['Pod revenue',stats.totalActualRevenue],['Net return',netPortfolioMargin]].map(([label,value])=>
            <div key={label} className="flex flex-col gap-2 rounded-xl bg-slate-50 p-3 text-sm"><span className="text-slate-600">{label}</span><b className={label==='Net return'?(value<0?'text-red-600':'text-emerald-700'):''}>{formatCurrency(value)}</b></div>)}
          </div>
        </section>
      </div>

      {/* Mission Portfolio Scorecards */}
      <div id="portfolio" className="space-y-4 scroll-mt-44">
        <h2 className="text-base font-bold text-slate-900">
          Mission Portfolio, Headline Metrics & Commercial Revenue
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {missions.map((mission) => {
            const stageObj = getStageInfo(mission.stage);
            const spent = mission.costs.reduce((sum, c) => sum + c.amount, 0);
            const earned = mission.revenues.reduce((sum, r) => sum + r.amount, 0);

            return (
              <div
                key={mission.id}
                onClick={() => onSelectMission(mission.id)}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md hover:border-blue-300 transition-all cursor-pointer flex flex-col justify-between"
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
                      <span className="text-blue-600">{mission.currentMetricProgress}%</span>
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
                        className="bg-blue-600 h-1.5 rounded-full"
                        style={{ width: `${mission.currentMetricProgress}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-slate-400 block">
                      {mission.pods.length} Pods · Spend vs Revenue
                    </span>
                    <span className="font-bold text-slate-800">
                      {formatCurrency(spent)}
                    </span>{' '}
                    <span className="text-slate-400">/</span>{' '}
                    <span className="font-bold text-emerald-600">
                      {formatCurrency(earned)} Rev
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 font-semibold text-blue-600">
                    Open <ChevronRight className="w-4 h-4" />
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
function MissionDirectoryView({canModifyMission,
  missions,
  searchQuery,
  setSearchQuery,
  trackFilter,
  setTrackFilter,
  stageFilter,
  setStageFilter,
  hasSession,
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
            Key in new missions, advance through SG1–SG6 gates, manage pilot pods & commercial revenue, and close institutionalised missions.
          </p>
        </div>
        {hasSession&&<button
          onClick={onOpenNewModal}
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-sm transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Key-In New Mission</span>
        </button>}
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
            className="w-full pl-10 pr-4 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <select
          value={trackFilter}
          onChange={(e) => setTrackFilter(e.target.value)}
          className="px-3.5 py-2 text-sm border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="ALL">All Tracks (NMI + IMI)</option>
          <option value="NMI">NMI · Government-Led</option>
          <option value="IMI">IMI · Industry-Led</option>
        </select>
        <select
          value={stageFilter}
          onChange={(e) => setStageFilter(e.target.value)}
          className="px-3.5 py-2 text-sm border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                <th className="py-3.5 px-4">Cost vs Pod Revenue</th>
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
                  const earned = mission.revenues.reduce((s, r) => s + r.amount, 0);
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
                        <p className="font-bold text-slate-900">
                          {formatCurrency(spent)}{' '}
                          <span className="font-normal text-slate-400">spend</span>
                        </p>
                        <p className="font-bold text-emerald-600">
                          {formatCurrency(earned)}{' '}
                          <span className="font-normal text-slate-400">revenue</span>
                        </p>
                      </td>
                      <td
                        className="py-4 px-4 text-right"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="inline-flex items-center gap-2">
                          <button
                            onClick={() => onSelectMission(mission.id)}
                            className="px-3 py-1.5 text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors cursor-pointer"
                          >
                            Manage
                          </button>
                          {canModifyMission(mission) && (
                            <button
                              onClick={() => onDeleteMission(mission.id)}
                              title="Delete Mission"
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
// 3. MISSION WORKSPACE (STAGE-GATES, PODS, REVENUE, COSTS & REPORTING)
// ============================================================================
function MissionDetailView({
  mission,

  hasSession,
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
  onAddRevenue,
  onDeleteRevenue,
  onUpdateMetricProgress,
}) {
  const [subTab, setSubTab] = useState('pods');
  const [gateDecision, setGateDecision] = useState('Approved');
  const [gateNote, setGateNote] = useState('');

  // Pod form state
  const [podName, setPodName] = useState('');
  const [podHypothesis, setPodHypothesis] = useState('');
  const [podEstCost, setPodEstCost] = useState('');
  const [podTargetRev, setPodTargetRev] = useState('');

  // Cost form state
  const [costTitle, setCostTitle] = useState('');
  const [costSource, setCostSource] = useState(FUNDING_SOURCES[0]);
  const [costAmount, setCostAmount] = useState('');
  const [costPodId, setCostPodId] = useState('');

  // Revenue form state
  const [revTitle, setRevTitle] = useState('');
  const [revStream, setRevStream] = useState(REVENUE_STREAMS[0]);
  const [revAmount, setRevAmount] = useState('');
  const [revPodId, setRevPodId] = useState('');

  const currentStageIndex = SISTEM_STAGES.findIndex((s) => s.code === mission.stage);
  const currentStageObj = SISTEM_STAGES[currentStageIndex] || SISTEM_STAGES[0];
  const nextStageObj =
    currentStageIndex >= 0 && currentStageIndex < SISTEM_STAGES.length - 1
      ? SISTEM_STAGES[currentStageIndex + 1]
      : null;

  const isClosed = mission.stage === 'CLOSED';
  const totalSpent = mission.costs.reduce((s, c) => s + c.amount, 0);
  const totalRevenue = mission.revenues.reduce((s, r) => s + r.amount, 0);
  const totalTargetRevenue = mission.pods.reduce(
    (s, p) => s + (Number(p.targetRevenue) || 0),
    0
  );
  const netMissionMargin = totalRevenue - totalSpent;
  const remainingBudget = mission.budget - totalSpent;
  const spendPct =
    mission.budget > 0 ? Math.min(100, Math.round((totalSpent / mission.budget) * 100)) : 0;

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
      targetRevenue: Number(podTargetRev) || 0,
    });
    setPodName('');
    setPodHypothesis('');
    setPodEstCost('');
    setPodTargetRev('');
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

  const submitRevenue = (e) => {
    e.preventDefault();
    if (!revTitle.trim() || !Number(revAmount)) return;
    onAddRevenue({
      title: revTitle.trim(),
      stream: revStream,
      amount: Number(revAmount),
      podId: revPodId,
      date: new Date().toISOString().split('T')[0],
    });
    setRevTitle('');
    setRevAmount('');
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
      ['Total Disbursed Cost (MYR)', totalSpent],
      ['Total Commercial Revenue (MYR)', totalRevenue],
      ['Net Commercial Return (MYR)', netMissionMargin],
      [],
      [
        'POD CODE',
        'POD NAME',
        'STATUS',
        'PROGRESS %',
        'EST COST (MYR)',
        'ACTUAL COST (MYR)',
        'TARGET REV (MYR)',
        'ACTUAL REV (MYR)',
        'NET MARGIN (MYR)',
        'EVIDENCE VERIFIED',
      ],
      ...mission.pods.map((p) => {
        const pRev = Number(p.actualRevenue) || 0;
        const pCost = Number(p.actualCost) || 0;
        return [
          p.code,
          p.name,
          p.status,
          p.progress,
          p.estimatedCost,
          pCost,
          p.targetRevenue || 0,
          pRev,
          pRev - pCost,
          p.evidenceVerified ? 'YES' : 'PENDING',
        ];
      }),
      [],
      ['DATE', 'REVENUE ITEM', 'REVENUE STREAM', 'LINKED POD', 'AMOUNT (MYR)'],
      ...mission.revenues.map((r) => {
        const linked = mission.pods.find((p) => p.id === r.podId);
        return [r.date, r.title, r.stream, linked ? linked.code : 'Mission-Wide', r.amount];
      }),
      [],
      ['DATE', 'EXPENSE ITEM', 'FUNDING SOURCE', 'LINKED POD', 'AMOUNT (MYR)'],
      ...mission.costs.map((c) => {
        const linked = mission.pods.find((p) => p.id === c.podId);
        return [c.date, c.title, c.source, linked ? linked.code : 'Mission-Wide', c.amount];
      }),
    ];

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      rows
        .map((r) =>
          r.map((cell) => `"${String(cell ?? '').replace(/"/g, '""')}"`).join(',')
        )
        .join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `${mission.code}_SISTEM_Evidence_Revenue_Dossier.csv`);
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
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Missions</span>
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          {isClosed && hasSession && (
            <button
              onClick={onReopenMission}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100 rounded-xl transition-colors cursor-pointer"
            >
              <Unlock className="w-3.5 h-3.5" />
              <span>Reopen Mission</span>
            </button>
          )}
          {canEdit && (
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
                <span className="text-xs font-bold text-blue-700">{mission.orchestrator}</span>
              </div>
            </div>
          </div>

          {/* Headline North Star Metric Box */}
          <div className="lg:w-80 bg-blue-950 text-white p-5 rounded-2xl shadow-sm shrink-0">
            <div className="flex items-center justify-between text-xs text-blue-300 font-semibold">
              <span>ONE HEADLINE METRIC</span>
              <Target className="w-4 h-4 text-blue-400" />
            </div>
            <p className="text-sm font-bold mt-2 leading-snug">{mission.headlineMetric}</p>
            <div className="mt-3 flex items-center justify-between text-xs text-blue-200">
              <span>{mission.baselineValue}</span>
              <span>→ {mission.targetValue}</span>
            </div>
            <div className="mt-2 w-full bg-blue-900 rounded-full h-2">
              <div
                className="bg-emerald-400 h-2 rounded-full transition-all"
                style={{ width: `${mission.currentMetricProgress}%` }}
              />
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-xs text-blue-300">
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
                      ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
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
                Pod edits, revenue/cost entries, and stage transitions are locked. Only Steering Committee (Admin) can reopen this mission.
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
          onClick={() => setSubTab('revenues')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
            subTab === 'revenues'
              ? 'bg-emerald-700 text-white shadow-sm'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <Coins className="w-4 h-4" />
          <span>Pod Revenue Ledger ({mission.revenues.length})</span>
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
          <span>Cost & Co-Investment ({mission.costs.length})</span>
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
          <span>Stage-Gate Review ({currentStageObj.gate})</span>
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

      {/* TAB 1: DELIVERY PODS (WITH REVENUE & MARGIN TRACKING) */}
      {subTab === 'pods' && (
        <div className="space-y-6">
          {canEdit && (
            <form
              onSubmit={submitPod}
              className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
            >
              <div className="md:col-span-3">
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  New Delivery Pod Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Community Screening"
                  value={podName}
                  onChange={(e) => setPodName(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="md:col-span-3">
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Pilot Hypothesis
                </label>
                <input
                  type="text"
                  placeholder="Operational & commercial value..."
                  value={podHypothesis}
                  onChange={(e) => setPodHypothesis(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                  className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-emerald-700 mb-1">
                  Target Revenue (MYR)
                </label>
                <input
                  type="number"
                  min="0"
                  placeholder="800000"
                  value={podTargetRev}
                  onChange={(e) => setPodTargetRev(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm border border-emerald-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2 px-4 rounded-xl transition-colors cursor-pointer"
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
                const canVerifyEvidence = canEdit;
                const podActualRev = Number(pod.actualRevenue) || 0;
                const podTargetRevVal = Number(pod.targetRevenue) || 0;
                const podActualCostVal = Number(pod.actualCost) || 0;
                const podNetMargin = podActualRev - podActualCostVal;
                const revAttainment =
                  podTargetRevVal > 0
                    ? Math.min(100, Math.round((podActualRev / podTargetRevVal) * 100))
                    : 0;

                return (
                  <div
                    key={pod.id}
                    className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-4"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[11px] font-mono font-bold text-blue-600">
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
                              onClick={() => confirm("Delete this pod?") && onDeletePod(pod.id)}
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
                          <span className="font-bold text-blue-600">{pod.progress}%</span>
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
                            className="w-full accent-blue-600 cursor-pointer"
                          />
                        ) : (
                          <div className="w-full bg-slate-100 rounded-full h-2">
                            <div
                              className="bg-blue-600 h-2 rounded-full"
                              style={{ width: `${pod.progress}%` }}
                            />
                          </div>
                        )}
                      </div>

                      {/* Pod Commercial Revenue & Margin Card */}
                      <div className="mt-4 p-3 rounded-xl bg-emerald-50/60 border border-emerald-200/80 space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-emerald-900 flex items-center gap-1">
                            <Coins className="w-3.5 h-3.5 text-emerald-600" />
                            Commercial Revenue ({revAttainment}% of Target)
                          </span>
                          <span
                            className={`text-[11px] font-bold px-2 py-0.5 rounded ${
                              podNetMargin >= 0
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-rose-100 text-rose-700'
                            }`}
                          >
                            Net: {podNetMargin >= 0 ? '+' : ''}
                            {formatCurrency(podNetMargin)}
                          </span>
                        </div>

                        <div className="flex items-baseline justify-between text-xs">
                          <div>
                            <span className="font-bold text-emerald-700 text-sm">
                              {formatCurrency(podActualRev)}
                            </span>{' '}
                            <span className="text-slate-500">
                              / {formatCurrency(podTargetRevVal)} target
                            </span>
                          </div>
                          {canEdit && (
                            <button
                              type="button"
                              onClick={() => {
                                setRevPodId(pod.id);
                                setSubTab('revenues');
                              }}
                              className="text-[11px] font-semibold text-emerald-700 hover:underline cursor-pointer"
                            >
                              + Log Revenue →
                            </button>
                          )}
                        </div>

                        <div className="w-full bg-emerald-200/60 rounded-full h-1.5">
                          <div
                            className="bg-emerald-600 h-1.5 rounded-full transition-all"
                            style={{ width: `${revAttainment}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <div>
                        <span className="text-slate-400 block">Actual vs Est. Cost</span>
                        <span className="font-bold text-slate-800">
                          {formatCurrency(podActualCostVal)}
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
                        } ${
                          canVerifyEvidence
                            ? 'cursor-pointer hover:opacity-80'
                            : 'opacity-60 cursor-not-allowed'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>
                          {pod.evidenceVerified ? 'Evidence Verified' : 'Pending Verification'}
                        </span>
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* TAB 2: POD REVENUE LEDGER */}
      {subTab === 'revenues' && (
        <div className="space-y-6">
          {canEdit && (
            <form
              onSubmit={submitRevenue}
              className="bg-white p-5 rounded-2xl border border-emerald-200 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
            >
              <div className="md:col-span-4">
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Commercial Revenue / Off-Take Description
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Anchor Hospital Pilot Off-Take Contract"
                  value={revTitle}
                  onChange={(e) => setRevTitle(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div className="md:col-span-3">
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Revenue Stream
                </label>
                <select
                  value={revStream}
                  onChange={(e) => setRevStream(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {REVENUE_STREAMS.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Generating Pod
                </label>
                <select
                  value={revPodId}
                  onChange={(e) => setRevPodId(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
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
                <label className="block text-xs font-semibold text-emerald-700 mb-1">
                  Amount (MYR)
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  placeholder="250000"
                  value={revAmount}
                  onChange={(e) => setRevAmount(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm border border-emerald-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div className="md:col-span-1">
                <button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold py-2 px-3 rounded-xl transition-colors cursor-pointer"
                >
                  Add
                </button>
              </div>
            </form>
          )}

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-emerald-50/70 border-b border-emerald-100 text-[11px] font-bold uppercase tracking-wider text-emerald-900">
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Commercial Revenue Item</th>
                  <th className="py-3 px-4">Revenue Stream</th>
                  <th className="py-3 px-4">Generating Pod</th>
                  <th className="py-3 px-4 text-right">Amount (MYR)</th>
                  {canEdit && <th className="py-3 px-4 text-right">Action</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {mission.revenues.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-10 text-center text-slate-400">
                      No commercial revenue entries recorded yet.
                    </td>
                  </tr>
                ) : (
                  mission.revenues.map((rev) => {
                    const linkedPod = mission.pods.find((p) => p.id === rev.podId);
                    return (
                      <tr key={rev.id} className="hover:bg-slate-50/70">
                        <td className="py-3.5 px-4 text-xs font-mono text-slate-500">
                          {rev.date}
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-slate-800">
                          {rev.title}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                            {rev.stream}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-xs text-slate-600">
                          {linkedPod ? `${linkedPod.code} · ${linkedPod.name}` : 'Mission-Wide'}
                        </td>
                        <td className="py-3.5 px-4 text-right font-bold text-emerald-700">
                          +{formatCurrency(rev.amount)}
                        </td>
                        {canEdit && (
                          <td className="py-3.5 px-4 text-right">
                            <button
                              onClick={() => onDeleteRevenue(rev.id)}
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

      {/* TAB 3: COST & CO-INVESTMENT LEDGER */}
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
                  className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="md:col-span-3">
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Funding / Co-Investment Source
                </label>
                <select
                  value={costSource}
                  onChange={(e) => setCostSource(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                  className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="md:col-span-1">
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2 px-3 rounded-xl transition-colors cursor-pointer"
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

      {/* TAB 4: STAGE-GATE GOVERNANCE & MISSION CLOSURE */}
      {subTab === 'gates' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">
                Stage-Gate Decision ({currentStageObj.gate})
              </h3>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-blue-50 text-blue-700">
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
              !hasSession?<p>Only Admins can record gate decisions.</p>:<form onSubmit={submitGate} className="space-y-4">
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
                    className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2.5 px-4 rounded-xl shadow-sm transition-colors cursor-pointer"
                >
                  {nextStageObj?.code === 'CLOSED' && gateDecision === 'Approved'
                    ? 'Approve SG6 & Close Mission'
                    : `Record ${currentStageObj.gate} Decision`}
                </button>
              </form>
            )}
          </div>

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
                      <span className="font-bold text-blue-700">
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

      {/* TAB 5: EVIDENCE & FINANCIAL REPORT (WITH POD-BY-POD P&L) */}
      {subTab === 'report' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Mission Evidence & Commercial Financial Dossier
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-xs font-semibold text-slate-400 uppercase">
                Total Mission Budget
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
              <p className="text-2xl font-bold text-blue-600 mt-2">
                {formatCurrency(totalSpent)}
              </p>
              <div className="mt-2 w-full bg-slate-100 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full"
                  style={{ width: `${spendPct}%` }}
                />
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-emerald-200 shadow-sm">
              <span className="text-xs font-semibold text-emerald-700 uppercase">
                Pod Commercial Revenue
              </span>
              <p className="text-2xl font-bold text-emerald-600 mt-2">
                {formatCurrency(totalRevenue)}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Target: {formatCurrency(totalTargetRevenue)}
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-xs font-semibold text-slate-400 uppercase">
                Net Commercial Return
              </span>
              <p
                className={`text-2xl font-bold mt-2 ${
                  netMissionMargin >= 0 ? 'text-emerald-600' : 'text-rose-600'
                }`}
              >
                {netMissionMargin >= 0 ? '+' : ''}
                {formatCurrency(netMissionMargin)}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                {mission.pods.filter((p) => p.evidenceVerified).length} / {mission.pods.length} Pods Verified
              </p>
            </div>
          </div>

          {/* Pod-by-Pod Revenue vs Cost Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-slate-100">
              <h4 className="text-sm font-bold text-slate-900">
                Pod-by-Pod Commercial Revenue vs. Cost Breakdown
              </h4>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    <th className="py-3 px-4">Pod</th>
                    <th className="py-3 px-4">Stage</th>
                    <th className="py-3 px-4 text-right">Actual Cost</th>
                    <th className="py-3 px-4 text-right">Target Revenue</th>
                    <th className="py-3 px-4 text-right">Actual Revenue</th>
                    <th className="py-3 px-4 text-right">Net Margin</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {mission.pods.map((p) => {
                    const pCost = Number(p.actualCost) || 0;
                    const pRev = Number(p.actualRevenue) || 0;
                    const pMargin = pRev - pCost;
                    return (
                      <tr key={p.id}>
                        <td className="py-3 px-4 font-bold text-slate-900">
                          {p.code} · {p.name}
                        </td>
                        <td className="py-3 px-4 text-slate-600">{p.status}</td>
                        <td className="py-3 px-4 text-right font-semibold text-slate-700">
                          {formatCurrency(pCost)}
                        </td>
                        <td className="py-3 px-4 text-right text-slate-500">
                          {formatCurrency(p.targetRevenue)}
                        </td>
                        <td className="py-3 px-4 text-right font-bold text-emerald-700">
                          {formatCurrency(pRev)}
                        </td>
                        <td
                          className={`py-3 px-4 text-right font-bold ${
                            pMargin >= 0 ? 'text-emerald-600' : 'text-rose-600'
                          }`}
                        >
                          {pMargin >= 0 ? '+' : ''}
                          {formatCurrency(pMargin)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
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
                              : 'bg-blue-600'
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
              className="w-full px-3.5 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                className="w-full px-3.5 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                className="w-full px-3.5 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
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
              className="w-full px-3.5 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                className="w-full px-3.5 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                className="w-full px-3.5 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                className="w-full px-3.5 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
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
              className="w-full px-3.5 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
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
              className="px-5 py-2 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-sm cursor-pointer"
            >
              Activate Mission (S1)
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// 5. GOOGLE SHEETS BACKEND CONNECTION MODAL
// ============================================================================
