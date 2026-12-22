import React, { useState } from 'react';
import { ScreeningCase, OfficerProfile, BoundingBox } from '../types/screening';
import { DocumentGraphic } from './DocumentGraphic';
import {
  CheckCircle,
  XCircle,
  AlertTriangle,
  ShieldCheck,
  ShieldAlert,
  Database,
  Download,
  Share2,
  FileText,
  UserCheck,
  Camera,
  Layers,
  Sparkles,
  ExternalLink,
  ChevronRight,
  ArrowRight,
  Printer
} from 'lucide-react';

interface DocumentVerificationViewProps {
  currentCase: ScreeningCase;
  allCases: ScreeningCase[];
  onSelectCase: (caseId: string) => void;
  onOpenUpload: () => void;
  onSaveToDb: (caseData: ScreeningCase) => void;
  onOpenInvestigation: (caseData: ScreeningCase) => void;
  officer: OfficerProfile;
  isSavedInDb: boolean;
}

// Small, color-coded SVG circular progress gauge for biometric face comparison match
interface BiometricCircularGaugeProps {
  percentage: number;
  size?: number;
}

const BiometricCircularGauge: React.FC<BiometricCircularGaugeProps> = ({
  percentage,
  size = 54,
}) => {
  const validPercentage = Math.max(0, Math.min(100, Math.round(percentage)));
  const strokeWidth = 4;
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (validPercentage / 100) * circumference;

  // Strategic color coding: Red (<60%), Yellow (60-79%), Green (>=80%)
  let strokeColor = '#e11d48'; // rose-600
  let textColor = 'text-rose-700';
  let bgColor = 'bg-rose-50';
  let ringBorder = 'border-rose-200';

  if (validPercentage >= 80) {
    strokeColor = '#059669'; // emerald-600
    textColor = 'text-emerald-800';
    bgColor = 'bg-emerald-50';
    ringBorder = 'border-emerald-200';
  } else if (validPercentage >= 60) {
    strokeColor = '#d97706'; // amber-600
    textColor = 'text-amber-800';
    bgColor = 'bg-amber-50';
    ringBorder = 'border-amber-200';
  }

  return (
    <div
      className={`relative rounded-full flex items-center justify-center shrink-0 border ${bgColor} ${ringBorder} shadow-xs`}
      style={{ width: size, height: size }}
      title={`Biometric Face Comparison Score: ${validPercentage}%`}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="absolute inset-0 -rotate-90 pointer-events-none"
      >
        {/* Background track circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="#e2ded4"
          strokeWidth={strokeWidth}
        />
        {/* Active progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="transition-all duration-700 ease-out"
        />
      </svg>
      {/* Centered percentage readout */}
      <div className="relative z-10 flex flex-col items-center justify-center leading-none">
        <span className={`text-[12px] font-mono font-black tracking-tight ${textColor}`}>
          {validPercentage}
          <span className="text-[9px] font-bold opacity-75">%</span>
        </span>
      </div>
    </div>
  );
};

