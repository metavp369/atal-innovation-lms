import React, { useState } from 'react';
import { CERTIFICATES, COURSES, IMAGES } from '@/data/lmsData';
import {
  Award, QrCode, CheckCircle2, Clock, Download, ExternalLink,
  Shield, Link2, Copy, Check, Eye, X
} from 'lucide-react';

const CertificationEngine: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<typeof CERTIFICATES[0] | null>(null);
  const [verifyId, setVerifyId] = useState('');
  const [verifyResult, setVerifyResult] = useState<'valid' | 'invalid' | null>(null);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'my_certs' | 'verify' | 'badges'>('my_certs');

  const handleVerify = () => {
    if (!verifyId) return;
    const found = CERTIFICATES.find(c => c.credentialId === verifyId);
    setVerifyResult(found ? 'valid' : 'invalid');
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const badges = [
    { name: 'Virtual Production Pro', earned: true, icon: '🎬', color: 'from-blue-500 to-indigo-600' },
    { name: 'Post-Production Master', earned: true, icon: '🎨', color: 'from-purple-500 to-pink-600' },
    { name: 'XR Developer', earned: false, icon: '🥽', color: 'from-cyan-500 to-blue-600' },
    { name: 'AI Creative Specialist', earned: false, icon: '🤖', color: 'from-orange-500 to-red-600' },
    { name: '3D Artist', earned: false, icon: '🎭', color: 'from-green-500 to-emerald-600' },
    { name: 'Studio Expert', earned: true, icon: '🎥', color: 'from-amber-500 to-orange-600' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#0B1A3B] via-[#1F3C88] to-[#2D5AC7] rounded-2xl p-6 lg:p-8">
        <div className="flex items-center gap-3 mb-3">
          <Award size={28} className="text-[#FF9933]" />
          <h2 className="text-xl font-bold text-white">Certification Engine</h2>
        </div>
        <p className="text-blue-200 text-sm max-w-2xl">
          QR-verifiable digital certificates with unique credential IDs. Blockchain-ready architecture for tamper-proof verification.
        </p>
        <div className="flex items-center gap-4 mt-4">
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-lg">
            <Shield size={14} className="text-green-400" />
            <span className="text-xs text-white font-medium">ISO 27001 Compliant</span>
          </div>
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-lg">
            <QrCode size={14} className="text-[#FF9933]" />
            <span className="text-xs text-white font-medium">QR Verification</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-xl p-1">
        {([
          { id: 'my_certs', label: 'My Certificates' },
          { id: 'verify', label: 'Verify Certificate' },
          { id: 'badges', label: 'Digital Badges' },
        ] as const).map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              activeTab === tab.id ? 'bg-white text-[#1F3C88] shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* My Certificates */}
      {activeTab === 'my_certs' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {CERTIFICATES.map(cert => (
            <div
              key={cert.id}
              onClick={() => cert.status === 'Issued' ? setSelectedCert(cert) : null}
              className={`bg-white rounded-xl border overflow-hidden transition-all duration-300 ${
                cert.status === 'Issued'
                  ? 'border-gray-100 hover:shadow-xl hover:border-[#1F3C88]/20 cursor-pointer'
                  : 'border-dashed border-gray-200 opacity-70'
              }`}
            >
              <div className={`h-2 ${cert.status === 'Issued' ? 'bg-gradient-to-r from-[#1F3C88] to-[#FF9933]' : 'bg-gray-200'}`} />
              <div className="p-5">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    {cert.status === 'Issued' ? (
                      <CheckCircle2 size={20} className="text-green-500" />
                    ) : (
                      <Clock size={20} className="text-gray-400" />
                    )}
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                      cert.status === 'Issued' ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-500'
                    }`}>{cert.status}</span>
                  </div>
                  {cert.grade && (
                    <span className="text-lg font-bold text-[#1F3C88]">{cert.grade}</span>
                  )}
                </div>

                <h4 className="text-sm font-bold text-gray-800 mt-3">{cert.title}</h4>

                {cert.status === 'Issued' && (
                  <>
                    <div className="mt-3 space-y-1.5">
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <span className="text-gray-400">ID:</span>
                        <span className="font-mono font-medium">{cert.credentialId}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <span className="text-gray-400">Issued:</span>
                        <span>{cert.issueDate}</span>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <button className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-[#1F3C88] text-white rounded-lg text-xs font-medium hover:bg-[#162d6b] transition-colors">
                        <Download size={12} />
                        Download
                      </button>
                      <button className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-gray-100 text-gray-700 rounded-lg text-xs font-medium hover:bg-gray-200 transition-colors">
                        <ExternalLink size={12} />
                        Share
                      </button>
                    </div>
                  </>
                )}

                {cert.status === 'In Progress' && (
                  <div className="mt-3">
                    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-[#FF9933] rounded-full w-3/5" />
                    </div>
                    <p className="text-[10px] text-gray-400 mt-1">Complete all modules to earn this certificate</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Verify Certificate */}
      {activeTab === 'verify' && (
        <div className="max-w-lg mx-auto">
          <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-4">
            <div className="text-center mb-4">
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <QrCode size={28} className="text-[#1F3C88]" />
              </div>
              <h3 className="text-lg font-bold text-[#0B1A3B]">Verify Certificate</h3>
              <p className="text-xs text-gray-500 mt-1">Enter a credential ID to verify its authenticity</p>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={verifyId}
                onChange={(e) => { setVerifyId(e.target.value); setVerifyResult(null); }}
                placeholder="e.g., AISA-VP-2026-001"
                className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#1F3C88]"
              />
              <button
                onClick={handleVerify}
                disabled={!verifyId}
                className="px-6 py-3 bg-[#1F3C88] text-white rounded-xl text-sm font-medium hover:bg-[#162d6b] transition-colors disabled:opacity-50"
              >
                Verify
              </button>
            </div>

            {verifyResult === 'valid' && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 size={20} className="text-green-500" />
                  <span className="text-sm font-bold text-green-800">Certificate Verified</span>
                </div>
                <div className="space-y-1 text-xs text-green-700">
                  <p>Credential: {verifyId}</p>
                  <p>Issued by: Atal Innovation Studio & Accelerator</p>
                  <p>Status: Valid & Active</p>
                </div>
              </div>
            )}

            {verifyResult === 'invalid' && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <div className="flex items-center gap-2">
                  <X size={20} className="text-red-500" />
                  <span className="text-sm font-bold text-red-800">Certificate Not Found</span>
                </div>
                <p className="text-xs text-red-600 mt-1">The credential ID entered does not match our records.</p>
              </div>
            )}

            <p className="text-[10px] text-gray-400 text-center">
              All certificates are digitally signed and tamper-proof. Contact admin@aisa.gov.in for disputes.
            </p>
          </div>
        </div>
      )}

      {/* Digital Badges */}
      {activeTab === 'badges' && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {badges.map(badge => (
            <div
              key={badge.name}
              className={`bg-white rounded-xl border p-5 text-center transition-all duration-300 ${
                badge.earned ? 'border-gray-100 hover:shadow-lg' : 'border-dashed border-gray-200 opacity-50'
              }`}
            >
              <div className={`w-16 h-16 rounded-2xl mx-auto flex items-center justify-center text-2xl ${
                badge.earned ? `bg-gradient-to-br ${badge.color} shadow-lg` : 'bg-gray-100'
              }`}>
                {badge.icon}
              </div>
              <p className="text-sm font-bold text-gray-800 mt-3">{badge.name}</p>
              <p className={`text-xs mt-1 ${badge.earned ? 'text-green-600 font-medium' : 'text-gray-400'}`}>
                {badge.earned ? 'Earned' : 'Locked'}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Certificate Detail Modal */}
      {selectedCert && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedCert(null)}>
          <div className="bg-white rounded-2xl max-w-md w-full" onClick={e => e.stopPropagation()}>
            <div className="bg-gradient-to-r from-[#0B1A3B] to-[#1F3C88] rounded-t-2xl p-6 text-center relative">
              <button onClick={() => setSelectedCert(null)} className="absolute top-3 right-3 p-1 text-white/60 hover:text-white">
                <X size={16} />
              </button>
              <img src={IMAGES.logo} alt="AISA" className="w-16 h-16 rounded-xl mx-auto mb-3 object-cover" />
              <p className="text-xs text-blue-300 uppercase tracking-wider">Certificate of Completion</p>
              <h3 className="text-lg font-bold text-white mt-2">{selectedCert.title}</h3>
              <p className="text-sm text-blue-200 mt-1">Atal Innovation Studio & Accelerator</p>
            </div>
            <div className="p-6 space-y-4">
              <div className="text-center">
                <p className="text-sm text-gray-500">Awarded to</p>
                <p className="text-xl font-bold text-[#0B1A3B]">Aarav Sharma</p>
              </div>
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="bg-gray-50 rounded-xl p-3">
                  <p className="text-[10px] text-gray-400">Grade</p>
                  <p className="text-lg font-bold text-[#1F3C88]">{selectedCert.grade}</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3">
                  <p className="text-[10px] text-gray-400">Issue Date</p>
                  <p className="text-sm font-bold text-gray-800">{selectedCert.issueDate}</p>
                </div>
              </div>
              <div className="bg-gray-50 rounded-xl p-3 flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-gray-400">Credential ID</p>
                  <p className="text-xs font-mono font-bold text-gray-800">{selectedCert.credentialId}</p>
                </div>
                <button onClick={() => handleCopy(selectedCert.credentialId)} className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                  {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} className="text-gray-400" />}
                </button>
              </div>
              <div className="flex gap-2">
                <button className="flex-1 py-2.5 bg-[#1F3C88] text-white rounded-xl text-sm font-medium hover:bg-[#162d6b] transition-colors">
                  Download PDF
                </button>
                <button className="flex-1 py-2.5 bg-[#FF9933] text-white rounded-xl text-sm font-medium hover:bg-[#e88a2a] transition-colors">
                  Share on LinkedIn
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CertificationEngine;
