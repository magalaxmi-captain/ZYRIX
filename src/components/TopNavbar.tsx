import React, { useState, useEffect } from 'react';
import { OfficerProfile } from '../types/screening';
import {
  Shield,
  Activity,
  Database,
  MapPin,
  User,
  Camera,
  Layers,
  Clock,
  ChevronDown,
  Globe,
  FileCheck2,
  Scan
} from 'lucide-react';

export type AppTab = 'verify' | 'camera' | 'database' | 'gateways';

interface TopNavbarProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  officer: OfficerProfile;
  checkpoints: string[];
  currentCheckpoint: string;
  onSelectCheckpoint: (cp: string) => void;
  dbCount: number;
}

export const TopNavbar: React.FC<TopNavbarProps> = ({
  activeTab,
  onSelectTab,
  officer,
  checkpoints,
  currentCheckpoint,
  onSelectCheckpoint,
  dbCount,
}) => {
  const [time, setTime] = useState<string>('');
  const [showCheckpointDropdown, setShowCheckpointDropdown] = useState<boolean>(false);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      );
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="h-16 border-b border-[#e2ddd3] bg-[#fbf9f5] px-5 flex items-center justify-between text-xs z-40 select-none shadow-xs">
      {/* 1. App Logo & Brand Identity */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-950 flex items-center justify-center shadow-md border border-slate-700">
            <Shield className="w-5 h-5 text-amber-300" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-black text-base tracking-tight text-stone-900 font-sans">
                ALTIUS
              </span>
              <span className="text-stone-300">|</span>
              <span className="text-stone-700 font-semibold text-xs hidden sm:inline">
                Indian Document & Certificate Screening
              </span>
            </div>
            <div className="text-[10px] text-stone-500 font-mono flex items-center gap-1.5">
              <span>DigiLocker & Central Verification Portal</span>
            </div>
          </div>
        </div>

        {/* 2. Primary Navigation Tabs */}
        <nav className="hidden md:flex items-center gap-1 bg-[#ede8de] p-1 rounded-xl border border-[#ded8cb]">
          <button
            onClick={() => onSelectTab('verify')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'verify'
                ? 'bg-white text-stone-900 shadow-sm border border-stone-200/80 font-bold'
                : 'text-stone-600 hover:text-stone-900 hover:bg-stone-200/50'
            }`}
          >
            <FileCheck2 className={`w-3.5 h-3.5 ${activeTab === 'verify' ? 'text-blue-700' : 'text-stone-500'}`} />
            <span>Verify Document</span>
          </button>

          <button
            onClick={() => onSelectTab('camera')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'camera'
                ? 'bg-white text-stone-900 shadow-sm border border-stone-200/80 font-bold'
                : 'text-stone-600 hover:text-stone-900 hover:bg-stone-200/50'
            }`}
          >
            <Scan className={`w-3.5 h-3.5 ${activeTab === 'camera' ? 'text-blue-700' : 'text-stone-500'}`} />
            <span>Live Camera Scanner</span>
          </button>

          <button
            onClick={() => onSelectTab('database')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'database'
                ? 'bg-white text-stone-900 shadow-sm border border-stone-200/80 font-bold'
                : 'text-stone-600 hover:text-stone-900 hover:bg-stone-200/50'
            }`}
          >
            <Database className={`w-3.5 h-3.5 ${activeTab === 'database' ? 'text-blue-700' : 'text-stone-500'}`} />
            <span>Records Database (DB)</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] font-mono bg-blue-100 text-blue-800 font-bold border border-blue-200">
              {dbCount}
            </span>
          </button>

          <button
            onClick={() => onSelectTab('gateways')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'gateways'
                ? 'bg-white text-stone-900 shadow-sm border border-stone-200/80 font-bold'
                : 'text-stone-600 hover:text-stone-900 hover:bg-stone-200/50'
            }`}
          >
            <Globe className={`w-3.5 h-3.5 ${activeTab === 'gateways' ? 'text-blue-700' : 'text-stone-500'}`} />
            <span>Gov Gateways</span>
          </button>
        </nav>
      </div>

      {/* 3. Live Indicators, Checkpoint, and Officer Profile */}
      <div className="flex items-center gap-3">
        {/* DigiLocker API & DB Active Indicators */}
        <div className="hidden lg:flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-300 text-emerald-800 font-mono text-[11px] font-medium shadow-xs">
            <Activity className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
            <span>DigiLocker: Connected</span>
          </div>

          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border border-[#ded8cb] text-stone-700 font-mono text-[11px] font-medium shadow-xs">
            <Database className="w-3.5 h-3.5 text-blue-600" />
            <span>DB: Active ({dbCount})</span>
          </div>
        </div>

        {/* Checkpoint Location Selector */}
        <div className="relative hidden xl:block">
          <button
            onClick={() => setShowCheckpointDropdown(!showCheckpointDropdown)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-[#ded8cb] hover:border-stone-400 text-stone-800 transition-colors text-xs shadow-xs"
          >
            <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span className="max-w-[150px] truncate font-medium">{currentCheckpoint}</span>
            <ChevronDown className="w-3 h-3 text-stone-400" />
          </button>

          {showCheckpointDropdown && (
            <div className="absolute right-0 top-full mt-1.5 w-72 bg-white border border-[#ded8cb] rounded-xl shadow-xl p-1.5 z-50 animate-in fade-in zoom-in-95 duration-100">
              <div className="px-2.5 py-1.5 text-[10px] uppercase font-mono text-stone-500 font-semibold border-b border-stone-200">
                Operating Inspection Checkpoints
              </div>
              <div className="space-y-0.5 mt-1">
                {checkpoints.map((cp, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      onSelectCheckpoint(cp);
                      setShowCheckpointDropdown(false);
                    }}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors flex items-center gap-2 ${
                      currentCheckpoint === cp
                        ? 'bg-blue-50 text-blue-900 font-semibold'
                        : 'text-stone-700 hover:bg-stone-100'
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                    <span className="truncate">{cp}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Officer Profile Badge */}
        <div className="flex items-center gap-2.5 pl-2 border-l border-[#ded8cb]">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-slate-800 to-blue-900 flex items-center justify-center font-bold text-white shadow text-xs">
            RV
          </div>
          <div className="hidden sm:block">
            <div className="font-bold text-stone-900 text-xs">{officer.name}</div>
            <div className="text-[10px] text-stone-500 font-mono">
              {officer.badgeId} · {time} IST
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
