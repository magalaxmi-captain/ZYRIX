import React, { useState } from 'react';
import { ScreeningCase, ScreeningDecision } from '../types/screening';
import {
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
  X,
  Printer,
  Download,
  FileText,
  BadgeAlert,
  Lock,
  Stamp
} from 'lucide-react';

interface InvestigationModalProps {
  isOpen: boolean;
  onClose: () => void;
  decisionType: ScreeningDecision;
  currentCase: ScreeningCase;
  onConfirmDecision: (decision: ScreeningDecision, notes: string, legalSections: string[]) => void;
}

export const InvestigationModal: React.FC<InvestigationModalProps> = ({
  isOpen,
  onClose,
  decisionType,
  currentCase,
  onConfirmDecision,
}) => {
  const [officerNotes, setOfficerNotes] = useState<string>('');
  const [selectedSections, setSelectedSections] = useState<string[]>([
    'Section 468 - Forgery for Purpose of Cheating',
    'Section 471 - Using as Genuine a Forged Document',
  ]);
  const [escalationDepartment, setEscalationDepartment] = useState<string>(
    'Central Forensic Science Laboratory (CFSL) - Document Division'
  );
  const [isExporting, setIsExporting] = useState<boolean>(false);

  if (!isOpen) return null;

  const isReject = decisionType === 'REJECTED';
  const isFlag = decisionType === 'FLAGGED';
  const isApprove = decisionType === 'APPROVED';

  const defaultTitle = isReject
    ? 'Reject & Initiate Formal Investigation Docket'
    : isFlag
    ? 'Escalate & Flag for Tier-2 Human Forensic Review'
    : 'Grant Identity Clearance & Approve';

  const toggleSection = (section: string) => {
    if (selectedSections.includes(section)) {
      setSelectedSections(selectedSections.filter((s) => s !== section));
    } else {
      setSelectedSections([...selectedSections, section]);
    }
  };

  const handleConfirm = () => {
    const defaultNotes = officerNotes.trim()
      ? officerNotes
      : isReject
      ? `Case rejected due to severe tampering (${currentCase.boundingBoxes.length} anomalies), DigiLocker revocation, and biometric mismatch.`
      : isFlag
      ? `Case escalated to ${escalationDepartment} for physical substrate inspection.`
      : 'All primary and secondary cryptographic checks verified. Identity clearance granted.';

    onConfirmDecision(decisionType, defaultNotes, selectedSections);
    onClose();
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#fcfbf8] border border-[#ded8cb] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div
          className={`px-5 py-4 border-b flex items-center justify-between ${
            isReject
              ? 'bg-rose-50 border-rose-200 text-rose-950'
              : isFlag
              ? 'bg-amber-50 border-amber-200 text-amber-950'
              : 'bg-emerald-50 border-emerald-200 text-emerald-950'
          }`}
        >
          <div className="flex items-center gap-2.5">
            {isReject ? (
              <ShieldAlert className="w-5 h-5 text-rose-600" />
            ) : isFlag ? (
              <AlertTriangle className="w-5 h-5 text-amber-600" />
            ) : (
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            )}
            <div>
              <h3 className="font-bold text-sm tracking-wide text-stone-900 uppercase">
                {defaultTitle}
              </h3>
              <p className="text-[11px] text-stone-600 font-mono">
                DOCKET ID: REF-ALTIUS-{currentCase.caseNumber}-DEC
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-stone-200/60 text-stone-500 hover:text-stone-900 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 overflow-y-auto space-y-4 text-xs">
          {/* Case Summary Pill */}
          <div className="bg-[#faf8f3] p-3.5 rounded-xl border border-[#ded8cb] grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono">
            <div>
              <span className="text-[10px] text-stone-500 block uppercase font-bold">Subject Name</span>
              <span className="font-bold text-stone-900">{currentCase.subjectName}</span>
            </div>
            <div>
              <span className="text-[10px] text-stone-500 block uppercase font-bold">Claimed Doc ID</span>
              <span className="font-bold text-blue-700">{currentCase.claimedIdNumber}</span>
            </div>
            <div>
              <span className="text-[10px] text-stone-500 block uppercase font-bold">Trust Score</span>
              <span
                className={`font-bold ${
                  currentCase.overallConfidenceScore < 50
                    ? 'text-rose-700'
                    : currentCase.overallConfidenceScore < 85
                    ? 'text-amber-700'
                    : 'text-emerald-700'
                }`}
              >
                {currentCase.overallConfidenceScore}% ({currentCase.riskLevel})
              </span>
            </div>
            <div>
              <span className="text-[10px] text-stone-500 block uppercase font-bold">Checkpoint</span>
              <span className="text-stone-800 truncate block font-medium">Chennai Secretariat</span>
            </div>
          </div>

          {/* Evidence Checklist */}
          {isReject && (
            <div className="space-y-2">
              <h4 className="font-bold text-stone-800 flex items-center gap-1.5 uppercase tracking-wide text-[11px]">
                <BadgeAlert className="w-3.5 h-3.5 text-rose-600" />
                Aggregated Forensic Evidence Against Subject:
              </h4>

              <div className="space-y-1.5 font-mono text-[11px]">
                <div className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-950 flex items-center justify-between">
                  <span>
                    DigiLocker Status: <strong>{currentCase.digilocker.statusText}</strong>
                  </span>
                  <span className="text-[10px] text-rose-700 font-bold px-1.5 py-0.2 rounded bg-rose-100 border border-rose-300">FAIL</span>
                </div>

                <div className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-950 flex items-center justify-between">
                  <span>
                    Document Tampering: <strong>{currentCase.boundingBoxes.length} Red Anomaly Zones</strong> (ELA Delta +46.8 dB)
                  </span>
                  <span className="text-[10px] text-rose-700 font-bold px-1.5 py-0.2 rounded bg-rose-100 border border-rose-300">FAIL</span>
                </div>

                <div className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-950 flex items-center justify-between">
                  <span>
                    Biometric Facial Alignment: <strong>{currentCase.facialData.matchPercentage}% Match</strong> (FISWG Violation)
                  </span>
                  <span className="text-[10px] text-rose-700 font-bold px-1.5 py-0.2 rounded bg-rose-100 border border-rose-300">MISMATCH</span>
                </div>

                {currentCase.keyTamperingReasons && currentCase.keyTamperingReasons.length > 0 && (
                  <div className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-950 flex items-center justify-between">
                    <span>
                      Primary Forgery Flag: <strong>{currentCase.keyTamperingReasons[0]}</strong>
                    </span>
                    <span className="text-[10px] text-rose-700 font-bold px-1.5 py-0.2 rounded bg-rose-100 border border-rose-300">TAMPERED</span>
                  </div>
                )}
              </div>

              {/* Statutory Provisions / Legal Grounds */}
              <div className="pt-2">
                <label className="text-[11px] font-bold text-stone-700 block mb-1.5 uppercase">
                  Applicable Statutory Grounds (Indian Penal Code / IT Act):
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {[
                    'Section 468 - Forgery for Purpose of Cheating',
                    'Section 471 - Using as Genuine a Forged Document',
                    'Section 419 - Cheating by Personation',
                    'Section 66D - IT Act (Cheating by Impersonation via Computer)',
                    'Passports Act 1967 - Section 12 (Travel On Forged Booklet)',
                  ].map((sec) => (
                    <button
                      type="button"
                      key={sec}
                      onClick={() => toggleSection(sec)}
                      className={`text-left p-2 rounded-lg border text-[11px] transition-all flex items-center gap-1.5 ${
                        selectedSections.includes(sec)
                          ? 'bg-rose-50 border-rose-500 text-rose-950 font-bold shadow-2xs'
                          : 'bg-white border-[#ded8cb] text-stone-700 hover:bg-[#faf8f3]'
                      }`}
                    >
                      <span
                        className={`w-3.5 h-3.5 rounded flex items-center justify-center text-[10px] border ${
                          selectedSections.includes(sec)
                            ? 'bg-rose-600 border-rose-600 text-white font-bold'
                            : 'border-stone-300'
                        }`}
                      >
                        ✓
                      </span>
                      <span className="truncate">{sec}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {isFlag && (
            <div className="space-y-3">
              <div>
                <label className="text-[11px] font-bold text-stone-700 block mb-1 uppercase">
                  Escalation Department / Target Forensic Cell:
                </label>
                <select
                  value={escalationDepartment}
                  onChange={(e) => setEscalationDepartment(e.target.value)}
                  className="w-full bg-white border border-[#ded8cb] rounded-lg p-2 text-stone-900 text-xs focus:ring-1 focus:ring-amber-500"
                >
                  <option>Central Forensic Science Laboratory (CFSL) - Document Division</option>
                  <option>Bureau of Immigration Senior Duty Superintendent</option>
                  <option>University Verification Special Cell (NAD Tier-2 Desk)</option>
                  <option>UIDAI Fraud Investigation & Biometric Audit Cell</option>
                </select>
              </div>

              <div className="p-3 bg-amber-50 border border-amber-300 rounded-lg text-amber-950 text-[11px] leading-relaxed">
                Subject will be placed in secure detention holding while the physical credential is submitted for chemical substrate, holographic micro-spectroscopy, and secondary biometric acquisition.
              </div>
            </div>
          )}

          {/* Officer Notes Textarea */}
          <div>
            <label className="text-[11px] font-bold text-stone-700 block mb-1 uppercase">
              Screening Officer Justification & Observations:
            </label>
            <textarea
              rows={3}
              value={officerNotes}
              onChange={(e) => setOfficerNotes(e.target.value)}
              placeholder={
                isReject
                  ? 'Enter physical observations, behavioral cues, passenger statement, and confiscation details...'
                  : isFlag
                  ? 'Specify specific anomalies requiring high-magnification stereomicroscopy...'
                  : 'Enter verification clearance notes...'
              }
              className="w-full bg-white border border-[#ded8cb] rounded-lg p-2.5 text-stone-900 text-xs focus:ring-1 focus:ring-blue-600 placeholder:text-stone-400"
            />
          </div>

          {/* Action Order Notice */}
          <div className="p-2.5 rounded-lg bg-[#faf8f3] border border-[#ded8cb] flex items-center justify-between text-stone-600 text-[11px] font-mono">
            <div className="flex items-center gap-2">
              <Lock className="w-3.5 h-3.5 text-stone-500" />
              <span>Signed by: Insp. Rajesh Varma (OFF-84092)</span>
            </div>
            <span className="font-semibold text-emerald-700">Tamper-Proof Audit Hash Logged</span>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-5 py-3 border-t border-[#ded8cb] bg-[#f4efe4] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 text-xs text-stone-800 hover:text-stone-950 bg-white border border-[#ded8cb] hover:bg-stone-100 rounded-lg transition-colors flex items-center gap-1.5 shadow-2xs font-bold"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Docket</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-3 py-1.5 text-xs text-stone-600 hover:text-stone-900 bg-white border border-[#ded8cb] rounded-lg transition-colors font-medium"
            >
              Cancel
            </button>

            <button
              onClick={handleConfirm}
              className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 shadow-xs ${
                isReject
                  ? 'bg-rose-700 hover:bg-rose-800 text-white'
                  : isFlag
                  ? 'bg-amber-600 hover:bg-amber-700 text-white'
                  : 'bg-emerald-700 hover:bg-emerald-800 text-white'
              }`}
            >
              <Stamp className="w-3.5 h-3.5" />
              <span>
                {isReject
                  ? 'Confirm Rejection & Alert Turnstile'
                  : isFlag
                  ? 'Dispatch for Human Review'
                  : 'Confirm Identity Clearance'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
