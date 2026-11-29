import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  Clock,
  DollarSign,
  Download,
  SlidersHorizontal,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import {
  BusinessInputs,
  BusinessStrategy,
  calculateBusinessEconomics,
  formatCurrencyCompact,
  STRATEGY_PROFILES,
} from './data/businessModel';
import { ExecutiveBriefHeader } from './components/ExecutiveBriefHeader';
import { ExecutiveFlowCanvas } from './components/ExecutiveFlowCanvas';
import { ProfitSensitivityTable } from './components/ProfitSensitivityTable';
import { RoutingLogicPanel } from './components/RoutingLogicPanel';
import { ResourceAllocationSimulator } from './components/ResourceAllocationSimulator';
import { RevenuePerformanceSection } from './components/RevenuePerformanceSection';
import { SalesScriptComparisonSection } from './components/SalesScriptComparisonSection';
import { BusinessNlpDesk } from './components/BusinessNlpDesk';
import { ExecutiveRoiMatrix } from './components/ExecutiveRoiMatrix';
import {
  createDefaultRoutingConfig,
  ROUTING_PRESETS,
  RoutingLogicConfig,
} from './data/routingLogic';
import {
  computeResourceAllocation,
  solveAgentCountForUtilization,
} from './data/resourceModel';

const NAV_LINKS = [
  { href: '#executive-brief', label: 'RevOps & MarOps Brief' },
  { href: '#live-simulator', label: 'Live Simulator' },
  { href: '#routing-logic', label: 'Time & Routing' },
  { href: '#resource-allocation', label: 'Team & Scripts' },
  { href: '#financials', label: 'Financials & Charts' },
];

