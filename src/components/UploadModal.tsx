import React, { useState, useRef } from 'react';
import { ScreeningCase, IndianDocType } from '../types/screening';
import { Upload, X, FileText, CheckCircle2, ShieldAlert, Sparkles, Image as ImageIcon, Award, CreditCard, Car } from 'lucide-react';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddCase: (newCase: ScreeningCase) => void;
}

export const UploadModal: React.FC<UploadModalProps> = ({ isOpen, onClose, onAddCase }) => {
  const [docType, setDocType] = useState<IndianDocType>('DEGREE_CERTIFICATE');
  const [subjectName, setSubjectName] = useState<string>('Suresh Kumar M.');
  const [idNumber, setIdNumber] = useState<string>('AU-CS-2022-44102');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [testOutcome, setTestOutcome] = useState<'FAKE' | 'REAL'>('FAKE');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleStartScreening = () => {
    setIsProcessing(true);
    setTimeout(() => {
      const isSuspect = testOutcome === 'FAKE';
      const newCase: ScreeningCase = {
        id: `case-custom-${Date.now()}`,
        caseNumber: `ALTIUS-IN-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        subjectName: subjectName.trim() || 'Suresh Kumar M.',
        claimedIdNumber: idNumber.trim() || 'AU-CS-2022-44102',
        documentType: docType,
        documentTitle:
          docType === 'DEGREE_CERTIFICATE'
            ? 'Anna University Chennai - Degree Certificate'
            : docType === 'AADHAAR'
            ? 'Government of India - National Aadhaar Card'
            : docType === 'PAN_CARD'
            ? 'Income Tax Department - Permanent Account Number (PAN)'
            : docType === 'DRIVING_LICENSE'
            ? 'State Transport Department - Smart Card Driving License'
            : 'Republic of India - Passport',
        checkpointLocation: 'Chennai Secretariat Document Audit Cell (TN GovTech)',
        screeningTimestamp: new Date().toLocaleString('en-IN') + ' IST',
        riskLevel: isSuspect ? 'CRITICAL' : 'SAFE',
        verdict: isSuspect ? 'FAKE' : 'REAL',
        overallConfidenceScore: isSuspect ? 26 : 98,
        trustVerdict: isSuspect ? 'FAKE / FORGED CERTIFICATE DETECTED' : 'REAL & VERIFIED GENUINE',
        documentImageUrl: previewUrl || '',
        documentSvgType:
          docType === 'DEGREE_CERTIFICATE'
            ? 'degree'
            : docType === 'AADHAAR'
            ? 'aadhaar'
            : docType === 'PAN_CARD'
            ? 'pan'
            : docType === 'DRIVING_LICENSE'
            ? 'dl'
            : 'passport',
        keyTamperingReasons: isSuspect
          ? [
              'Record not found in DigiLocker / University National Academic Depository (NAD)',
              'Font baseline anomaly and synthetic seal vector phase distortion'
            ]
          : [
              'DigiLocker central record cryptographically verified',
              'Zero image tampering or pixel compression artifacts'
            ],
        boundingBoxes: isSuspect
          ? [
              {
                id: 'custom-box-1',
                x: 25,
                y: 35,
                width: 45,
                height: 18,
                label: 'Suspected Alteration Zone',
                type: 'TAMPERED_TEXT',
                severity: 'high',
                confidence: 93.4,
                description: 'Micro-font baseline offset detected. Inconsistent rasterization.'
              }
            ]
          : [],
        elaHeatmapHighlights: isSuspect ? [{ x: 45, y: 44, radius: 45, intensity: 0.9 }] : [],
        facialData: {
          matchPercentage: isSuspect ? 41.5 : 97.2,
          cosineSimilarity: isSuspect ? 0.415 : 0.972,
          landmarkAlignmentScore: isSuspect ? 44.8 : 98.0,
          fiswgGuidelinePass: !isSuspect,
          livenessDetected: true,
          antiSpoofingConfidence: 98.4,
          documentPortraitUrl: '',
          liveSubjectUrl: '',
          findings: isSuspect ? 'Facial vector mismatch with credential holder.' : 'Biometric match verified.'
        },
        digilocker: {
          status: isSuspect ? 'NOT_FOUND' : 'VERIFIED',
          statusText: isSuspect
            ? 'Record Not Found in Official Registry (Status 404)'
            : 'Active Central Record Verified & Cryptographically Signed',
          issuerAuthority:
            docType === 'DEGREE_CERTIFICATE'
              ? 'Anna University / NAD'
              : docType === 'AADHAAR'
              ? 'UIDAI'
              : docType === 'PAN_CARD'
              ? 'Income Tax Dept / NSDL'
              : docType === 'DRIVING_LICENSE'
              ? 'MoRTH Sarathi'
              : 'Ministry of External Affairs',
          docType: 'Official Government Credential',
          docUid: idNumber,
          digilockerTxId: `DL-CUSTOM-${Date.now()}`,
          queryTimestamp: new Date().toISOString(),
          signatureVerified: !isSuspect,
          hashMatch: !isSuspect,
          rawPayloadSnippet: '{}'
        },
        ocrValidation: {
          fields: [
            {
              field: 'Document Number',
              extractedValue: idNumber,
              expectedValue: idNumber,
              status: 'MATCH'
            }
          ]
        },
        decision: 'PENDING'
      };

      setIsProcessing(false);
      onAddCase(newCase);
      onClose();
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-[#fcfbf8] border border-[#ded8cb] rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl animate-in zoom-in-95 duration-150 flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#ded8cb] flex items-center justify-between bg-[#f4efe4]">
          <div className="flex items-center gap-2">
            <Upload className="w-5 h-5 text-blue-700" />
            <h3 className="font-bold text-stone-900 text-sm">
              Upload Indian Document for AI Screening
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-stone-500 hover:text-stone-900 hover:bg-stone-200/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4 text-xs">
          {/* Document Type Selector */}
          <div>
            <label className="text-stone-700 font-bold mb-1.5 block">
              Indian Document / Certificate Type:
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setDocType('DEGREE_CERTIFICATE')}
                className={`p-2.5 rounded-lg border text-left flex items-center gap-2 transition-all ${
                  docType === 'DEGREE_CERTIFICATE'
                    ? 'bg-blue-50 border-blue-600 text-blue-900 font-bold ring-1 ring-blue-600/30'
                    : 'bg-white border-[#ded8cb] text-stone-700 hover:bg-[#faf8f3]'
                }`}
              >
                <Award className="w-4 h-4 text-amber-600 shrink-0" />
                <span className="font-medium text-[11px]">Degree / Marksheet</span>
              </button>

              <button
                type="button"
                onClick={() => setDocType('AADHAAR')}
                className={`p-2.5 rounded-lg border text-left flex items-center gap-2 transition-all ${
                  docType === 'AADHAAR'
                    ? 'bg-blue-50 border-blue-600 text-blue-900 font-bold ring-1 ring-blue-600/30'
                    : 'bg-white border-[#ded8cb] text-stone-700 hover:bg-[#faf8f3]'
                }`}
              >
                <FileText className="w-4 h-4 text-blue-700 shrink-0" />
                <span className="font-medium text-[11px]">Aadhaar Card (UIDAI)</span>
              </button>

              <button
                type="button"
                onClick={() => setDocType('PAN_CARD')}
                className={`p-2.5 rounded-lg border text-left flex items-center gap-2 transition-all ${
                  docType === 'PAN_CARD'
                    ? 'bg-blue-50 border-blue-600 text-blue-900 font-bold ring-1 ring-blue-600/30'
                    : 'bg-white border-[#ded8cb] text-stone-700 hover:bg-[#faf8f3]'
                }`}
              >
                <CreditCard className="w-4 h-4 text-indigo-600 shrink-0" />
                <span className="font-medium text-[11px]">PAN Card (ITD)</span>
              </button>

              <button
                type="button"
                onClick={() => setDocType('DRIVING_LICENSE')}
                className={`p-2.5 rounded-lg border text-left flex items-center gap-2 transition-all ${
                  docType === 'DRIVING_LICENSE'
                    ? 'bg-blue-50 border-blue-600 text-blue-900 font-bold ring-1 ring-blue-600/30'
                    : 'bg-white border-[#ded8cb] text-stone-700 hover:bg-[#faf8f3]'
                }`}
              >
                <Car className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="font-medium text-[11px]">Driving License (DL)</span>
              </button>
            </div>
          </div>

          {/* Form fields */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-stone-600 block mb-1 font-medium">Candidate / Citizen Name:</label>
              <input
                type="text"
                value={subjectName}
                onChange={(e) => setSubjectName(e.target.value)}
                className="w-full bg-white border border-[#ded8cb] rounded-lg px-3 py-2 text-stone-900 focus:outline-none focus:border-blue-600 text-xs shadow-2xs"
              />
            </div>
            <div>
              <label className="text-stone-600 block mb-1 font-medium">Roll / ID Number:</label>
              <input
                type="text"
                value={idNumber}
                onChange={(e) => setIdNumber(e.target.value)}
                className="w-full bg-white border border-[#ded8cb] rounded-lg px-3 py-2 text-stone-900 focus:outline-none focus:border-blue-600 text-xs font-mono shadow-2xs"
              />
            </div>
          </div>

          {/* Simulated Outcome for testing */}
          <div>
            <label className="text-stone-600 block mb-1 font-medium">Simulate Forensic Test Result:</label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setTestOutcome('FAKE')}
                className={`flex-1 py-2 rounded-lg text-xs font-bold border transition-all ${
                  testOutcome === 'FAKE'
                    ? 'bg-rose-50 border-rose-400 text-rose-800 shadow-2xs'
                    : 'bg-white border-[#ded8cb] text-stone-600 hover:bg-stone-50'
                }`}
              >
                🔴 Fake / Forged (Detect Tampering)
              </button>
              <button
                type="button"
                onClick={() => setTestOutcome('REAL')}
                className={`flex-1 py-2 rounded-lg text-xs font-bold border transition-all ${
                  testOutcome === 'REAL'
                    ? 'bg-emerald-50 border-emerald-400 text-emerald-800 shadow-2xs'
                    : 'bg-white border-[#ded8cb] text-stone-600 hover:bg-stone-50'
                }`}
              >
                🟢 Real / Genuine (Passed)
              </button>
            </div>
          </div>

          {/* File Upload Zone */}
          <div
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-[#ded8cb] hover:border-blue-500 rounded-xl p-6 text-center cursor-pointer bg-white hover:bg-[#faf8f3] transition-all shadow-2xs"
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*,.pdf"
              className="hidden"
            />
            {previewUrl ? (
              <div className="flex items-center justify-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span className="text-stone-900 font-semibold">Document image attached</span>
              </div>
            ) : (
              <div className="space-y-1">
                <Upload className="w-6 h-6 mx-auto text-stone-400" />
                <div className="font-bold text-stone-700">Click or Drag & Drop document scan</div>
                <div className="text-[10px] text-stone-500">Supports JPG, PNG, PDF up to 25MB</div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-[#ded8cb] bg-[#f4efe4] flex items-center justify-end gap-2.5">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-stone-600 hover:text-stone-900 text-xs font-semibold"
          >
            Cancel
          </button>
          <button
            onClick={handleStartScreening}
            disabled={isProcessing}
            className="px-5 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs disabled:opacity-50"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isProcessing ? 'Analyzing Document...' : 'Ingest & Verify'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
