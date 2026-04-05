import React, { useState, useMemo } from 'react';
import { PLACEMENT_LISTINGS } from '@/data/lmsData';
import {
  Briefcase, MapPin, Clock, Users, Search, Filter,
  ChevronRight, Building2, IndianRupee, Send, CheckCircle2,
  X, BookmarkPlus, Bookmark, ExternalLink
} from 'lucide-react';

const PlacementModule: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [savedJobs, setSavedJobs] = useState<string[]>([]);
  const [appliedJobs, setAppliedJobs] = useState<string[]>([]);
  const [selectedJob, setSelectedJob] = useState<typeof PLACEMENT_LISTINGS[0] | null>(null);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [applicationSubmitted, setApplicationSubmitted] = useState(false);

  const filteredListings = useMemo(() => {
    return PLACEMENT_LISTINGS.filter(l => {
      const matchSearch = l.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        l.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
        l.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchType = filterType === 'All' || l.type === filterType;
      return matchSearch && matchType;
    });
  }, [searchQuery, filterType]);

  const toggleSave = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSavedJobs(prev => prev.includes(id) ? prev.filter(j => j !== id) : [...prev, id]);
  };

  const handleApply = () => {
    if (!selectedJob) return;
    setApplicationSubmitted(true);
    setAppliedJobs(prev => [...prev, selectedJob.id]);
    setTimeout(() => {
      setApplicationSubmitted(false);
      setShowApplyModal(false);
      setCoverLetter('');
    }, 3000);
  };

  const placementStats = [
    { label: 'Active Listings', value: PLACEMENT_LISTINGS.length, color: 'bg-blue-50 text-blue-600' },
    { label: 'Applications Sent', value: appliedJobs.length, color: 'bg-green-50 text-green-600' },
    { label: 'Saved Opportunities', value: savedJobs.length, color: 'bg-orange-50 text-orange-600' },
    { label: 'Avg. Package', value: '14.2 LPA', color: 'bg-purple-50 text-purple-600' },
  ];

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {placementStats.map(stat => (
          <div key={stat.label} className="bg-white rounded-xl border border-gray-100 p-4">
            <p className="text-2xl font-bold text-[#0B1A3B]">{stat.value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Search & Filters */}
      <div className="bg-white rounded-xl border border-gray-100 p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-2.5 border border-gray-200">
            <Search size={16} className="text-gray-400" />
            <input
              type="text"
              placeholder="Search companies, roles, skills..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none w-full"
            />
          </div>
          <div className="flex gap-2">
            {['All', 'Full-time', 'Internship', 'Contract'].map(type => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                  filterType === type ? 'bg-[#1F3C88] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Job Listings */}
      <div className="space-y-3">
        {filteredListings.map(listing => {
          const isSaved = savedJobs.includes(listing.id);
          const isApplied = appliedJobs.includes(listing.id);

          return (
            <div
              key={listing.id}
              onClick={() => setSelectedJob(listing)}
              className="bg-white rounded-xl border border-gray-100 p-5 hover:shadow-lg hover:border-gray-200 transition-all duration-300 cursor-pointer group"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#1F3C88] to-[#2D5AC7] rounded-xl flex items-center justify-center flex-shrink-0">
                    <Building2 size={20} className="text-white" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-gray-800 group-hover:text-[#1F3C88] transition-colors">{listing.role}</h4>
                      {isApplied && (
                        <span className="text-[10px] font-bold bg-green-50 text-green-700 px-2 py-0.5 rounded-full">Applied</span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">{listing.company}</p>
                    <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-gray-500">
                      <span className="flex items-center gap-1"><MapPin size={12} />{listing.location}</span>
                      <span className="flex items-center gap-1"><IndianRupee size={12} />{listing.salary}</span>
                      <span className="flex items-center gap-1"><Clock size={12} />Due: {listing.deadline}</span>
                      <span className="flex items-center gap-1"><Users size={12} />{listing.applicants} applicants</span>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {listing.skills.map(s => (
                        <span key={s} className="text-[10px] bg-blue-50 text-[#1F3C88] px-2 py-0.5 rounded-full font-medium">{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                    listing.type === 'Full-time' ? 'bg-green-50 text-green-700' :
                    listing.type === 'Internship' ? 'bg-blue-50 text-blue-700' :
                    'bg-orange-50 text-orange-700'
                  }`}>{listing.type}</span>
                  <button
                    onClick={(e) => toggleSave(listing.id, e)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    {isSaved ? (
                      <Bookmark size={16} className="text-[#FF9933] fill-[#FF9933]" />
                    ) : (
                      <BookmarkPlus size={16} className="text-gray-400" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredListings.length === 0 && (
        <div className="text-center py-16">
          <Briefcase size={48} className="text-gray-300 mx-auto mb-4" />
          <p className="text-lg font-bold text-gray-400">No listings found</p>
          <p className="text-sm text-gray-400 mt-1">Try adjusting your search or filters</p>
        </div>
      )}

      {/* Job Detail Modal */}
      {selectedJob && !showApplyModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedJob(null)}>
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="p-6 space-y-5">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className="w-14 h-14 bg-gradient-to-br from-[#1F3C88] to-[#2D5AC7] rounded-xl flex items-center justify-center flex-shrink-0">
                    <Building2 size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#0B1A3B]">{selectedJob.role}</h3>
                    <p className="text-sm text-gray-500">{selectedJob.company}</p>
                  </div>
                </div>
                <button onClick={() => setSelectedJob(null)} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X size={16} className="text-gray-400" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gray-50 rounded-xl p-3">
                  <p className="text-[10px] text-gray-400">Location</p>
                  <p className="text-sm font-bold text-gray-800">{selectedJob.location}</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3">
                  <p className="text-[10px] text-gray-400">Compensation</p>
                  <p className="text-sm font-bold text-gray-800">{selectedJob.salary}</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3">
                  <p className="text-[10px] text-gray-400">Type</p>
                  <p className="text-sm font-bold text-gray-800">{selectedJob.type}</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3">
                  <p className="text-[10px] text-gray-400">Deadline</p>
                  <p className="text-sm font-bold text-gray-800">{selectedJob.deadline}</p>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-bold text-[#0B1A3B] mb-2">Required Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedJob.skills.map(s => (
                    <span key={s} className="text-sm bg-blue-50 text-[#1F3C88] px-3 py-1.5 rounded-lg font-medium">{s}</span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-bold text-[#0B1A3B] mb-2">About the Role</h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Join {selectedJob.company}'s team as a {selectedJob.role}. This {selectedJob.type.toLowerCase()} position 
                  is based in {selectedJob.location} and offers competitive compensation. You'll work with cutting-edge 
                  creative technology and collaborate with industry leaders.
                </p>
              </div>

              {appliedJobs.includes(selectedJob.id) ? (
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3">
                  <CheckCircle2 size={20} className="text-green-500" />
                  <div>
                    <p className="text-sm font-bold text-green-800">Application Submitted</p>
                    <p className="text-xs text-green-600">You've already applied for this position</p>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setShowApplyModal(true)}
                  className="w-full py-3 bg-[#FF9933] text-white rounded-xl font-medium text-sm hover:bg-[#e88a2a] transition-colors flex items-center justify-center gap-2"
                >
                  <Send size={16} />
                  Apply Now
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Apply Modal */}
      {showApplyModal && selectedJob && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowApplyModal(false)}>
          <div className="bg-white rounded-2xl max-w-lg w-full" onClick={e => e.stopPropagation()}>
            <div className="p-6 space-y-4">
              {applicationSubmitted ? (
                <div className="text-center py-6">
                  <CheckCircle2 size={48} className="text-green-500 mx-auto mb-3" />
                  <h3 className="text-lg font-bold text-green-800">Application Submitted!</h3>
                  <p className="text-sm text-green-600 mt-1">Your portfolio and resume have been shared with {selectedJob.company}.</p>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-[#0B1A3B]">Apply to {selectedJob.company}</h3>
                    <button onClick={() => setShowApplyModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                      <X size={16} className="text-gray-400" />
                    </button>
                  </div>
                  <p className="text-sm text-gray-500">{selectedJob.role} · {selectedJob.location}</p>

                  <div className="bg-blue-50 rounded-xl p-3 flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-blue-600" />
                    <span className="text-xs text-blue-700">Your AISA portfolio and resume will be automatically attached</span>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1 block">Cover Letter (Optional)</label>
                    <textarea
                      value={coverLetter}
                      onChange={(e) => setCoverLetter(e.target.value)}
                      rows={4}
                      placeholder="Tell them why you're a great fit..."
                      className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#1F3C88] resize-none"
                    />
                  </div>

                  <button
                    onClick={handleApply}
                    className="w-full py-3 bg-[#FF9933] text-white rounded-xl font-medium text-sm hover:bg-[#e88a2a] transition-colors"
                  >
                    Submit Application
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

export default PlacementModule;
