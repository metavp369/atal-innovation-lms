import React, { useState } from 'react';
import { INCUBATION_VENTURES } from '@/data/lmsData';
import {
  Rocket, TrendingUp, IndianRupee, Users, Calendar,
  ChevronRight, Target, Zap, Building2, Award,
  ArrowUpRight, Clock, X
} from 'lucide-react';

const IncubationTracker: React.FC = () => {
  const [selectedVenture, setSelectedVenture] = useState<typeof INCUBATION_VENTURES[0] | null>(null);

  const stageColors: Record<string, { bg: string; text: string; bar: string }> = {
    'Ideation': { bg: 'bg-gray-100', text: 'text-gray-700', bar: 'bg-gray-400' },
    'Prototype': { bg: 'bg-blue-50', text: 'text-blue-700', bar: 'bg-blue-500' },
    'MVP': { bg: 'bg-purple-50', text: 'text-purple-700', bar: 'bg-purple-500' },
    'Growth': { bg: 'bg-green-50', text: 'text-green-700', bar: 'bg-green-500' },
    'Scale': { bg: 'bg-orange-50', text: 'text-orange-700', bar: 'bg-orange-500' },
  };

  const stageProgress: Record<string, number> = {
    'Ideation': 15, 'Prototype': 35, 'MVP': 55, 'Growth': 75, 'Scale': 95,
  };

  const totalFunding = INCUBATION_VENTURES.reduce((a, v) => a + parseInt(v.fundingRaised.replace('L', '')), 0);
  const totalCredits = INCUBATION_VENTURES.reduce((a, v) => a + v.studioCredits, 0);
  const totalSessions = INCUBATION_VENTURES.reduce((a, v) => a + v.mentorSessions, 0);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#0B1A3B] via-[#1F3C88] to-[#2D5AC7] rounded-2xl p-6 lg:p-8">
        <div className="flex items-center gap-3 mb-2">
          <Rocket size={24} className="text-[#FF9933]" />
          <h2 className="text-xl font-bold text-white">Incubation Hub</h2>
        </div>
        <p className="text-blue-200 text-sm">Track ventures, mentor sessions, funding rounds, and studio credits</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          {[
            { label: 'Active Ventures', value: INCUBATION_VENTURES.length, icon: Building2 },
            { label: 'Total Funding', value: `${totalFunding}L`, icon: IndianRupee },
            { label: 'Studio Credits', value: totalCredits, icon: Zap },
            { label: 'Mentor Sessions', value: totalSessions, icon: Users },
          ].map(stat => (
            <div key={stat.label} className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <stat.icon size={16} className="text-[#FF9933] mb-2" />
              <p className="text-xl font-bold text-white">{stat.value}</p>
              <p className="text-[10px] text-blue-200">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Venture Pipeline */}
      <div className="bg-white rounded-xl border border-gray-100 p-5">
        <h3 className="font-bold text-[#0B1A3B] mb-4">Venture Pipeline</h3>
        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
          {['Ideation', 'Prototype', 'MVP', 'Growth', 'Scale'].map((stage, i) => {
            const count = INCUBATION_VENTURES.filter(v => v.stage === stage).length;
            const colors = stageColors[stage];
            return (
              <React.Fragment key={stage}>
                <div className={`flex items-center gap-2 px-4 py-2 rounded-xl ${colors.bg} flex-shrink-0`}>
                  <span className={`text-sm font-bold ${colors.text}`}>{stage}</span>
                  <span className={`text-xs font-bold ${colors.text} bg-white/50 px-1.5 py-0.5 rounded-full`}>{count}</span>
                </div>
                {i < 4 && <ChevronRight size={16} className="text-gray-300 flex-shrink-0" />}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Ventures Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {INCUBATION_VENTURES.map(venture => {
          const colors = stageColors[venture.stage];
          const progress = stageProgress[venture.stage];

          return (
            <div
              key={venture.id}
              onClick={() => setSelectedVenture(venture)}
              className="bg-white rounded-xl border border-gray-100 p-5 hover:shadow-xl hover:border-gray-200 transition-all duration-300 cursor-pointer group"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#1F3C88] to-[#FF9933] rounded-xl flex items-center justify-center">
                    <Rocket size={20} className="text-white" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-800 group-hover:text-[#1F3C88] transition-colors">{venture.name}</h4>
                    <p className="text-xs text-gray-500">{venture.sector}</p>
                  </div>
                </div>
                <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${colors.bg} ${colors.text}`}>{venture.stage}</span>
              </div>

              <div className="flex items-center gap-3 mt-4">
                <img src={venture.founderImg} alt="" className="w-7 h-7 rounded-full object-cover" />
                <div>
                  <p className="text-xs font-medium text-gray-700">{venture.founder}</p>
                  <p className="text-[10px] text-gray-400">Founder</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 mt-4">
                <div className="text-center">
                  <p className="text-sm font-bold text-[#0B1A3B]">{venture.fundingRaised}</p>
                  <p className="text-[10px] text-gray-400">Funding</p>
                </div>
                <div className="text-center">
                  <p className="text-sm font-bold text-[#0B1A3B]">{venture.studioCredits}h</p>
                  <p className="text-[10px] text-gray-400">Studio Credits</p>
                </div>
                <div className="text-center">
                  <p className="text-sm font-bold text-[#0B1A3B]">{venture.mentorSessions}</p>
                  <p className="text-[10px] text-gray-400">Sessions</p>
                </div>
              </div>

              <div className="mt-4">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] text-gray-400">Stage Progress</span>
                  <span className="text-[10px] font-bold text-gray-600">{progress}%</span>
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${colors.bar}`} style={{ width: `${progress}%` }} />
                </div>
              </div>

              <div className="mt-3 flex items-center gap-2">
                <Target size={12} className="text-[#FF9933]" />
                <span className="text-[10px] text-gray-500">Next: <span className="font-medium text-gray-700">{venture.nextMilestone}</span></span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Venture Detail Modal */}
      {selectedVenture && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedVenture(null)}>
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="p-6 space-y-5">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 bg-gradient-to-br from-[#1F3C88] to-[#FF9933] rounded-xl flex items-center justify-center">
                    <Rocket size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#0B1A3B]">{selectedVenture.name}</h3>
                    <p className="text-sm text-gray-500">{selectedVenture.sector}</p>
                  </div>
                </div>
                <button onClick={() => setSelectedVenture(null)} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X size={16} className="text-gray-400" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gray-50 rounded-xl p-3">
                  <p className="text-[10px] text-gray-400">Stage</p>
                  <p className="text-sm font-bold text-gray-800">{selectedVenture.stage}</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3">
                  <p className="text-[10px] text-gray-400">Funding Raised</p>
                  <p className="text-sm font-bold text-gray-800">{selectedVenture.fundingRaised}</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3">
                  <p className="text-[10px] text-gray-400">Studio Credits Used</p>
                  <p className="text-sm font-bold text-gray-800">{selectedVenture.studioCredits} hours</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3">
                  <p className="text-[10px] text-gray-400">Mentor Sessions</p>
                  <p className="text-sm font-bold text-gray-800">{selectedVenture.mentorSessions}</p>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-bold text-[#0B1A3B] mb-3">Funding Timeline</h4>
                <div className="space-y-3">
                  {[
                    { round: 'Pre-Seed', amount: '5L', date: '2025-06', status: 'Completed' },
                    { round: 'Seed', amount: selectedVenture.fundingRaised, date: '2025-12', status: selectedVenture.stage === 'Growth' || selectedVenture.stage === 'Scale' ? 'Completed' : 'In Progress' },
                    { round: 'Series A', amount: 'TBD', date: '2026-Q3', status: 'Planned' },
                  ].map((round, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full flex-shrink-0 ${
                        round.status === 'Completed' ? 'bg-green-500' :
                        round.status === 'In Progress' ? 'bg-[#FF9933]' : 'bg-gray-300'
                      }`} />
                      <div className="flex-1 flex items-center justify-between">
                        <div>
                          <p className="text-xs font-bold text-gray-800">{round.round}</p>
                          <p className="text-[10px] text-gray-400">{round.date}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs font-bold text-[#0B1A3B]">{round.amount}</p>
                          <p className={`text-[10px] font-medium ${
                            round.status === 'Completed' ? 'text-green-600' :
                            round.status === 'In Progress' ? 'text-orange-600' : 'text-gray-400'
                          }`}>{round.status}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-r from-[#0B1A3B] to-[#1F3C88] rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Target size={14} className="text-[#FF9933]" />
                  <span className="text-xs font-bold text-white">Next Milestone</span>
                </div>
                <p className="text-sm text-blue-200">{selectedVenture.nextMilestone}</p>
              </div>

              <div className="flex gap-3">
                <button className="flex-1 py-2.5 bg-[#1F3C88] text-white rounded-xl text-sm font-medium hover:bg-[#162d6b] transition-colors">
                  Schedule Mentor Session
                </button>
                <button className="flex-1 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-200 transition-colors">
                  Request Studio Credits
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default IncubationTracker;
