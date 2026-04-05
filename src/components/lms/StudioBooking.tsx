import React, { useState } from 'react';
import { STUDIOS, Studio } from '@/data/lmsData';
import {
  Monitor, Clock, Users, MapPin, Wrench, CheckCircle2,
  AlertCircle, XCircle, Calendar, ChevronLeft, ChevronRight,
  QrCode, Wifi, Zap, HardDrive, X
} from 'lucide-react';

const StudioBooking: React.FC = () => {
  const [selectedStudio, setSelectedStudio] = useState<Studio | null>(null);
  const [bookingDate, setBookingDate] = useState('2026-02-14');
  const [bookingTime, setBookingTime] = useState('');
  const [bookingDuration, setBookingDuration] = useState('2');
  const [bookingPurpose, setBookingPurpose] = useState('');
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [filterStatus, setFilterStatus] = useState('All');

  const filteredStudios = filterStatus === 'All'
    ? STUDIOS
    : STUDIOS.filter(s => s.status === filterStatus);

  const statusConfig: Record<string, { color: string; bg: string; icon: React.FC<any> }> = {
    'Available': { color: 'text-green-700', bg: 'bg-green-50 border-green-200', icon: CheckCircle2 },
    'In Use': { color: 'text-blue-700', bg: 'bg-blue-50 border-blue-200', icon: Wifi },
    'Reserved': { color: 'text-orange-700', bg: 'bg-orange-50 border-orange-200', icon: Clock },
    'Maintenance': { color: 'text-red-700', bg: 'bg-red-50 border-red-200', icon: Wrench },
  };

  const timeSlots = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'];
  const bookedSlots = ['10:00', '11:00', '14:00'];

  const handleBooking = () => {
    if (!bookingTime || !bookingPurpose) return;
    setBookingConfirmed(true);
    setTimeout(() => {
      setBookingConfirmed(false);
      setShowBookingForm(false);
      setBookingTime('');
      setBookingPurpose('');
    }, 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-[#0B1A3B]">Studio & Lab Management</h2>
          <p className="text-xs text-gray-500 mt-1">Book studios, reserve equipment, track usage</p>
        </div>
        <div className="flex gap-2">
          {['All', 'Available', 'In Use', 'Reserved', 'Maintenance'].map(status => (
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
      </div>

      {/* Studio Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filteredStudios.map(studio => {
          const config = statusConfig[studio.status];
          const StatusIcon = config.icon;
          return (
            <div
              key={studio.id}
              className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer"
              onClick={() => { setSelectedStudio(studio); setShowBookingForm(false); }}
            >
              <div className="relative">
                <img src={studio.image} alt={studio.name} className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className={`absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-bold ${config.bg} ${config.color}`}>
                  <StatusIcon size={12} />
                  {studio.status}
                </div>
                <div className="absolute bottom-3 left-3">
                  <span className="text-[10px] font-bold bg-white/20 backdrop-blur-sm text-white px-2 py-1 rounded-md">{studio.buh}</span>
                </div>
              </div>
              <div className="p-4">
                <h4 className="text-sm font-bold text-gray-800">{studio.name}</h4>
                <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                  <span className="flex items-center gap-1"><Users size={12} />Cap: {studio.capacity}</span>
                  <span className="flex items-center gap-1"><Clock size={12} />Next: {studio.nextAvailable}</span>
                </div>
                {studio.currentUser && (
                  <p className="text-xs text-blue-600 mt-2 font-medium">Currently: {studio.currentUser}</p>
                )}
                {/* Utilization bar */}
                <div className="mt-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] text-gray-400">Utilization</span>
                    <span className="text-[10px] font-bold text-gray-600">{studio.utilizationRate}%</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        studio.utilizationRate > 85 ? 'bg-red-500' :
                        studio.utilizationRate > 70 ? 'bg-[#FF9933]' : 'bg-green-500'
                      }`}
                      style={{ width: `${studio.utilizationRate}%` }}
                    />
                  </div>
                </div>
                {/* Equipment tags */}
                <div className="flex flex-wrap gap-1 mt-3">
                  {studio.equipment.slice(0, 3).map(eq => (
                    <span key={eq} className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{eq}</span>
                  ))}
                  {studio.equipment.length > 3 && (
                    <span className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">+{studio.equipment.length - 3}</span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Studio Detail Modal */}
      {selectedStudio && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedStudio(null)}>
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="relative">
              <img src={selectedStudio.image} alt="" className="w-full h-48 object-cover rounded-t-2xl" />
              <button onClick={() => setSelectedStudio(null)} className="absolute top-3 right-3 p-2 bg-black/40 backdrop-blur-sm rounded-full text-white hover:bg-black/60">
                <X size={16} />
              </button>
              <div className="absolute bottom-3 left-4">
                <h3 className="text-xl font-bold text-white">{selectedStudio.name}</h3>
              </div>
            </div>

            <div className="p-6 space-y-5">
              {/* Status & Info */}
              <div className="flex flex-wrap gap-4">
                <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border ${statusConfig[selectedStudio.status].bg} ${statusConfig[selectedStudio.status].color}`}>
                  {React.createElement(statusConfig[selectedStudio.status].icon, { size: 14 })}
                  <span className="text-sm font-bold">{selectedStudio.status}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Users size={14} />Capacity: {selectedStudio.capacity}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Zap size={14} />Utilization: {selectedStudio.utilizationRate}%
                </div>
              </div>

              {/* Equipment */}
              <div>
                <h4 className="text-sm font-bold text-[#0B1A3B] mb-2">Equipment & Resources</h4>
                <div className="grid grid-cols-2 gap-2">
                  {selectedStudio.equipment.map(eq => (
                    <div key={eq} className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg">
                      <HardDrive size={12} className="text-gray-400" />
                      <span className="text-xs text-gray-700">{eq}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Booking Form */}
              {!showBookingForm ? (
                <button
                  onClick={() => setShowBookingForm(true)}
                  disabled={selectedStudio.status === 'Maintenance'}
                  className="w-full py-3 bg-[#1F3C88] text-white rounded-xl font-medium text-sm hover:bg-[#162d6b] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {selectedStudio.status === 'Maintenance' ? 'Under Maintenance' : 'Book This Studio'}
                </button>
              ) : bookingConfirmed ? (
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
                  <CheckCircle2 size={32} className="text-green-500 mx-auto mb-2" />
                  <p className="text-sm font-bold text-green-800">Booking Confirmed!</p>
                  <p className="text-xs text-green-600 mt-1">{selectedStudio.name} · {bookingDate} · {bookingTime} ({bookingDuration}h)</p>
                  <p className="text-[10px] text-green-500 mt-2">QR code will be sent to your registered email</p>
                </div>
              ) : (
                <div className="space-y-4 border-t border-gray-100 pt-4">
                  <h4 className="text-sm font-bold text-[#0B1A3B]">Book Studio</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs text-gray-500 mb-1 block">Date</label>
                      <input
                        type="date"
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#1F3C88]"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-500 mb-1 block">Duration (hours)</label>
                      <select
                        value={bookingDuration}
                        onChange={(e) => setBookingDuration(e.target.value)}
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#1F3C88]"
                      >
                        {[1,2,3,4,6,8].map(h => <option key={h} value={h}>{h} hour{h > 1 ? 's' : ''}</option>)}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-gray-500 mb-2 block">Select Time Slot</label>
                    <div className="grid grid-cols-5 gap-2">
                      {timeSlots.map(slot => {
                        const isBooked = bookedSlots.includes(slot);
                        return (
                          <button
                            key={slot}
                            onClick={() => !isBooked && setBookingTime(slot)}
                            disabled={isBooked}
                            className={`py-2 rounded-lg text-xs font-medium transition-colors ${
                              bookingTime === slot ? 'bg-[#1F3C88] text-white' :
                              isBooked ? 'bg-red-50 text-red-300 cursor-not-allowed line-through' :
                              'bg-gray-50 text-gray-700 hover:bg-gray-100'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">Purpose</label>
                    <input
                      type="text"
                      value={bookingPurpose}
                      onChange={(e) => setBookingPurpose(e.target.value)}
                      placeholder="e.g., VP-101 Lab Session, Capstone Project..."
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#1F3C88]"
                    />
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => setShowBookingForm(false)}
                      className="flex-1 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-200 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleBooking}
                      disabled={!bookingTime || !bookingPurpose}
                      className="flex-1 py-2.5 bg-[#FF9933] text-white rounded-xl text-sm font-medium hover:bg-[#e88a2a] transition-colors disabled:opacity-50"
                    >
                      Confirm Booking
                    </button>
                  </div>
                </div>
              )}

              {/* QR Access */}
              <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl">
                <QrCode size={20} className="text-[#1F3C88]" />
                <div>
                  <p className="text-xs font-bold text-[#1F3C88]">QR-Based Access Control</p>
                  <p className="text-[10px] text-blue-600">Scan your student QR code at the studio entrance for attendance logging</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudioBooking;
