import React, { useState } from 'react';
import { CAPSTONE_PROJECTS, CapstoneProject } from '@/data/lmsData';
import {
  Trophy, CheckCircle2, Circle, Clock, FileText, Shield,
  Users, Star, ChevronRight, Plus, Upload, Eye,
  AlertTriangle, Award, X
} from 'lucide-react';

const CapstoneTracker: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<CapstoneProject | null>(null);
  const [filterStatus, setFilterStatus] = useState('All');
  const [showNewProposal, setShowNewProposal] = useState(false);
  const [proposalTitle, setProposalTitle] = useState('');
  const [proposalDesc, setProposalDesc] = useState('');
  const [proposalSubmitted, setProposalSubmitted] = useState(false);

  const filteredProjects = filterStatus === 'All'
    ? CAPSTONE_PROJECTS
    : CAPSTONE_PROJECTS.filter(p => p.status === filterStatus);

  const statusColors: Record<string, string> = {
    'Proposal': 'bg-gray-100 text-gray-700',
    'In Progress': 'bg-blue-50 text-blue-700',
    'Review': 'bg-purple-50 text-purple-700',
    'Jury Evaluation': 'bg-orange-50 text-orange-700',
    'Completed': 'bg-green-50 text-green-700',
  };

  const handleSubmitProposal = () => {
    if (!proposalTitle || !proposalDesc) return;
    setProposalSubmitted(true);
    setTimeout(() => {
      setProposalSubmitted(false);
      setShowNewProposal(false);
      setProposalTitle('');
      setProposalDesc('');
    }, 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-[#0B1A3B]">Capstone & Industry Projects</h2>
          <p className="text-xs text-gray-500 mt-1">Track proposals, milestones, evaluations, and portfolio publishing</p>
        </div>
        <button
          onClick={() => setShowNewProposal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-[#FF9933] text-white rounded-xl text-sm font-medium hover:bg-[#e88a2a] transition-colors"
        >
          <Plus size={16} />
          New Proposal
        </button>
      </div>

      {/* Status Filters */}
      <div className="flex flex-wrap gap-2">
        {['All', 'Proposal', 'In Progress', 'Review', 'Jury Evaluation', 'Completed'].map(status => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              filterStatus === status ? 'bg-[#1F3C88] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filteredProjects.map(project => {
          const completedMilestones = project.milestones.filter(m => m.completed).length;
          const progress = Math.round((completedMilestones / project.milestones.length) * 100);

          return (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="bg-white rounded-xl border border-gray-100 p-5 hover:shadow-xl hover:border-gray-200 transition-all duration-300 cursor-pointer group"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-[#1F3C88] bg-blue-50 px-2 py-0.5 rounded-full">{project.id}</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${statusColors[project.status]}`}>{project.status}</span>
                </div>
                <ChevronRight size={16} className="text-gray-300 group-hover:text-gray-500 transition-colors" />
              </div>

              <h4 className="text-sm font-bold text-gray-800 mt-3 group-hover:text-[#1F3C88] transition-colors">{project.title}</h4>
              <span className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full mt-2 inline-block">{project.buh}</span>

              {/* People */}
              <div className="flex items-center gap-4 mt-3">
                <div className="flex items-center gap-2">
                  <img src={project.studentImg} alt="" className="w-6 h-6 rounded-full object-cover" />
                  <div>
                    <p className="text-[10px] text-gray-400">Student</p>
                    <p className="text-xs font-medium text-gray-700">{project.student}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <img src={project.mentorImg} alt="" className="w-6 h-6 rounded-full object-cover" />
                  <div>
                    <p className="text-[10px] text-gray-400">Mentor</p>
                    <p className="text-xs font-medium text-gray-700">{project.mentor}</p>
                  </div>
                </div>
              </div>

              {/* Compliance */}
              <div className="flex items-center gap-3 mt-3">
                <div className={`flex items-center gap-1 text-[10px] font-medium ${project.ndaSigned ? 'text-green-600' : 'text-red-500'}`}>
                  {project.ndaSigned ? <CheckCircle2 size={10} /> : <AlertTriangle size={10} />}
                  NDA
                </div>
                <div className={`flex items-center gap-1 text-[10px] font-medium ${project.ipDeclared ? 'text-green-600' : 'text-red-500'}`}>
                  {project.ipDeclared ? <CheckCircle2 size={10} /> : <AlertTriangle size={10} />}
                  IP Declaration
                </div>
                {project.score && (
                  <div className="flex items-center gap-1 text-[10px] font-bold text-[#FF9933]">
                    <Star size={10} className="fill-[#FF9933]" />
                    {project.score}/100
                  </div>
                )}
              </div>

              {/* Milestone Progress */}
              <div className="mt-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] text-gray-400">Milestones</span>
                  <span className="text-[10px] font-bold text-gray-600">{completedMilestones}/{project.milestones.length}</span>
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${progress === 100 ? 'bg-green-500' : 'bg-[#1F3C88]'}`} style={{ width: `${progress}%` }} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedProject(null)}>
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="p-6 space-y-5">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-bold text-[#1F3C88] bg-blue-50 px-2 py-0.5 rounded-full">{selectedProject.id}</span>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${statusColors[selectedProject.status]}`}>{selectedProject.status}</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#0B1A3B]">{selectedProject.title}</h3>
                </div>
                <button onClick={() => setSelectedProject(null)} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X size={16} className="text-gray-400" />
                </button>
              </div>

              {/* Milestones */}
              <div>
                <h4 className="text-sm font-bold text-[#0B1A3B] mb-3">Milestone Tracker</h4>
                <div className="space-y-3">
                  {selectedProject.milestones.map((m, i) => (
                    <div key={i} className="flex items-center gap-3">
                      {m.completed ? (
                        <CheckCircle2 size={18} className="text-green-500 flex-shrink-0" />
                      ) : (
                        <Circle size={18} className="text-gray-300 flex-shrink-0" />
                      )}
                      <span className={`text-sm ${m.completed ? 'text-gray-800 font-medium' : 'text-gray-400'}`}>{m.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Compliance */}
              <div className="grid grid-cols-2 gap-3">
                <div className={`p-3 rounded-xl border ${selectedProject.ndaSigned ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                  <div className="flex items-center gap-2">
                    <Shield size={14} className={selectedProject.ndaSigned ? 'text-green-600' : 'text-red-500'} />
                    <span className={`text-xs font-bold ${selectedProject.ndaSigned ? 'text-green-700' : 'text-red-600'}`}>
                      NDA {selectedProject.ndaSigned ? 'Signed' : 'Pending'}
                    </span>
                  </div>
                </div>
                <div className={`p-3 rounded-xl border ${selectedProject.ipDeclared ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                  <div className="flex items-center gap-2">
                    <FileText size={14} className={selectedProject.ipDeclared ? 'text-green-600' : 'text-red-500'} />
                    <span className={`text-xs font-bold ${selectedProject.ipDeclared ? 'text-green-700' : 'text-red-600'}`}>
                      IP {selectedProject.ipDeclared ? 'Declared' : 'Pending'}
                    </span>
                  </div>
                </div>
              </div>

              {selectedProject.score && (
                <div className="bg-gradient-to-r from-[#1F3C88] to-[#2D5AC7] rounded-xl p-4 text-center">
                  <p className="text-sm text-blue-200">Final Score</p>
                  <p className="text-4xl font-bold text-white mt-1">{selectedProject.score}<span className="text-lg text-blue-200">/100</span></p>
                  <p className="text-xs text-blue-200 mt-1">
                    {selectedProject.score >= 90 ? 'Outstanding' : selectedProject.score >= 80 ? 'Excellent' : 'Good'}
                  </p>
                </div>
              )}

              <div className="flex gap-3">
                <button className="flex-1 py-2.5 bg-[#1F3C88] text-white rounded-xl text-sm font-medium hover:bg-[#162d6b] transition-colors flex items-center justify-center gap-2">
                  <Eye size={14} />
                  View Portfolio
                </button>
                <button className="flex-1 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
                  <Upload size={14} />
                  Upload Files
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* New Proposal Modal */}
      {showNewProposal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowNewProposal(false)}>
          <div className="bg-white rounded-2xl max-w-lg w-full" onClick={e => e.stopPropagation()}>
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-[#0B1A3B]">Submit Capstone Proposal</h3>
                <button onClick={() => setShowNewProposal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X size={16} className="text-gray-400" />
                </button>
              </div>

              {proposalSubmitted ? (
                <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
                  <CheckCircle2 size={40} className="text-green-500 mx-auto mb-3" />
                  <p className="text-sm font-bold text-green-800">Proposal Submitted Successfully!</p>
                  <p className="text-xs text-green-600 mt-1">Your mentor will review and respond within 48 hours.</p>
                </div>
              ) : (
                <>
                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1 block">Project Title</label>
                    <input
                      type="text"
                      value={proposalTitle}
                      onChange={(e) => setProposalTitle(e.target.value)}
                      placeholder="e.g., AI-Driven Virtual Set Extension Pipeline"
                      className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#1F3C88]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1 block">Project Description</label>
                    <textarea
                      value={proposalDesc}
                      onChange={(e) => setProposalDesc(e.target.value)}
                      rows={4}
                      placeholder="Describe your project objectives, methodology, and expected outcomes..."
                      className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#1F3C88] resize-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1 block">BUH Category</label>
                    <select className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#1F3C88]">
                      <option>AVGC</option>
                      <option>XR</option>
                      <option>Media</option>
                      <option>Tech</option>
                    </select>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl">
                    <Shield size={16} className="text-[#1F3C88]" />
                    <p className="text-xs text-blue-700">NDA and IP declaration forms will be sent after proposal approval.</p>
                  </div>
                  <button
                    onClick={handleSubmitProposal}
                    disabled={!proposalTitle || !proposalDesc}
                    className="w-full py-3 bg-[#FF9933] text-white rounded-xl font-medium text-sm hover:bg-[#e88a2a] transition-colors disabled:opacity-50"
                  >
                    Submit Proposal
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CapstoneTracker;
