import React, { useState } from 'react';
import { BoundingBox, ScreeningCase } from '../types/screening';
import { Eye, Layers, ZoomIn, ZoomOut, RotateCcw, AlertTriangle, ShieldAlert, CheckCircle2, Award, CreditCard, Car, BookOpen } from 'lucide-react';

interface DocumentGraphicProps {
  currentCase: ScreeningCase;
  selectedBoxId: string | null;
  onSelectBox: (boxId: string | null) => void;
  viewMode: 'standard' | 'ela' | 'uv';
  setViewMode: (mode: 'standard' | 'ela' | 'uv') => void;
}

export const DocumentGraphic: React.FC<DocumentGraphicProps> = ({
  currentCase,
  selectedBoxId,
  onSelectBox,
  viewMode,
  setViewMode,
}) => {
  const [zoom, setZoom] = useState<number>(1);

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.25, 2.0));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 0.25, 0.75));
  const handleResetZoom = () => setZoom(1);

  return (
    <div className="relative w-full h-full flex flex-col bg-[#ece6da] overflow-hidden select-none">
      {/* Forensic View Mode Toolbar */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-[#ded8cb] bg-[#fbf9f5] z-20 shadow-2xs">
        <div className="flex items-center gap-1.5 bg-[#ede8de] p-0.5 rounded-lg border border-[#ded8cb] text-xs">
          <button
            onClick={() => setViewMode('standard')}
            className={`px-3 py-1.5 rounded-md font-semibold transition-all flex items-center gap-1.5 ${
              viewMode === 'standard'
                ? 'bg-white text-stone-900 border border-stone-200/80 shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Eye className="w-3.5 h-3.5 text-blue-700" />
            <span>Document + Highlights</span>
            {currentCase.boundingBoxes.length > 0 && (
              <span className="ml-1 px-1.5 py-0.2 bg-rose-600 text-white rounded text-[10px] font-mono font-bold shadow-2xs">
                {currentCase.boundingBoxes.length} Tamper Alerts
              </span>
            )}
          </button>

          <button
            onClick={() => setViewMode('ela')}
            className={`px-3 py-1.5 rounded-md font-semibold transition-all flex items-center gap-1.5 ${
              viewMode === 'ela'
                ? 'bg-amber-100 text-amber-900 border border-amber-300 shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
            title="Error Level Analysis: Examines JPEG compression artifacts"
          >
            <Layers className="w-3.5 h-3.5 text-amber-600" />
            <span>ELA Compression Heatmap</span>
          </button>

          <button
            onClick={() => setViewMode('uv')}
            className={`px-3 py-1.5 rounded-md font-semibold transition-all flex items-center gap-1.5 ${
              viewMode === 'uv'
                ? 'bg-purple-100 text-purple-900 border border-purple-300 shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <span>UV Security & Seal</span>
          </button>
        </div>

        {/* Zoom Controls */}
        <div className="flex items-center gap-1.5 text-xs text-stone-600">
          <button
            onClick={handleZoomOut}
            className="p-1 hover:text-stone-900 hover:bg-[#ede8de] rounded transition-colors"
            title="Zoom Out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="font-mono text-[11px] min-w-10 text-center text-stone-800 font-bold">
            {Math.round(zoom * 100)}%
          </span>
          <button
            onClick={handleZoomIn}
            className="p-1 hover:text-stone-900 hover:bg-[#ede8de] rounded transition-colors"
            title="Zoom In"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleResetZoom}
            className="p-1 hover:text-stone-900 hover:bg-[#ede8de] rounded transition-colors ml-1"
            title="Reset Zoom"
          >
            <RotateCcw className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Main Document Canvas Viewport */}
      <div 
        className="relative flex-1 overflow-auto flex items-center justify-center p-4"
        style={{
          backgroundColor: '#ece6da',
          backgroundImage: 'radial-gradient(#d6cebf 1.2px, transparent 1.2px)',
          backgroundSize: '16px 16px'
        }}
      >
        <div
          className="relative transition-transform duration-150 ease-out origin-center"
          style={{ transform: `scale(${zoom})` }}
        >
          {/* Document Renderer Container */}
          <div className="relative w-[520px] h-[340px] rounded-xl shadow-xl overflow-hidden border border-[#cdc5b7] bg-white">
            {/* Render Graphic based on document type */}
            {currentCase.documentSvgType === 'degree' ? (
              <DegreeSvgGraphic caseData={currentCase} />
            ) : currentCase.documentSvgType === 'aadhaar' ? (
              <AadhaarSvgGraphic caseData={currentCase} />
            ) : currentCase.documentSvgType === 'pan' ? (
              <PanCardSvgGraphic caseData={currentCase} />
            ) : currentCase.documentSvgType === 'dl' ? (
              <DrivingLicenseSvgGraphic caseData={currentCase} />
            ) : (
              <PassportSvgGraphic caseData={currentCase} />
            )}

            {/* Error Level Analysis (ELA) Simulated Noise Layer */}
            {viewMode === 'ela' && (
              <div className="absolute inset-0 z-10 pointer-events-none mix-blend-color-dodge bg-slate-950/90 flex flex-col justify-between p-4">
                <div 
                  className="absolute inset-0 opacity-40"
                  style={{
                    backgroundImage: `radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.15) 0%, transparent 60%), radial-gradient(#1e293b 1px, transparent 1px)`,
                    backgroundSize: '100% 100%, 8px 8px'
                  }}
                />
                
                {currentCase.elaHeatmapHighlights.map((hl, i) => (
                  <div
                    key={i}
                    className="absolute rounded-full filter blur-md animate-pulse pointer-events-none"
                    style={{
                      left: `${hl.x}%`,
                      top: `${hl.y}%`,
                      width: `${hl.radius * 2}px`,
                      height: `${hl.radius * 2}px`,
                      transform: 'translate(-50%, -50%)',
                      background: `radial-gradient(circle, rgba(239, 68, 68, ${hl.intensity}) 0%, rgba(245, 158, 11, ${hl.intensity * 0.7}) 45%, rgba(168, 85, 247, 0.2) 75%, transparent 100%)`,
                    }}
                  />
                ))}

                <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-amber-300 bg-black/80 px-2.5 py-1.5 rounded border border-amber-500/40 backdrop-blur">
                  <span className="flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                    ELA SPECTRAL VARIANCE: COMPRESSION DELTA DETECTED
                  </span>
                  <span className="text-amber-400 font-bold">DELTA: +46.8 dB</span>
                </div>

                <div className="relative z-10 text-[10px] font-mono text-slate-300 bg-black/80 px-2 py-1 rounded border border-slate-700 max-w-xs">
                  Red/Amber clusters indicate secondary compression quantisation (pasted text/photo swap).
                </div>
              </div>
            )}

            {/* UV Watermark Inspection Layer */}
            {viewMode === 'uv' && (
              <div className="absolute inset-0 z-10 pointer-events-none mix-blend-screen bg-indigo-950/85 flex flex-col items-center justify-center p-6">
                <div className="w-48 h-48 border-2 border-dashed border-cyan-400/40 rounded-full flex items-center justify-center animate-spin" style={{ animationDuration: '30s' }}>
                  <div className="w-36 h-36 border border-cyan-300/30 rounded-full" />
                </div>
                <div className="absolute text-center">
                  <div className="font-mono text-xs text-cyan-300 font-bold tracking-widest uppercase">
                    UV FLUORESCENCE ACTIVE
                  </div>
                  <div className="text-[10px] text-cyan-400/80 font-mono mt-0.5">
                    Security Seal: {currentCase.verdict === 'FAKE' ? 'INTERRUPTED / FORGED (FAIL)' : 'NOMINAL (VERIFIED)'}
                  </div>
                </div>
              </div>
            )}

            {/* Red Bounding Box Overlays (Standard Mode) */}
            {viewMode === 'standard' &&
              currentCase.boundingBoxes.map((box) => {
                const isSelected = selectedBoxId === box.id;
                return (
                  <div
                    key={box.id}
                    onClick={() => onSelectBox(isSelected ? null : box.id)}
                    className={`absolute z-20 cursor-pointer transition-all duration-150 rounded border-2 ${
                      isSelected
                        ? 'border-rose-400 bg-rose-500/25 ring-2 ring-rose-400 ring-offset-2 ring-offset-slate-950'
                        : 'border-rose-600 bg-rose-600/15 hover:bg-rose-600/25 hover:border-rose-400'
                    }`}
                    style={{
                      left: `${box.x}%`,
                      top: `${box.y}%`,
                      width: `${box.width}%`,
                      height: `${box.height}%`,
                    }}
                  >
                    {/* Bounding Box Badge */}
                    <div className="absolute -top-3.5 left-0 flex items-center gap-1 bg-rose-600 text-white font-mono text-[9px] font-bold px-1.5 py-0.5 rounded shadow-md whitespace-nowrap">
                      <ShieldAlert className="w-2.5 h-2.5" />
                      <span>{box.label.substring(0, 24)}...</span>
                      <span className="bg-rose-950/80 px-1 rounded text-[8px]">
                        {box.confidence}%
                      </span>
                    </div>

                    {/* Corner Crosshair Accents */}
                    <div className="absolute -top-1 -left-1 w-2 h-2 border-t-2 border-l-2 border-rose-400" />
                    <div className="absolute -top-1 -right-1 w-2 h-2 border-t-2 border-r-2 border-rose-400" />
                    <div className="absolute -bottom-1 -left-1 w-2 h-2 border-b-2 border-l-2 border-rose-400" />
                    <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b-2 border-r-2 border-rose-400" />
                  </div>
                );
              })}
          </div>
        </div>

        {/* Selected Anomaly Tooltip Card at Bottom */}
        {selectedBoxId && (
          <div className="absolute bottom-3 left-4 right-4 bg-slate-900/95 border border-rose-500/50 rounded-lg p-3 text-xs shadow-xl backdrop-blur z-30">
            {(() => {
              const box = currentCase.boundingBoxes.find((b) => b.id === selectedBoxId);
              if (!box) return null;
              return (
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-1.5 py-0.5 bg-rose-500/20 text-rose-300 font-mono text-[10px] font-bold rounded border border-rose-500/30 uppercase">
                        {box.type.replace('_', ' ')}
                      </span>
                      <h4 className="font-semibold text-rose-200">{box.label}</h4>
                      <span className="text-slate-400 font-mono text-[11px]">
                        Confidence: <strong className="text-rose-400">{box.confidence}%</strong>
                      </span>
                    </div>
                    <p className="text-slate-300 text-[11px] leading-relaxed">
                      {box.description}
                    </p>
                  </div>
                  <button
                    onClick={() => onSelectBox(null)}
                    className="text-slate-400 hover:text-slate-200 text-xs px-2 py-1 rounded bg-slate-800 hover:bg-slate-700"
                  >
                    Dismiss
                  </button>
                </div>
              );
            })()}
          </div>
        )}
      </div>

      {/* Footer Info Strip */}
      <div className="px-4 py-2 border-t border-slate-800 bg-slate-900/80 flex items-center justify-between text-xs text-slate-400">
        <div className="flex items-center gap-3">
          <span className="font-medium text-slate-200">
            {currentCase.documentTitle}
          </span>
          <span className="text-slate-500">·</span>
          <span className="font-mono text-slate-300">
            ID: {currentCase.claimedIdNumber}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className={`inline-block w-2 h-2 rounded-full ${currentCase.verdict === 'REAL' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
          <span className="font-mono text-[11px] text-slate-300">
            Status: {currentCase.verdict === 'REAL' ? 'Verified Authentic' : 'Forgery Detected'}
          </span>
        </div>
      </div>
    </div>
  );
};

/* Vector Document Layout for Degree Certificate (Anna University Chennai) */
const DegreeSvgGraphic: React.FC<{ caseData: ScreeningCase }> = ({ caseData }) => {
  const isFake = caseData.verdict === 'FAKE';
  return (
    <div className="w-full h-full bg-[#171f1a] p-5 text-emerald-100 font-serif relative flex flex-col justify-between border-4 border-amber-600/40 select-none">
      {/* Parchment Watermark Border */}
      <div className="absolute inset-1 border border-amber-500/20 pointer-events-none" />

      {/* University Header */}
      <div className="text-center relative">
        <div className="text-[10px] font-sans tracking-widest uppercase text-amber-400 font-semibold flex items-center justify-center gap-1.5">
          <Award className="w-3.5 h-3.5 text-amber-400" />
          <span>ANNA UNIVERSITY CHENNAI, TAMIL NADU</span>
        </div>
        <div className="text-sm font-bold text-amber-200 tracking-wider mt-0.5">
          DEGREE OF BACHELOR OF ENGINEERING
        </div>
        <div className="text-[9px] font-sans text-emerald-400/80">
          Recognized by University Grants Commission & Government of Tamil Nadu
        </div>
      </div>

      {/* Body Details */}
      <div className="text-center my-auto space-y-1 relative text-xs">
        <p className="text-[10px] italic text-slate-300">This is to certify that</p>
        <p className="text-base font-bold text-amber-100 tracking-wide font-sans">
          {caseData.subjectName}
        </p>
        <p className="text-[10px] text-slate-300">
          Register / Roll No: <span className="font-mono text-amber-300 font-bold">{caseData.claimedIdNumber}</span>
        </p>
        <p className="text-[11px] text-slate-200">
          has been admitted to the Degree of <strong className="text-emerald-200 font-sans">Computer Science & Engineering</strong>
        </p>
        <div className="pt-1">
          <span className={`inline-block px-2.5 py-0.5 rounded text-[11px] font-sans font-bold ${
            isFake 
              ? 'bg-rose-500/20 text-rose-300 border border-rose-500/50' 
              : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50'
          }`}>
            First Class with Distinction (CGPA: 8.94)
          </span>
        </div>
      </div>

      {/* Signatures & Seal */}
      <div className="flex items-end justify-between pt-2 border-t border-amber-600/30 font-sans text-[10px] text-slate-400">
        <div>
          <div className="font-serif italic text-slate-200 text-xs">Dr. R. Velraj</div>
          <div className="text-[8px] text-slate-400">Vice-Chancellor</div>
        </div>

        {/* Embossed University Seal Simulation */}
        <div className="w-14 h-14 rounded-full border-2 border-dashed border-amber-400/50 flex flex-col items-center justify-center bg-amber-950/30 text-center">
          <span className="text-[7px] text-amber-300 font-mono leading-none">ANNA UNIV</span>
          <span className="text-[8px] text-amber-400 font-bold leading-none mt-0.5">SEAL</span>
        </div>

        <div className="text-right">
          <div className="font-serif italic text-slate-200 text-xs">Dr. J. Kumar</div>
          <div className="text-[8px] text-slate-400">Controller of Examinations</div>
        </div>
      </div>
    </div>
  );
};

/* Vector Document Layout for Aadhaar Card */
const AadhaarSvgGraphic: React.FC<{ caseData: ScreeningCase }> = ({ caseData }) => {
  return (
    <div className="w-full h-full bg-[#131b26] p-4 text-slate-100 font-sans relative flex flex-col justify-between border-2 border-slate-700 select-none">
      {/* Header with National Emblem and UIDAI logo */}
      <div className="flex items-center justify-between border-b border-slate-700/80 pb-2">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center font-bold text-amber-400 text-[10px]">
            GOI
          </div>
          <div>
            <div className="text-[11px] font-bold text-slate-100 tracking-wide">
              भारत सरकार / Government of India
            </div>
            <div className="text-[8.5px] text-amber-400/90 font-medium">
              भारतीय विशिष्ट पहचान प्राधिकरण (UIDAI)
            </div>
          </div>
        </div>
        <div className="text-right text-[9px] text-slate-400 font-mono">
          mera aadhaar, meri pehchan
        </div>
      </div>

      {/* Main Content */}
      <div className="flex items-center gap-4 py-2">
        {/* Photo Box */}
        <div className="w-24 h-28 bg-slate-900 border border-slate-700 rounded flex flex-col items-center justify-center shadow-inner">
          <div className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 text-[10px] font-bold">
            PHOTO
          </div>
          <div className="w-16 h-8 rounded-t-full bg-slate-800/80 mt-1" />
        </div>

        {/* Details */}
        <div className="flex-1 space-y-1 text-xs">
          <div>
            <span className="text-[9px] text-slate-400 block">Name / नाम</span>
            <span className="font-bold text-slate-100 tracking-wide">{caseData.subjectName}</span>
          </div>
          <div>
            <span className="text-[9px] text-slate-400 block">DOB / जन्म तिथि</span>
            <span className="font-mono text-slate-200">28/09/1979</span>
          </div>
          <div>
            <span className="text-[9px] text-slate-400 block">Gender / लिंग</span>
            <span className="text-slate-200">MALE / पुरुष</span>
          </div>
        </div>

        {/* Offline Secure QR Code */}
        <div className="w-20 h-20 bg-white p-1 rounded shadow flex flex-col items-center justify-center">
          <div className="w-full h-full bg-slate-950 flex items-center justify-center text-[7px] font-mono text-center text-slate-300 p-0.5">
            [UIDAI QR]
          </div>
        </div>
      </div>

      {/* UID Number Band */}
      <div className="bg-slate-900/90 rounded border border-slate-800 py-1.5 px-3 text-center">
        <span className="text-sm font-mono font-bold tracking-widest text-amber-300">
          {caseData.claimedIdNumber}
        </span>
      </div>
    </div>
  );
};

/* Vector Document Layout for PAN Card */
const PanCardSvgGraphic: React.FC<{ caseData: ScreeningCase }> = ({ caseData }) => {
  const isFake = caseData.verdict === 'FAKE';
  return (
    <div className="w-full h-full bg-[#16202c] p-4 text-slate-100 font-sans relative flex flex-col justify-between border-2 border-slate-700 select-none">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-700 pb-1.5">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-full bg-blue-600/30 border border-blue-500/40 flex items-center justify-center text-[9px] font-bold text-blue-300">
            ITD
          </div>
          <div>
            <div className="text-[10px] font-bold text-slate-200 uppercase">INCOME TAX DEPARTMENT</div>
            <div className="text-[8px] text-sky-400 font-mono">GOVT. OF INDIA / आयकर विभाग</div>
          </div>
        </div>
        <div className="text-right text-[9px] font-mono text-slate-400">
          PERMANENT ACCOUNT CARD
        </div>
      </div>

      {/* Body */}
      <div className="flex items-center gap-3 py-1">
        <div className="w-20 h-24 bg-slate-950 border border-slate-700 rounded flex flex-col items-center justify-center">
          <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 text-[9px] font-bold">
            PHOTO
          </div>
          <div className="w-14 h-6 rounded-t-full bg-slate-800 mt-1" />
        </div>

        <div className="flex-1 space-y-1 text-xs">
          <div>
            <span className="text-[8.5px] text-slate-400 block">Name / नाम</span>
            <span className={`font-bold tracking-wide ${isFake ? 'text-rose-300 font-mono' : 'text-slate-100'}`}>
              {caseData.subjectName.toUpperCase()}
            </span>
          </div>
          <div>
            <span className="text-[8.5px] text-slate-400 block">Father's Name / पिता का नाम</span>
            <span className="text-slate-200">S. RAMANATHAN</span>
          </div>
          <div>
            <span className="text-[8.5px] text-slate-400 block">Date of Birth / जन्म तिथि</span>
            <span className="font-mono text-slate-200">12/08/1992</span>
          </div>
        </div>

        {/* QR Code */}
        <div className="w-16 h-16 bg-white p-1 rounded flex items-center justify-center">
          <div className="w-full h-full bg-slate-900 flex items-center justify-center text-[6px] text-center text-slate-300 font-mono">
            {isFake ? 'CORRUPT QR' : 'NSDL QR'}
          </div>
        </div>
      </div>

      {/* PAN Number */}
      <div className="flex items-center justify-between bg-slate-900/90 rounded border border-slate-800 px-3 py-1">
        <span className="text-[10px] text-slate-400 font-mono uppercase">Permanent Account Number</span>
        <span className="font-mono text-base font-bold tracking-widest text-sky-300">
          {caseData.claimedIdNumber}
        </span>
      </div>
    </div>
  );
};

/* Vector Document Layout for Driving License */
const DrivingLicenseSvgGraphic: React.FC<{ caseData: ScreeningCase }> = ({ caseData }) => {
  return (
    <div className="w-full h-full bg-[#1b241e] p-4 text-slate-100 font-sans relative flex flex-col justify-between border-2 border-emerald-800/60 select-none">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-emerald-800/60 pb-1.5">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-emerald-900/50 border border-emerald-600/40 flex items-center justify-center text-emerald-300">
            <Car className="w-3.5 h-3.5" />
          </div>
          <div>
            <div className="text-[10px] font-bold text-emerald-200 uppercase">
              TAMIL NADU TRANSPORT DEPARTMENT
            </div>
            <div className="text-[8px] text-emerald-400 font-mono">
              UNION OF INDIA - DRIVING LICENCE
            </div>
          </div>
        </div>
        <div className="text-right text-[9px] font-mono text-emerald-400">
          FORM 7 (RULE 16(2))
        </div>
      </div>

      {/* Main Section */}
      <div className="flex items-center gap-4 py-1">
        <div className="w-22 h-26 bg-slate-950 border border-emerald-800/80 rounded flex flex-col items-center justify-center">
          <div className="w-11 h-11 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 text-[9px] font-bold">
            PHOTO
          </div>
          <div className="w-14 h-6 rounded-t-full bg-slate-800 mt-1" />
        </div>

        <div className="flex-1 space-y-1 text-xs">
          <div>
            <span className="text-[8.5px] text-emerald-400/80 block">DL Number / ஓட்டுநர் உரிம எண்</span>
            <span className="font-mono font-bold text-amber-300">{caseData.claimedIdNumber}</span>
          </div>
          <div>
            <span className="text-[8.5px] text-emerald-400/80 block">Holder Name / பெயர்</span>
            <span className="font-bold text-slate-100">{caseData.subjectName}</span>
          </div>
          <div className="flex gap-4">
            <div>
              <span className="text-[8.5px] text-emerald-400/80 block">DOB / பிறந்த தேதி</span>
              <span className="font-mono text-slate-200">15/05/1990</span>
            </div>
            <div>
              <span className="text-[8.5px] text-emerald-400/80 block">Class of Vehicle</span>
              <span className="font-mono font-bold text-emerald-300">LMV / MCWG</span>
            </div>
          </div>
        </div>

        {/* Smart Card Chip */}
        <div className="w-10 h-8 bg-amber-400/80 rounded border border-amber-600 flex items-center justify-center shadow-inner">
          <div className="w-6 h-5 border border-amber-800/50 rounded flex flex-col justify-around p-0.5">
            <div className="h-0.5 bg-amber-900/40 w-full" />
            <div className="h-0.5 bg-amber-900/40 w-full" />
          </div>
        </div>
      </div>

      {/* Footer Strip */}
      <div className="bg-slate-900/90 rounded border border-emerald-900/80 px-3 py-1 flex items-center justify-between text-[10px] font-mono text-slate-300">
        <span>AUTHORITY: RTO CHENNAI CENTRAL (TN-01)</span>
        <span className="text-emerald-400 font-bold">SARATHI VALIDATED</span>
      </div>
    </div>
  );
};

/* Vector Document Layout for Indian Passport */
const PassportSvgGraphic: React.FC<{ caseData: ScreeningCase }> = ({ caseData }) => {
  const isFake = caseData.verdict === 'FAKE';
  return (
    <div className="w-full h-full bg-[#1b2838] p-4 text-slate-200 font-sans relative flex flex-col justify-between select-none">
      {/* Background Guilloche Wave Security Grid */}
      <div
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(#38bdf8 1.5px, transparent 1.5px), radial-gradient(#818cf8 1.5px, #1b2838 1.5px)',
          backgroundSize: '24px 24px',
          backgroundPosition: '0 0, 12px 12px',
        }}
      />

      {/* Header */}
      <div className="relative flex items-center justify-between border-b border-sky-800/60 pb-1.5">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-sky-900/60 border border-sky-600/50 flex items-center justify-center font-bold text-sky-300 text-[10px]">
            IND
          </div>
          <div>
            <div className="text-[10px] font-bold tracking-widest text-sky-200 uppercase">
              REPUBLIC OF INDIA / भारत गणराज्य
            </div>
            <div className="text-[8px] text-sky-400 font-mono">
              PASSPORT / पासपोर्ट (TYPE P)
            </div>
          </div>
        </div>

        <div className="text-right font-mono">
          <div className="text-[9px] text-sky-400">Passport No.</div>
          <div className="text-xs font-bold text-sky-100 tracking-wider">
            {caseData.claimedIdNumber}
          </div>
        </div>
      </div>

      {/* Main Body */}
      <div className="relative flex items-center gap-3 py-1">
        <div className="w-22 h-26 rounded border border-sky-800/80 bg-slate-950 flex flex-col items-center justify-center overflow-hidden relative shadow-inner">
          <div className="w-full h-full bg-gradient-to-b from-slate-800 to-slate-900 flex flex-col items-center justify-center">
            <div className="w-11 h-11 rounded-full bg-slate-700 flex items-center justify-center text-slate-400 text-[9px] font-bold">
              PHOTO
            </div>
            <div className="w-16 h-7 rounded-t-full bg-slate-700/80 mt-1" />
          </div>
        </div>

        <div className="flex-1 grid grid-cols-2 gap-x-2 gap-y-1 text-xs">
          <div className="col-span-2">
            <span className="text-[8px] text-sky-400/80 block uppercase font-mono">Given Name & Surname</span>
            <span className={`font-bold tracking-wide ${isFake ? 'text-amber-200 font-mono' : 'text-slate-100'}`}>
              {caseData.subjectName.toUpperCase()}
            </span>
          </div>

          <div>
            <span className="text-[8px] text-sky-400/80 block uppercase font-mono">Nationality</span>
            <span className="font-bold text-slate-100">INDIAN</span>
          </div>

          <div>
            <span className="text-[8px] text-sky-400/80 block uppercase font-mono">Date of Birth</span>
            <span className={`font-mono font-bold ${isFake ? 'text-rose-300' : 'text-slate-100'}`}>
              {isFake ? '14/06/1988' : '19/11/1984'}
            </span>
          </div>
        </div>
      </div>

      {/* Machine Readable Zone (MRZ) */}
      <div className="relative bg-slate-950/90 rounded border border-sky-900/80 p-1.5 font-mono text-[9.5px] tracking-widest text-sky-100 select-text leading-tight overflow-x-auto whitespace-pre">
        {caseData.ocrValidation.fields.find(f => f.field.includes('MRZ'))?.extractedValue || 
          'P<INDRATHORE<<VIKRAM<S<<<<<<<<<<<<<<<<<<<\nP8921045<9IND8806149M3109254<<<<<<<<<<<<<08'}
      </div>
    </div>
  );
};
