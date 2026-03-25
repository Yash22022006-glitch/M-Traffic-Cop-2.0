
import React, { useState, useEffect, useMemo } from 'react';
import { OfficerDuty, DutyStatus } from '../types';
import { fetchOfficerDuties } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const PoliceOfficersPage: React.FC = () => {
  const [officers, setOfficers] = useState<OfficerDuty[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<DutyStatus>(DutyStatus.ON_DUTY);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    let isMounted = true;
    const loadOfficers = async () => {
      setLoading(true);
      try {
        const data = await fetchOfficerDuties();
        if (isMounted) {
          // Set state strictly once to prevent accidental duplication
          setOfficers(data);
        }
      } catch (err) {
        console.error("Failed to load officers:", err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    loadOfficers();
    return () => { isMounted = false; };
  }, []);

  const filteredOfficers = useMemo(() => {
    return officers.filter(o => {
      const matchesTab = o.status === activeTab;
      const term = searchTerm.toLowerCase();
      const matchesSearch = o.name.toLowerCase().includes(term) || 
                           o.badgeId.toLowerCase().includes(term) ||
                           o.assignedUnit.toLowerCase().includes(term);
      return matchesTab && matchesSearch;
    });
  }, [officers, activeTab, searchTerm]);

  const stats = useMemo(() => {
    return {
      onDuty: officers.filter(o => o.status === DutyStatus.ON_DUTY).length,
      nextDuty: officers.filter(o => o.status === DutyStatus.NEXT_DUTY).length,
      pastDuty: officers.filter(o => o.status === DutyStatus.PAST_DUTY).length,
    };
  }, [officers]);

  return (
    <div className="flex-1 p-6 bg-gray-900 text-white min-h-full overflow-y-auto hide-scrollbar">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">Traffic Police Force</h2>

        {/* Stats Header */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-gray-800 p-4 rounded-xl border border-green-500/20 shadow-lg">
            <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">On Duty</p>
            <p className="text-2xl font-black text-green-400">{stats.onDuty}</p>
          </div>
          <div className="bg-gray-800 p-4 rounded-xl border border-indigo-500/20 shadow-lg">
            <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">Scheduled</p>
            <p className="text-2xl font-black text-indigo-400">{stats.nextDuty}</p>
          </div>
          <div className="bg-gray-800 p-4 rounded-xl border border-gray-700 shadow-lg">
            <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">Completed</p>
            <p className="text-2xl font-black text-gray-500">{stats.pastDuty}</p>
          </div>
        </div>

        {/* Tabs & Search */}
        <div className="bg-gray-800 rounded-2xl p-2 mb-6 flex flex-col sm:flex-row items-center justify-between border border-gray-700/50">
          <div className="flex space-x-1 p-1 w-full sm:w-auto">
            <button
              onClick={() => setActiveTab(DutyStatus.ON_DUTY)}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === DutyStatus.ON_DUTY ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
            >
              ON DUTY
            </button>
            <button
              onClick={() => setActiveTab(DutyStatus.NEXT_DUTY)}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === DutyStatus.NEXT_DUTY ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
            >
              NEXT DUTY
            </button>
            <button
              onClick={() => setActiveTab(DutyStatus.PAST_DUTY)}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === DutyStatus.PAST_DUTY ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
            >
              PAST DUTY
            </button>
          </div>
          <div className="w-full sm:w-64 px-1 mt-2 sm:mt-0">
            <input
              type="text"
              placeholder="Filter by name/badge/unit..."
              className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Officers List */}
        {loading ? (
          <LoadingSpinner />
        ) : filteredOfficers.length === 0 ? (
          <div className="text-center py-20 text-gray-500 italic">No records found for this category.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredOfficers.map(officer => (
              <div key={officer.id} className="bg-gray-800 border border-gray-700/50 p-5 rounded-2xl flex items-center space-x-4 hover:border-indigo-500/30 transition-all group">
                <div className="relative">
                   <div className="w-14 h-14 bg-indigo-900/30 rounded-full flex items-center justify-center border border-indigo-500/20">
                      <svg className="w-8 h-8 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                   </div>
                   {officer.status === DutyStatus.ON_DUTY && (
                     <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-gray-800 rounded-full"></div>
                   )}
                </div>
                <div className="flex-1 overflow-hidden">
                   <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">{officer.name}</h3>
                   <div className="flex items-center space-x-2 text-xs text-gray-400 mt-1 font-mono uppercase tracking-widest">
                      <span className="text-indigo-400/80">{officer.badgeId}</span>
                      <span>•</span>
                      <span className="truncate">{officer.assignedUnit}</span>
                   </div>
                   <div className="mt-3 flex items-center space-x-4">
                      <div>
                        <p className="text-[10px] text-gray-500 font-bold uppercase mb-0.5">Shift Window</p>
                        <p className="text-xs font-semibold text-gray-200">{officer.shift}</p>
                      </div>
                      {officer.location && (
                        <div>
                          <p className="text-[10px] text-gray-500 font-bold uppercase mb-0.5">Activity Area</p>
                          <p className="text-xs font-semibold text-indigo-400">{officer.location}</p>
                        </div>
                      )}
                   </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PoliceOfficersPage;
