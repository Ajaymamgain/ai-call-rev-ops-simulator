import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  GitBranch,
  Megaphone,
  SlidersHorizontal,
} from 'lucide-react';
import { BusinessStrategy } from '../data/businessModel';

interface ExecutiveBriefHeaderProps {
  strategy: BusinessStrategy;
  onSelectStrategy: (strategy: BusinessStrategy) => void;
}

type BriefTab = 'paradox' | 'revops' | 'marops';

export const ExecutiveBriefHeader: React.FC<ExecutiveBriefHeaderProps> = ({
  strategy,
  onSelectStrategy,
}) => {
  const [activeTab, setActiveTab] = useState<BriefTab>('revops');

  return (
    <section
      id="executive-brief"
      className="scroll-mt-20 bg-white border border-slate-200 rounded-xl overflow-hidden"
    >
      {/* Top Thesis Banner */}
      <div className="px-5 sm:px-6 pt-5 pb-4 border-b border-slate-200 flex flex-col lg:flex-row lg:items-start justify-between gap-4">
        <div className="space-y-1.5 max-w-3xl">
          <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
            Executive Presentation Thesis · Fu et al. (Sept 2026) · 567,090 Outbound Acquisition Calls
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
            When Better Opportunities Backfire: Sales Agent vs. AI Agent Strategy
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Deploying parallel AI voice agents to absorb cold leads mechanically enriches the human sales queue—yet causes human close rates to drop where enrichment is highest. Below is the empirical paradox and our joint <strong className="font-semibold text-slate-900">RevOps</strong> and <strong className="font-semibold text-slate-900">Marketing Ops</strong> operating blueprint to capture AI cost savings without eroding conversion.
          </p>
        </div>

        {/* 3-Tab Switcher for Boardroom Walkthrough */}
        <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200 shrink-0 self-start">
          {(
            [
              { id: 'paradox', label: '1. The Paradox' },
              { id: 'revops', label: '2. RevOps Plan' },
              { id: 'marops', label: '3. Marketing Ops Plan' },
            ] as { id: BriefTab; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Empirical Evidence Strip (4 Hard Numbers from the Study) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-slate-200 bg-slate-50/70 border-b border-slate-200">
        <div className="px-5 py-3">
          <div className="text-[11px] font-medium text-slate-500">Opening Hot-Lead Surge</div>
          <div className="mt-0.5 flex items-baseline gap-2">
            <span className="font-mono tabular-nums text-lg font-semibold text-slate-900">+23.4 pp</span>
            <span className="text-[11px] text-slate-500">Calls 1–3 of shift</span>
          </div>
        </div>
        <div className="px-5 py-3">
          <div className="text-[11px] font-medium text-slate-500">Early Conversion Drop</div>
          <div className="mt-0.5 flex items-baseline gap-2">
            <span className="font-mono tabular-nums text-lg font-semibold text-red-700">−4.5 pp</span>
            <span className="text-[11px] text-slate-500">−17.0% hot-lead yield</span>
          </div>
        </div>
        <div className="px-5 py-3">
          <div className="text-[11px] font-medium text-slate-500">Behavioral Pullback</div>
          <div className="mt-0.5 flex items-baseline gap-2">
            <span className="font-mono tabular-nums text-lg font-semibold text-amber-700">+8.1 pp</span>
            <span className="text-[11px] text-slate-500">returns · −13% call effort</span>
          </div>
        </div>
        <div className="px-5 py-3">
          <div className="text-[11px] font-medium text-slate-500">Paced Rhythm Recovery</div>
          <div className="mt-0.5 flex items-baseline gap-2">
            <span className="font-mono tabular-nums text-lg font-semibold text-emerald-700">+13.5%</span>
            <span className="text-[11px] text-slate-500">yield lift (φ: 0.22 → 0.10)</span>
          </div>
        </div>
      </div>

      {/* Active Tab Content */}
      <div className="p-5 sm:p-6">
        {activeTab === 'paradox' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-900">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                  1. Front-Loaded Enrichment Raises Reservation Value
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  When AI absorbs &gt;60% of cold leads, human agents face a surge of hot leads right at shift start (+23.4 pp on calls 1–3). Expecting another easy hot lead immediately next makes persisting with a tough prospect feel less worthwhile.
                </p>
              </div>

              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-900">
                  <BarChart3 className="w-4 h-4 text-red-600 shrink-0" />
                  2. Cherry-Picking Erases Mechanical Gains (30×)
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Agents return opening hot leads +8.1 pp more often and cut call duration by −13%. Returned leads aren&apos;t worthless—they convert downstream at <span className="font-mono font-semibold text-slate-900">5.7% vs. 3.0%</span> (~1.9×). Behavioral loss (−17.6%) wipes out the +0.6% ordering gain.
                </p>
              </div>

              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-900">
                  <CheckCircle2 className="w-4 h-4 text-slate-700 shrink-0" />
                  3. Day-Level KPIs Hide a 7-to-1 Conversion Leak
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Output per 50 human calls looks up +6.3% only because human volume fell −31.8% while total conversions fell −27.5%. Daily, humans lose <span className="font-mono font-semibold text-slate-900">50.5 hot deals</span> against just <span className="font-mono font-semibold text-slate-900">7.7</span> recovered by AI on cold leads.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs">
              <span className="text-slate-600">
                <strong className="font-semibold text-slate-900">Core takeaway:</strong> AI routing is a behavioral intervention, not just a cost lever. Do not roll back AI—redesign how work is paced and scored.
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onSelectStrategy('unpaced_ai')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                    strategy === 'unpaced_ai'
                      ? 'bg-amber-600 text-white border-amber-600'
                      : 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
                  }`}
                >
                  Simulate Unpaced AI Pitfall
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('revops')}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-slate-900 bg-white border border-slate-200 hover:bg-slate-50 rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  See RevOps Fix <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'revops' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5">
                <div className="text-xs font-semibold text-slate-900">
                  1. Stagger Intraday Hot-Lead Rhythm
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Smooth hot-lead release across the full shift (easing rhythm φ from 0.22 back to 0.10) and blend light discovery calls early. Recovers <span className="font-mono font-semibold text-emerald-700">+13.5% yield/call</span> while keeping AI cold-lead offload intact.
                </p>
              </div>

              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5">
                <div className="text-xs font-semibold text-slate-900">
                  2. Track Call-Position Cohorts, Not Averages
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Dispersed shift start times hide early-shift losses inside clock-hour and daily averages. Instrument RevOps dashboards by <span className="font-mono font-semibold text-slate-900">call-attempt position (1–3, 4–6, 7–12, 81+)</span> to catch persistence drops early.
                </p>
              </div>

              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5">
                <div className="text-xs font-semibold text-slate-900">
                  3. Put Guardrails on Lead Reallocation
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Zero-penalty returns invite cherry-picking of easy closes. Require a minimum talk-time floor or structured disposition code before returning hot leads, and include <span className="font-semibold text-slate-800">retained-lead conversion</span> in rep scorecards.
                </p>
              </div>

              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5">
                <div className="text-xs font-semibold text-slate-900">
                  4. Bridge AI &amp; Human via NLP Warm Transfers
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Break the rigid silo where cold leads stay trapped with AI. Use real-time NLP intent scoring to warm-transfer high-signal prospects directly to Empathy/Closing specialists, paired with live AI Co-Pilot rebuttals.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs">
              <div className="inline-flex items-center gap-1.5 text-slate-600">
                <GitBranch className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>
                  <strong className="font-semibold text-slate-900">RevOps Owner:</strong> Queue architecture, shift-position telemetry, reallocation governance, and rep coaching.
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onSelectStrategy('paced_ai_nlp')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                    strategy === 'paced_ai_nlp'
                      ? 'bg-emerald-700 text-white border-emerald-700'
                      : 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                  }`}
                >
                  Run Revenue-Paced AI + NLP
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('marops')}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-slate-900 bg-white border border-slate-200 hover:bg-slate-50 rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  Marketing Ops Plan <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'marops' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5">
                <div className="text-xs font-semibold text-slate-900">
                  1. Sub-Score &ldquo;Hot&rdquo; Leads by Friction Level
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Binary Hot/Cold tags (payment-page exit vs. browse) lump easy closes with objection-heavy buyers. Enrich MQL/SQL scoring with behavioral depth (plan comparisons, cart size, repeat visits) so high-friction hot leads route straight to senior closers.
                </p>
              </div>

              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5">
                <div className="text-xs font-semibold text-slate-900">
                  2. Smooth Paid-Media Ingestion into Dialer Queues
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Morning ad-spend spikes flood queues right when ~29% of shifts start (9:00–9:30 AM), worsening front-loading. Pace campaign delivery and trigger instant SMS/email quote recaps while buffering overflow so speed-to-lead stays sharp all day.
                </p>
              </div>

              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5">
                <div className="text-xs font-semibold text-slate-900">
                  3. Automate Nurture for Returned &amp; AI-Screened Leads
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Stop bouncing returned hot leads cold into a shared pool. Trigger objection-specific MarOps nurture (deductible FAQ, coverage proof, guarantee) between attempts—and recycle AI-warmed cold leads back into human priority on engagement.
                </p>
              </div>

              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5">
                <div className="text-xs font-semibold text-slate-900">
                  4. Measure Full-Funnel CAC &amp; Net Pipeline Yield
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Isolated AI deflection metrics hide a 7:1 hot-lead leak. Align Marketing attribution to <span className="font-semibold text-slate-800">combined Sales + AI net revenue per acquired lead</span> and true blended CPA so ad spend isn&apos;t wasted feeding morning hand-backs.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs">
              <div className="inline-flex items-center gap-1.5 text-slate-600">
                <Megaphone className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                <span>
                  <strong className="font-semibold text-slate-900">Marketing Ops Owner:</strong> Multi-tier lead scoring, demand pacing, automated objection nurture, and full-funnel CAC attribution.
                </span>
              </div>
              <a
                href="#routing-logic"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Configure Time-of-Day &amp; Skill Routing
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