export const DocumentVerificationView: React.FC<DocumentVerificationViewProps> = ({
  currentCase,
  allCases,
  onSelectCase,
  onOpenUpload,
  onSaveToDb,
  onOpenInvestigation,
  officer,
  isSavedInDb,
}) => {
  const [selectedBoxId, setSelectedBoxId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'standard' | 'ela' | 'uv'>('standard');
  const [isLiveCameraActive, setIsLiveCameraActive] = useState<boolean>(false);

  const isReal = currentCase.verdict === 'REAL';

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#f8f6f0]">
      {/* Top Document Selector Bar */}
      <div className="px-6 py-2.5 border-b border-[#e2ddd3] bg-[#f4efe4] flex flex-wrap items-center justify-between gap-3 shadow-2xs">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-stone-600 uppercase tracking-wider">
            Select Indian Document:
          </span>
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {allCases.map((c) => {
              const isSelected = c.id === currentCase.id;
              const isCaseReal = c.verdict === 'REAL';
              return (
                <button
                  key={c.id}
                  onClick={() => onSelectCase(c.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-2 border ${
                    isSelected
                      ? 'bg-white border-blue-700 text-stone-900 shadow-xs ring-1 ring-blue-600/30'
                      : 'bg-[#ece7dc] border-[#ded8cb] text-stone-700 hover:text-stone-900 hover:bg-white'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${isCaseReal ? 'bg-emerald-600' : 'bg-rose-600'}`} />
                  <span className="max-w-[130px] truncate">{c.documentTitle.split('-')[0]}</span>
                  <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded font-mono ${
                    isCaseReal ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' : 'bg-rose-100 text-rose-800 border border-rose-300'
                  }`}>
                    {isCaseReal ? 'REAL' : 'FAKE'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenUpload}
            className="px-3 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold transition-colors flex items-center gap-1.5 shadow-xs"
          >
            <Camera className="w-3.5 h-3.5" />
            <span>Upload New Document</span>
          </button>
        </div>
      </div>

      {/* Main Clean Inspection Body (Two-Column Layout) */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
        {/* Left Column: Clean Document Inspection (7 cols) */}
        <div className="lg:col-span-7 border-r border-[#e2ddd3] flex flex-col overflow-hidden bg-[#ece6da]">
          <div className="px-4 py-2.5 border-b border-[#ded8cb] bg-[#fbf9f5] flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-blue-700" />
              <span className="font-bold text-stone-900">
                Document Inspection Canvas
              </span>
              <span className="text-stone-300">|</span>
              <span className="text-stone-600 font-mono text-[11px] font-medium">
                {currentCase.documentTitle}
              </span>
            </div>
            <div className="flex items-center gap-2 font-mono text-[11px] text-stone-600">
              <span>Candidate:</span>
              <strong className="text-stone-900">{currentCase.subjectName}</strong>
            </div>
          </div>

          {/* Interactive Document Visualizer */}
          <div className="flex-1 relative overflow-hidden bg-[#ece6da]">
            <DocumentGraphic
              currentCase={currentCase}
              selectedBoxId={selectedBoxId}
              onSelectBox={setSelectedBoxId}
              viewMode={viewMode}
              setViewMode={setViewMode}
            />
          </div>
        </div>

        {/* Right Column: Clear AI Verdict & Evidence Panel (5 cols) */}
        <div className="lg:col-span-5 flex flex-col overflow-y-auto bg-[#fcfbf8] p-5 space-y-4">
          {/* 1. BIG CRYSTAL-CLEAR REAL vs FAKE BANNER */}
          <div
            className={`rounded-xl p-5 border-2 transition-all shadow-sm ${
              isReal
                ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                : 'bg-rose-50 border-rose-400 text-rose-950'
            }`}
          >
            <div className="flex items-start gap-4">
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border shadow-xs ${
                  isReal
                    ? 'bg-emerald-100 border-emerald-300 text-emerald-700'
                    : 'bg-rose-100 border-rose-300 text-rose-700'
                }`}
              >
                {isReal ? (
                  <CheckCircle className="w-8 h-8" />
                ) : (
                  <XCircle className="w-8 h-8" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className={`px-2.5 py-0.5 rounded text-[11px] font-black uppercase tracking-wider font-mono shadow-xs ${
                      isReal
                        ? 'bg-emerald-700 text-white'
                        : 'bg-rose-700 text-white'
                    }`}
                  >
                    {isReal ? 'VERIFIED REAL CERTIFICATE' : 'FAKE / FORGED DOCUMENT'}
                  </span>
                  <span className="text-xs font-mono font-bold text-stone-700">
                    {currentCase.overallConfidenceScore}% Trust Score
                  </span>
                </div>

                <h3 className="text-lg font-black tracking-tight text-stone-900 mb-1">
                  {isReal
                    ? '100% Authentic Government Record'
                    : 'Critical Forgery & Tampering Detected'}
                </h3>

                <p className="text-xs text-stone-700 leading-relaxed font-medium">
                  {isReal
                    ? 'This certificate has been cryptographically validated against official central registries. No evidence of physical or digital alteration found.'
                    : 'Automated forensic screening detected tampering in document text, security seal, or record mismatches with government databases.'}
                </p>
              </div>
            </div>
          </div>

          {/* 2. Key Findings: Reasons & Proof Points */}
          <div className="bg-white border border-[#ded8cb] rounded-xl p-4 space-y-3 shadow-xs">
            <h4 className="text-xs font-bold text-stone-800 uppercase tracking-wider flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-600" />
              <span>Inspection Evidence & Key Findings</span>
            </h4>

            {isReal ? (
              <div className="space-y-2">
                <div className="flex items-start gap-2.5 text-xs text-emerald-900 bg-emerald-50/80 p-2.5 rounded-lg border border-emerald-200">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-emerald-950 font-bold">DigiLocker Database Matched</strong>
                    Central registry confirmed issuance by {currentCase.digilocker.issuerAuthority}.
                  </div>
                </div>

                <div className="flex items-start gap-2.5 text-xs text-emerald-900 bg-emerald-50/80 p-2.5 rounded-lg border border-emerald-200">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-emerald-950 font-bold">Zero Compression or Font Tampering</strong>
                    Error Level Analysis (ELA) confirms uniform pixel compression across all credential fields.
                  </div>
                </div>

                <div className="flex items-start gap-2.5 text-xs text-emerald-900 bg-emerald-50/80 p-2.5 rounded-lg border border-emerald-200">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-emerald-950 font-bold">Biometric Live Face Match: {Math.round(currentCase.facialData.matchPercentage)}%</strong>
                    Applicant live facial portrait matches credential image with high confidence.
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                {currentCase.keyTamperingReasons && currentCase.keyTamperingReasons.length > 0 ? (
                  currentCase.keyTamperingReasons.map((reason, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 text-xs text-rose-950 bg-rose-50/80 p-2.5 rounded-lg border border-rose-200"
                    >
                      <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      <div>
                        <strong className="block text-rose-900 font-bold">Flag #{idx + 1}</strong>
                        <span className="text-rose-950">{reason}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-xs text-rose-800">
                    Suspicious anomalies detected during forensic examination.
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 3. Side-by-Side Verification Cards: DigiLocker & Face Match */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* DigiLocker Cross-Check Card */}
            <div className="bg-white border border-[#ded8cb] rounded-xl p-3.5 flex flex-col justify-between shadow-xs">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wide">
                    DigiLocker Check
                  </span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] font-bold font-mono border ${
                      currentCase.digilocker.status === 'VERIFIED'
                        ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                        : 'bg-rose-100 text-rose-800 border-rose-300'
                    }`}
                  >
                    {currentCase.digilocker.status === 'VERIFIED' ? 'FOUND' : 'NOT FOUND'}
                  </span>
                </div>
                <div className="text-xs font-bold text-stone-900">
                  {currentCase.digilocker.issuerAuthority}
                </div>
                <p className="text-[11px] text-stone-600 mt-1 line-clamp-2">
                  {currentCase.digilocker.statusText}
                </p>
              </div>

              <div className="mt-3 pt-2 border-t border-stone-200 flex items-center justify-between text-[10px] font-mono text-stone-500">
                <span>TX ID:</span>
                <span className="text-stone-700 font-semibold">{currentCase.digilocker.digilockerTxId.slice(0, 16)}...</span>
              </div>
            </div>

            {/* Facial Match Card with Color-Coded Biometric Circular Gauge */}
            <div className="bg-white border border-[#ded8cb] rounded-xl p-3.5 flex flex-col justify-between shadow-xs">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wide flex items-center gap-1.5">
                    <UserCheck className="w-3.5 h-3.5 text-blue-700" />
                    <span>Biometric Face Match</span>
                  </span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] font-bold font-mono border ${
                      currentCase.facialData.matchPercentage >= 80
                        ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                        : currentCase.facialData.matchPercentage >= 60
                        ? 'bg-amber-100 text-amber-800 border-amber-300'
                        : 'bg-rose-100 text-rose-800 border-rose-300'
                    }`}
                  >
                    {currentCase.facialData.matchPercentage >= 80
                      ? 'MATCH CONFIRMED'
                      : currentCase.facialData.matchPercentage >= 60
                      ? 'WARNING: PARTIAL'
                      : 'ALERT: MISMATCH'}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  {/* Small Circular SVG Progress Gauge (0-100%) */}
                  <BiometricCircularGauge
                    percentage={currentCase.facialData.matchPercentage}
                    size={52}
                  />

                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-bold text-stone-900 truncate">
                      {currentCase.facialData.matchPercentage >= 80
                        ? 'Biometrics Authenticated'
                        : currentCase.facialData.matchPercentage >= 60
                        ? 'Borderline Facial Resemblance'
                        : 'Face Does Not Match ID'}
                    </div>
                    <p className="text-[11px] text-stone-600 mt-0.5 line-clamp-2 leading-relaxed">
                      {currentCase.facialData.findings}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-3 pt-2 border-t border-stone-200 flex items-center justify-between text-[10px] font-mono text-stone-500">
                <span className="flex items-center gap-1">
                  <span>Cosine:</span>
                  <span className="text-stone-800 font-semibold">{currentCase.facialData.cosineSimilarity.toFixed(2)}</span>
                </span>
                <span className="flex items-center gap-1">
                  <span>Liveness:</span>
                  <span className={currentCase.facialData.livenessDetected ? "text-emerald-700 font-bold" : "text-rose-700 font-bold"}>
                    {currentCase.facialData.livenessDetected ? `Passed (${currentCase.facialData.antiSpoofingConfidence}%)` : 'Failed'}
                  </span>
                </span>
              </div>
            </div>
          </div>

          {/* 4. Action Center: Save to DB, Download Report, Legal Action */}
          <div className="bg-white border border-[#ded8cb] rounded-xl p-4 space-y-3 mt-auto shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-stone-700 uppercase tracking-wider">
                Officer Actions
              </span>
              <span className="text-[11px] font-mono text-stone-500">
                Officer: <strong className="text-stone-900">{officer.name}</strong>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                onClick={() => onSaveToDb(currentCase)}
                className={`px-3 py-2.5 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                  isSavedInDb
                    ? 'bg-emerald-50 border border-emerald-400 text-emerald-800 shadow-xs'
                    : 'bg-blue-700 hover:bg-blue-800 text-white shadow-xs'
                }`}
              >
                <Database className="w-4 h-4" />
                <span>{isSavedInDb ? 'Saved in Records DB ✓' : 'Save to Records DB'}</span>
              </button>

              <button
                onClick={() => {
                  window.print();
                }}
                className="px-3 py-2.5 rounded-lg bg-[#ede8de] hover:bg-[#e4ded2] border border-[#ded8cb] text-stone-800 text-xs font-bold flex items-center justify-center gap-2 transition-colors"
              >
                <Printer className="w-4 h-4" />
                <span>Print Forensic Report</span>
              </button>
            </div>

            {!isReal && (
              <button
                onClick={() => onOpenInvestigation(currentCase)}
                className="w-full px-3 py-2.5 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-xs"
              >
                <ShieldAlert className="w-4 h-4" />
                <span>Initiate Legal Prosecution Docket (IPC Sec 468 / 471)</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
