import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Database, Activity, RefreshCw, CheckCircle, FileText, Calendar } from 'lucide-react';

export default function Dashboard() {
  const [submissions, setSubmissions] = useState([]);
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchTelemetryAndData = async () => {
    setRefreshing(true);
    try {
      // 1. Fetch system & DB status
      const statusRes = await fetch('/api/status');
      if (statusRes.ok) {
        const statusData = await statusRes.json();
        setStatus(statusData);
      }

      // 2. Fetch list of entries
      const subRes = await fetch('/api/submissions');
      if (subRes.ok) {
        const subData = await subRes.json();
        setSubmissions(subData.data || []);
      }
    } catch (err) {
      console.error('Error fetching dashboard telemetry:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchTelemetryAndData();
  }, []);

  return (
    <section className="py-24 bg-white border-t border-gray-200/60 relative min-h-screen">
      <div className="absolute top-10 left-10 w-[400px] h-[400px] bg-blue-500/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 text-left">
        
        {/* Dashboard Title row */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mb-16">
          <div className="flex flex-col">
            <span className="font-mono text-xs text-[#ff6200] font-bold uppercase tracking-widest mb-3">
              MERN Admin Portal
            </span>
            <h2 className="font-sans text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900">
              Submissions Hub
            </h2>
            <p className="font-sans text-sm text-gray-650 mt-2 font-medium">
              Review live client briefs, automate appointments, and monitor Atlas/MongoDB database synchronization.
            </p>
          </div>

          <button
            onClick={fetchTelemetryAndData}
            disabled={refreshing}
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-gray-50 border border-gray-250 text-gray-800 font-sans text-sm font-bold shadow-sm active:scale-95 transition-all w-fit cursor-pointer self-start sm:self-center"
          >
            <RefreshCw className={`w-4 h-4 text-[#ff6200] ${refreshing ? 'animate-spin' : ''}`} />
            <span>{refreshing ? 'Syncing...' : 'Sync Telemetry'}</span>
          </button>
        </div>

        {/* Telemetry Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          
          {/* Card 1: MongoDB status */}
          <div className="p-6 rounded-2xl bg-gray-50 border border-gray-205 flex items-center gap-4 relative overflow-hidden shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-[#10b981]/15 text-[#10b981] flex items-center justify-center">
              <Database className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-sans text-xs text-gray-500 font-bold uppercase tracking-wider">Database Engine</span>
              <span className="font-sans text-sm text-gray-900 font-bold mt-0.5">
                {status?.database?.type || 'Searching...'}
              </span>
            </div>
            <span className={`absolute top-4 right-4 w-2.5 h-2.5 rounded-full ${status?.database?.connected ? 'bg-[#10b981]' : 'bg-amber-500'} animate-pulse`} />
          </div>

          {/* Card 2: Server State */}
          <div className="p-6 rounded-2xl bg-gray-50 border border-gray-205 flex items-center gap-4 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-[#3b82f6]/15 text-[#3b82f6] flex items-center justify-center">
              <Activity className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-sans text-xs text-gray-500 font-bold uppercase tracking-wider">Server Status</span>
              <span className="font-sans text-sm text-gray-900 font-bold mt-0.5">
                {status?.timestamp ? 'Express 4.21 Active (ok)' : 'Offline'}
              </span>
            </div>
          </div>

          {/* Card 3: Total Submissions */}
          <div className="p-6 rounded-2xl bg-gray-50 border border-gray-205 flex items-center gap-4 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-[#ff6200]/15 text-[#ff6200] flex items-center justify-center">
              <CheckCircle className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-sans text-xs text-gray-500 font-bold uppercase tracking-wider">Total Briefs Captured</span>
              <span className="font-sans text-sm text-gray-900 font-bold mt-0.5">
                {loading ? '...' : `${submissions.length} Submissions`}
              </span>
            </div>
          </div>

        </div>

        {/* Database records view */}
        <div className="rounded-3xl bg-gray-50 border border-gray-200 overflow-hidden shadow-md">
          
          <div className="p-6 md:p-8 border-b border-gray-200 bg-gray-100/50 flex justify-between items-center flex-wrap gap-4">
            <span className="font-sans text-base font-bold text-gray-900">Live Project Briefs &amp; Calendar Requests</span>
            <span className="font-mono text-[9px] text-[#ff6200] border border-[#ff6200]/30 rounded-md px-2.5 py-1 uppercase bg-white font-bold">
              Atlas Synced Database
            </span>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 text-gray-500 font-sans gap-3">
              <RefreshCw className="w-8 h-8 text-[#ff6200] animate-spin" />
              <span>Fetching secure data records...</span>
            </div>
          ) : submissions.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-gray-500 font-sans text-center px-6">
              <Database className="w-12 h-12 text-gray-400 mb-4" />
              <p className="text-base font-bold text-gray-900 mb-1">No database submissions found</p>
              <p className="text-xs max-w-sm text-gray-600 font-medium leading-relaxed">
                Submit the project contact form or book a calendar slot. Your entry will immediately populate this live MongoDB collection tracker.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200/80 max-h-[500px] overflow-y-auto bg-white">
              {submissions.map((sub, idx) => (
                <div key={sub.id || idx} className="p-6 md:p-8 hover:bg-gray-50/50 transition-all text-left">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div className="flex flex-col">
                      <span className="font-sans text-base font-bold text-gray-900 mb-0.5">{sub.name}</span>
                      <span className="font-sans text-xs text-gray-500 font-bold">{sub.email}</span>
                      {sub.company && (
                        <span className="font-mono text-[10px] text-[#ff6200] font-bold mt-1">@ {sub.company}</span>
                      )}
                    </div>
                    
                    <div className="flex flex-col items-end gap-1.5 text-right font-mono text-[10px]">
                      {sub.slot && (
                        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#ff6200]/10 border border-[#ff6200]/30 text-gray-900 font-sans text-xs font-bold shadow-sm">
                          <Calendar className="w-3.5 h-3.5 text-[#ff6200]" />
                          <span>{sub.slot}</span>
                        </div>
                      )}
                      <span className="text-gray-500 font-medium">
                        {new Date(sub.createdAt).toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {sub.description && (
                    <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 mt-3 flex gap-3 items-start shadow-inner">
                      <FileText className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                      <p className="font-sans text-xs md:text-sm text-gray-700 leading-relaxed font-semibold">
                        {sub.description}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