export default function App() {
  const [strategy, setStrategy] = useState<BusinessStrategy>('paced_ai_nlp');
  const [dailyLeads, setDailyLeads] = useState<number>(8500);
  const [avgDealValueUsd, setAvgDealValueUsd] = useState<number>(480);
  const [hotLeadSharePct, setHotLeadSharePct] = useState<number>(62);
  const [agentCount, setAgentCount] = useState<number>(72);
  const [monthlyTrainingBudgetUsd, setMonthlyTrainingBudgetUsd] = useState<number>(14000);
  const [routingConfig, setRoutingConfig] = useState<RoutingLogicConfig>(() =>
    createDefaultRoutingConfig()
  );

  const resourceMetrics = useMemo(
    () =>
      computeResourceAllocation({
        agentCount,
        monthlyTrainingBudgetUsd,
        dailyLeads,
        hotLeadSharePct,
        strategy,
      }),
    [agentCount, monthlyTrainingBudgetUsd, dailyLeads, hotLeadSharePct, strategy]
  );

  const floorOccupancyPct = resourceMetrics.salesFloorUtilizationPct;

  const inputs: BusinessInputs = useMemo(
    () => ({
      strategy,
      dailyLeads,
      avgDealValueUsd,
      hotLeadSharePct,
      floorOccupancyPct,
      aiCostPerCallUsd: 0.06,
      humanCostPerCallUsd: resourceMetrics.humanCostPerCallUsd,
      trainingCloseLift: resourceMetrics.trainingCloseLift,
      routingConfig,
    }),
    [
      strategy,
      dailyLeads,
      avgDealValueUsd,
      hotLeadSharePct,
      floorOccupancyPct,
      resourceMetrics.humanCostPerCallUsd,
      resourceMetrics.trainingCloseLift,
      routingConfig,
    ]
  );

  const economics = useMemo(() => calculateBusinessEconomics(inputs), [inputs]);
  const activeProfile = STRATEGY_PROFILES[strategy];

  // One-click executive pitch storyline buttons for senior management demos
  const applyPitchStory = (step: 'human_only' | 'unpaced_ai' | 'paced_ai_nlp') => {
    setStrategy(step);
    if (step === 'human_only') {
      const vip = ROUTING_PRESETS.find((p) => p.id === 'vip_human_floor') ?? ROUTING_PRESETS[0];
      setRoutingConfig({
        presetId: vip.id,
        useCustomWeights: true,
        activeWindow: 'opening',
        nlpWarmTransferThreshold: vip.config.nlpWarmTransferThreshold,
        timeWindows: {
          opening: { ...vip.config.timeWindows.opening },
          midday: { ...vip.config.timeWindows.midday },
          afternoon: { ...vip.config.timeWindows.afternoon },
        },
        skillTags: {
          objection_closing: { ...vip.config.skillTags.objection_closing },
          warm_transfer_empathy: { ...vip.config.skillTags.warm_transfer_empathy },
          high_velocity_dialing: { ...vip.config.skillTags.high_velocity_dialing },
        },
      });
    } else if (step === 'unpaced_ai') {
      const agg = ROUTING_PRESETS.find((p) => p.id === 'ai_cost_saver') ?? ROUTING_PRESETS[0];
      setRoutingConfig({
        presetId: agg.id,
        useCustomWeights: true,
        activeWindow: 'opening',
        nlpWarmTransferThreshold: agg.config.nlpWarmTransferThreshold,
        timeWindows: {
          opening: { ...agg.config.timeWindows.opening },
          midday: { ...agg.config.timeWindows.midday },
          afternoon: { ...agg.config.timeWindows.afternoon },
        },
        skillTags: {
          objection_closing: { ...agg.config.skillTags.objection_closing },
          warm_transfer_empathy: { ...agg.config.skillTags.warm_transfer_empathy },
          high_velocity_dialing: { ...agg.config.skillTags.high_velocity_dialing },
        },
      });
    } else {
      setRoutingConfig(createDefaultRoutingConfig());
    }
  };

  const handleExportBoardCsv = () => {
    const header = [
      'Hour',
      'Shift_Stage',
      'Hot_Rep_Calls',
      'Cold_Rep_Calls',
      'AI_Voice_Calls',
      'Blended_Close_Rate_Pct',
      'Rep_AHT_Sec',
      'HandBack_Rate_Pct',
      'Hourly_Revenue_USD',
      'Revenue_At_Risk_USD',
    ];
    const rows = economics.intradayRows.map((r) => [
      r.hour,
      r.shiftStage,
      r.hotHumanCalls,
      r.coldHumanCalls,
      r.aiVoiceCalls,
      r.blendedCloseRatePct,
      r.humanAhtSec,
      r.handBackRatePct,
      r.totalRevenueUsd,
      r.revenueAtRiskUsd,
    ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cadenceops_revenue_forecast_${strategy}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-slate-200">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#live-simulator"
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            CadenceOps
          </a>

          {/* Zone 2: 5 Concise Single-Line Section Links */}
          <nav
            aria-label="Dashboard sections"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleExportBoardCsv}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Export Revenue CSV
            </button>
          </div>
        </div>
      </header>

      {/* Executive Pitch-First Layout: RevOps & MarOps Thesis -> Interactive Simulator -> Playgrounds -> Financials & Charts */}
      <main className="flex-1 max-w-[1360px] w-full mx-auto px-5 sm:px-6 lg:px-8 py-6 space-y-9">
        {/* TOP BRIEFING: Core Research Thesis + RevOps & Marketing Ops Operating Blueprint */}
        <ExecutiveBriefHeader strategy={strategy} onSelectStrategy={applyPitchStory} />

        {/* STAGE 1: Interactive Live Floor + 3-Step Management Pitch Switcher + Compact Headline Scoreboard */}
        <section id="live-simulator" className="scroll-mt-20 space-y-5">
          {/* Clean Executive Header + 3-Step Management Pitch Switcher */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 pb-4">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
                Sales Agent vs. AI Agent: Live Interactive Simulator
              </h2>
              <p className="text-sm text-slate-600 max-w-2xl">
                Test the RevOps &amp; Marketing Ops levers live—switch routing scenarios, balance time-of-day splits, and manage floor capacity with 100% P&amp;L reconciliation.
              </p>
            </div>

            {/* 3-Step Executive Pitch Story Switcher */}
            <div className="inline-flex flex-wrap items-center p-1 bg-slate-100 rounded-lg border border-slate-200 shrink-0">
              {(
                [
                  { id: 'human_only', label: '1. Standard Human Floor' },
                  { id: 'unpaced_ai', label: '2. Unpaced AI (Pitfall)' },
                  { id: 'paced_ai_nlp', label: '3. Paced AI + NLP (Best)' },
                ] as { id: BusinessStrategy; label: string }[]
              ).map((step) => (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => applyPitchStory(step.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    strategy === step.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {step.label}
                </button>
              ))}
            </div>
          </div>

          {/* Compact Live Headline Scoreboard (Single Scannable Bar — Full Financials Below) */}
          <div className="bg-white border border-slate-200 rounded-xl px-5 py-3 flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <div>
                <span className="text-slate-500">Monthly Revenue</span>
                <div className="font-mono tabular-nums text-base font-semibold text-slate-900">
                  {formatCurrencyCompact(economics.monthlyRevenueUsd)}
                </div>
              </div>
              <div className="hidden sm:block h-7 w-px bg-slate-200" aria-hidden="true" />
              <div>
                <span className="text-slate-500">Annual Lift vs. Unpaced AI</span>
                <div
                  className={`font-mono tabular-nums text-base font-semibold ${
                    economics.annualRevenueLiftVsUnpacedUsd > 0
                      ? 'text-emerald-700'
                      : economics.annualRevenueLiftVsUnpacedUsd < 0
                      ? 'text-red-700'
                      : 'text-slate-900'
                  }`}
                >
                  {economics.annualRevenueLiftVsUnpacedUsd > 0 ? '+' : ''}
                  {formatCurrencyCompact(economics.annualRevenueLiftVsUnpacedUsd)}/yr
                </div>
              </div>
              <div className="hidden sm:block h-7 w-px bg-slate-200" aria-hidden="true" />
              <div>
                <span className="text-slate-500">Monthly Net Profit</span>
                <div className="font-mono tabular-nums text-base font-semibold text-slate-900">
                  {formatCurrencyCompact(economics.dailyNetMarginUsd * 22)}
                </div>
              </div>
              <div className="hidden sm:block h-7 w-px bg-slate-200" aria-hidden="true" />
              <div>
                <span className="text-slate-500">Daily Deals Won</span>
                <div className="font-mono tabular-nums text-base font-semibold text-emerald-700">
                  {economics.dailyDealsClosed.toLocaleString()}{' '}
                  <span className="text-xs font-normal text-slate-500">
                    ({economics.humanDealsClosed} Sales · {economics.aiDealsClosed} AI)
                  </span>
                </div>
              </div>
              <div className="hidden sm:block h-7 w-px bg-slate-200" aria-hidden="true" />
              <div>
                <span className="text-slate-500">Team &amp; Cost/Call</span>
                <div className="font-mono tabular-nums text-base font-semibold text-slate-900">
                  {agentCount} agents · ${resourceMetrics.humanCostPerCallUsd.toFixed(2)}/call
                </div>
              </div>
            </div>

            <a
              href="#financials"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Full Financials &amp; Charts
              <ArrowDown className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* LIVE SIMS CALL CENTER FLOOR RIGHT ABOVE THE FOLD */}
          <ExecutiveFlowCanvas
            strategy={strategy}
            onStrategyChange={applyPitchStory}
            routingConfig={routingConfig}
            onRoutingConfigChange={setRoutingConfig}
            occupancyPct={floorOccupancyPct}
            hotLeadSharePct={hotLeadSharePct}
            avgDealValueUsd={avgDealValueUsd}
          />
        </section>

        {/* INTERACTIVE SANDBOX 2: Detailed Time-of-Day & Skill Routing Rules */}
        <RoutingLogicPanel
          inputs={inputs}
          config={routingConfig}
          onChange={setRoutingConfig}
        />

        {/* INTERACTIVE SANDBOX 3: Live Customer NLP Call Simulator (Let Executives Try Speaking/Chatting!) */}
        <BusinessNlpDesk strategy={strategy} avgDealValueUsd={avgDealValueUsd} />

        {/* INTERACTIVE SANDBOX 4: Team Staffing & Training Budget Simulator */}
        <ResourceAllocationSimulator
          agentCount={agentCount}
          monthlyTrainingBudgetUsd={monthlyTrainingBudgetUsd}
          onAgentCountChange={setAgentCount}
          onTrainingBudgetChange={setMonthlyTrainingBudgetUsd}
          inputs={inputs}
          metrics={resourceMetrics}
        />

        {/* INTERACTIVE SANDBOX 5: Sales Script A/B Performance Simulator */}
        <SalesScriptComparisonSection inputs={inputs} />

        {/* BOTTOM SECTION: Big Numbers, Commercial Assumptions, Profit Sensitivity & Executive Charts */}
        <section id="financials" className="scroll-mt-20 space-y-6 pt-6 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-slate-900">
                Executive Financials, Sensitivity &amp; Performance Charts
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                Boardroom P&amp;L projections, profit sensitivity stress tests, and intraday performance charts—synchronized live with every interactive control above.
              </p>
            </div>
            <span className="text-xs font-mono text-slate-500">
              Active Model: {activeProfile.shortName}
            </span>
          </div>

          {/* Interactive Commercial Assumptions Bar */}
          <div className="bg-white border border-slate-200 rounded-xl px-5 py-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 mb-3">
              <SlidersHorizontal className="w-3.5 h-3.5 text-slate-600" />
              <span>Commercial Business Assumptions</span>
              <span className="font-normal text-slate-400">·</span>
              <span className="font-normal text-slate-500">
                Tune volume, deal value, lead mix, or floor utilization to recalculate all boardroom numbers live
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="daily-leads-input" className="text-slate-600 font-medium">
                    Daily Outbound Leads
                  </label>
                  <span className="font-mono tabular-nums font-semibold text-slate-900">
                    {dailyLeads.toLocaleString()}
                  </span>
                </div>
                <input
                  id="daily-leads-input"
                  type="range"
                  min={2000}
                  max={20000}
                  step={500}
                  value={dailyLeads}
                  onChange={(e) => setDailyLeads(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="acv-input" className="text-slate-600 font-medium">
                    Average Deal Value (ACV)
                  </label>
                  <span className="font-mono tabular-nums font-semibold text-emerald-700">
                    ${avgDealValueUsd.toLocaleString()}
                  </span>
                </div>
                <input
                  id="acv-input"
                  type="range"
                  min={150}
                  max={1500}
                  step={10}
                  value={avgDealValueUsd}
                  onChange={(e) => setAvgDealValueUsd(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="hot-share-input" className="text-slate-600 font-medium">
                    Hot-Lead Pipeline Mix
                  </label>
                  <span className="font-mono tabular-nums font-semibold text-slate-900">
                    {hotLeadSharePct}% Hot / {100 - hotLeadSharePct}% Cold
                  </span>
                </div>
                <input
                  id="hot-share-input"
                  type="range"
                  min={35}
                  max={85}
                  step={1}
                  value={hotLeadSharePct}
                  onChange={(e) => setHotLeadSharePct(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="floor-occ-input" className="text-slate-600 font-medium">
                    Sales Floor Utilization
                  </label>
                  <span className="font-mono tabular-nums font-semibold text-slate-900">
                    {floorOccupancyPct}% · {agentCount} reps
                  </span>
                </div>
                <input
                  id="floor-occ-input"
                  type="range"
                  min={45}
                  max={100}
                  step={1}
                  value={floorOccupancyPct}
                  onChange={(e) => {
                    const desired = Number(e.target.value);
                    const solved = solveAgentCountForUtilization(
                      desired,
                      monthlyTrainingBudgetUsd,
                      dailyLeads,
                      hotLeadSharePct,
                      strategy
                    );
                    setAgentCount(solved);
                  }}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          {/* 4-Column Executive Revenue KPI Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
                <span>Projected Monthly Revenue</span>
                <DollarSign className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="mt-2 text-2xl font-mono tabular-nums font-semibold text-slate-900">
                {formatCurrencyCompact(economics.monthlyRevenueUsd)}
              </div>
              <div className="mt-1.5 text-[11px] font-mono tabular-nums text-slate-500">
                ${economics.dailyRevenueUsd.toLocaleString()}/day · {formatCurrencyCompact(economics.annualRevenueUsd)}/yr
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
                <span>Annual Revenue Impact vs. Unpaced AI</span>
                {economics.annualRevenueLiftVsUnpacedUsd >= 0 ? (
                  <TrendingUp className="w-4 h-4 text-emerald-600" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-red-600" />
                )}
              </div>
              <div
                className={`mt-2 text-2xl font-mono tabular-nums font-semibold ${
                  economics.annualRevenueLiftVsUnpacedUsd > 0
                    ? 'text-emerald-700'
                    : economics.annualRevenueLiftVsUnpacedUsd < 0
                    ? 'text-red-700'
                    : 'text-slate-900'
                }`}
              >
                {economics.annualRevenueLiftVsUnpacedUsd > 0 ? '+' : ''}
                {formatCurrencyCompact(economics.annualRevenueLiftVsUnpacedUsd)}
                <span className="text-xs font-normal text-slate-500"> /yr</span>
              </div>
              <div className="mt-1.5 text-[11px] font-mono tabular-nums text-slate-500">
                {economics.monthlyRevenueLiftVsUnpacedUsd >= 0 ? '+' : ''}
                {formatCurrencyCompact(economics.monthlyRevenueLiftVsUnpacedUsd)}/mo · {activeProfile.cherryPickRiskLevel} cherry-pick risk
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
                <span>Daily Net Contribution Margin</span>
                <span className="font-mono text-[11px] text-slate-500">
                  CPA ${economics.costPerAcquisitionUsd.toFixed(0)}
                </span>
              </div>
              <div className="mt-2 text-2xl font-mono tabular-nums font-semibold text-slate-900">
                ${economics.dailyNetMarginUsd.toLocaleString()}
              </div>
              <div className="mt-1.5 text-[11px] font-mono tabular-nums text-slate-500">
                OpEx ${economics.dailyOperatingCostUsd.toLocaleString()}/day · {economics.dailyDealsClosed.toLocaleString()} deals won
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
                <span>Close Rate &amp; Handle Time</span>
                <Clock className="w-4 h-4 text-slate-400" />
              </div>
              <div className="mt-2 flex items-baseline gap-2.5">
                <span className="text-2xl font-mono tabular-nums font-semibold text-slate-900">
                  {economics.blendedCloseRatePct.toFixed(2)}%
                </span>
                <span className="text-sm font-mono tabular-nums text-slate-600">
                  · {economics.avgHumanAhtSec}s AHT
                </span>
              </div>
              <div className="mt-1.5 text-[11px] font-mono tabular-nums text-slate-500">
                Opening hand-backs: {economics.openingHandBackPct}% · {economics.warmTransferDealsClosed} warm transfers/day
              </div>
            </div>
          </div>

          {/* Exact Daily Deal Pipeline Reconciliation Strip */}
          <div className="bg-white border border-slate-200 rounded-xl px-5 py-3.5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-xs">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <div>
                  <div className="text-[11px] font-medium text-slate-500">Daily Pipeline Leads</div>
                  <div className="font-mono tabular-nums text-sm font-semibold text-slate-900">
                    {dailyLeads.toLocaleString()}{' '}
                    <span className="text-[11px] font-normal text-slate-500">
                      ({economics.humanCallsPerDay.toLocaleString()} Sales + {economics.aiCallsPerDay.toLocaleString()} AI)
                    </span>
                  </div>
                </div>
                <span className="font-mono text-slate-400 font-semibold">=</span>
                <div>
                  <div className="text-[11px] font-medium text-emerald-700">Closed-Won</div>
                  <div className="font-mono tabular-nums text-sm font-semibold text-emerald-700">
                    {economics.dailyDealsClosed.toLocaleString()} deals{' '}
                    <span className="text-[11px] font-normal text-emerald-700/80">
                      (${economics.dailyRevenueUsd.toLocaleString()})
                    </span>
                  </div>
                </div>
                <span className="font-mono text-slate-400 font-semibold">+</span>
                <div>
                  <div className="text-[11px] font-medium text-amber-700">Returned Deals</div>
                  <div className="font-mono tabular-nums text-sm font-semibold text-amber-700">
                    {economics.dailyReturnedDeals.toLocaleString()} deals{' '}
                    <span className="text-[11px] font-normal text-amber-700/80">
                      (${(economics.dailyReturnedDeals * avgDealValueUsd).toLocaleString()} pipeline)
                    </span>
                  </div>
                </div>
                <span className="font-mono text-slate-400 font-semibold">+</span>
                <div>
                  <div className="text-[11px] font-medium text-slate-600">Closed Lost</div>
                  <div className="font-mono tabular-nums text-sm font-semibold text-slate-700">
                    {economics.dailyClosedLostDeals.toLocaleString()} deals{' '}
                    <span className="text-[11px] font-normal text-slate-500">
                      (${(economics.dailyClosedLostDeals * avgDealValueUsd).toLocaleString()} filtered/opt-out)
                    </span>
                  </div>
                </div>
              </div>

              <div className="font-mono tabular-nums text-[11px] text-emerald-700 font-medium whitespace-nowrap shrink-0">
                {(
                  economics.dailyDealsClosed +
                  economics.dailyReturnedDeals +
                  economics.dailyClosedLostDeals
                ).toLocaleString()}{' '}
                / {dailyLeads.toLocaleString()} Reconciled
              </div>
            </div>
          </div>

          {/* Profit Sensitivity Analysis Table (±5%, ±10%, ±20% ACV & Close Rate) */}
          <ProfitSensitivityTable
            inputs={inputs}
            economics={economics}
            onSelectStrategy={applyPitchStory}
          />

          {/* Detailed Revenue, Call Volume, Close Rate & Handle Time Charts */}
          <RevenuePerformanceSection inputs={inputs} economics={economics} />

          {/* Executive Operating Playbook */}
          <ExecutiveRoiMatrix economics={economics} />
        </section>
      </main>

      {/* Clean Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            CadenceOps Revenue Operations Simulator · Calibrated on 567,090 real outbound acquisition calls
          </span>
          <div className="flex items-center gap-4">
            <a href="#live-simulator" className="hover:text-slate-900 transition-colors">
              Live Simulator
            </a>
            <a href="#live-nlp" className="hover:text-slate-900 transition-colors">
              Live NLP Call
            </a>
            <a href="#financials" className="hover:text-slate-900 transition-colors">
              Financials &amp; Charts
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
