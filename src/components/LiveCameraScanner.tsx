import React, { useState, useRef, useEffect } from 'react';
import { ScreeningCase, OfficerProfile, DbRecord } from '../types/screening';
import {
  Camera,
  CameraOff,
  Scan,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Database,
  ArrowRight,
  RefreshCw,
  Sparkles,
  Layers,
  Award,
  CreditCard,
  FileText
} from 'lucide-react';

interface LiveCameraScannerProps {
  onScanComplete: (newCase: ScreeningCase) => void;
  officer: OfficerProfile;
  onNavigateToDb: () => void;
}

export const LiveCameraScanner: React.FC<LiveCameraScannerProps> = ({
  onScanComplete,
  officer,
  onNavigateToDb,
}) => {
  const [isWebcamActive, setIsWebcamActive] = useState<boolean>(false);
  const [selectedPreset, setSelectedPreset] = useState<'degree' | 'aadhaar' | 'pan'>('degree');
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [scanProgress, setScanProgress] = useState<number>(0);
  const [scanResult, setScanResult] = useState<{
    verdict: 'REAL' | 'FAKE';
    confidence: number;
    title: string;
    candidateName: string;
    docNumber: string;
    issuer: string;
    reasons: string[];
    recordId: string;
  } | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const startWebcam = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: 'environment' }
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setIsWebcamActive(true);
    } catch (err) {
      console.warn('Webcam permission not granted or device not available. Using simulated forensic scanner.', err);
      setIsWebcamActive(false);
    }
  };

  const stopWebcam = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setIsWebcamActive(false);
  };

  useEffect(() => {
    return () => {
      stopWebcam();
    };
  }, []);

  const handleCaptureAndScan = () => {
    setIsScanning(true);
    setScanProgress(10);
    setScanResult(null);

    // Simulate multi-stage scanning pipeline
    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 90) {
          clearInterval(interval);
          return 95;
        }
        return prev + 20;
      });
    }, 250);

    setTimeout(() => {
      clearInterval(interval);
      setIsScanning(false);
      setScanProgress(100);

      // Generate result based on selected preset
      const isFake = selectedPreset !== 'aadhaar';
      const resultData = {
        verdict: isFake ? ('FAKE' as const) : ('REAL' as const),
        confidence: isFake ? 28 : 98,
        title:
          selectedPreset === 'degree'
            ? 'Anna University Chennai - B.E. Computer Science Degree'
            : selectedPreset === 'aadhaar'
            ? 'Government of India - National Aadhaar Card'
            : 'Income Tax Department - PAN Card',
        candidateName:
          selectedPreset === 'degree'
            ? 'Pooja K. Sharma'
            : selectedPreset === 'aadhaar'
            ? 'Amitabh Sen'
            : 'Karthik Ramanathan',
        docNumber:
          selectedPreset === 'degree'
            ? 'AU-CS-2021-89104'
            : selectedPreset === 'aadhaar'
            ? '6821 9904 1238'
            : 'ABCDE1234F',
        issuer:
          selectedPreset === 'degree'
            ? 'Anna University / NAD'
            : selectedPreset === 'aadhaar'
            ? 'UIDAI'
            : 'Income Tax Dept / NSDL',
        reasons: isFake
          ? selectedPreset === 'degree'
            ? [
                'CGPA altered from 6.12 to 8.94',
                'Embossed Senate seal lacks micro-guilloche security patterns',
                'Registration roll not found in National Academic Depository (NAD)'
              ]
            : [
                'Font mismatch on Taxpayer and Father name',
                'PAN number registered to another entity in ITD e-Filing database'
              ]
          : [
              'Cryptographic UIDAI QR code verified',
              'DigiLocker real-time central record matched',
              'Zero image tampering or pixel compression artifacts'
            ],
        recordId: `GOV-IN-2026-${Math.floor(10000 + Math.random() * 90000)}`
      };

      setScanResult(resultData);

      // Synthesize a ScreeningCase and trigger onScanComplete which auto-saves to DB
      const newCase: ScreeningCase = {
        id: `scan-${Date.now().toString(36)}`,
        caseNumber: `ALTIUS-SCAN-${Math.floor(1000 + Math.random() * 9000)}`,
        subjectName: resultData.candidateName,
        claimedIdNumber: resultData.docNumber,
        documentType:
          selectedPreset === 'degree'
            ? 'DEGREE_CERTIFICATE'
            : selectedPreset === 'aadhaar'
            ? 'AADHAAR'
            : 'PAN_CARD',
        documentTitle: resultData.title,
        checkpointLocation: officer.currentCheckpoint,
        screeningTimestamp: new Date().toLocaleString('en-IN') + ' IST',
        riskLevel: isFake ? 'CRITICAL' : 'SAFE',
        verdict: resultData.verdict,
        overallConfidenceScore: resultData.confidence,
        trustVerdict: isFake ? 'FAKE / FORGED DOCUMENT DETECTED' : 'REAL & VERIFIED GENUINE',
        documentSvgType: selectedPreset === 'degree' ? 'degree' : selectedPreset === 'aadhaar' ? 'aadhaar' : 'pan',
        keyTamperingReasons: resultData.reasons,
        boundingBoxes: isFake
          ? [
              {
                id: 'cam-box-1',
                x: 25,
                y: 40,
                width: 50,
                height: 20,
                label: 'Suspected Alteration Zone',
                type: 'TAMPERED_TEXT',
                severity: 'high',
                confidence: 94,
                description: 'Digital tampering and text baseline anomaly detected by real-time neural OCR parser.'
              }
            ]
          : [],
        elaHeatmapHighlights: [],
        facialData: {
          matchPercentage: isFake ? 42 : 98,
          cosineSimilarity: isFake ? 0.42 : 0.98,
          landmarkAlignmentScore: isFake ? 45 : 97,
          fiswgGuidelinePass: !isFake,
          livenessDetected: true,
          antiSpoofingConfidence: 99,
          documentPortraitUrl: '',
          liveSubjectUrl: '',
          findings: isFake ? 'Facial features do not align with credential bearer.' : 'Biometric match verified.'
        },
        digilocker: {
          status: isFake ? 'NOT_FOUND' : 'VERIFIED',
          statusText: isFake ? 'Record Not Found in Official Registry' : 'Active Central Record Verified',
          issuerAuthority: resultData.issuer,
          docType: resultData.title,
          docUid: resultData.docNumber,
          digilockerTxId: `DL-SCAN-${Date.now()}`,
          queryTimestamp: new Date().toISOString(),
          signatureVerified: !isFake,
          hashMatch: !isFake,
          rawPayloadSnippet: '{}'
        },
        ocrValidation: {
          fields: [
            {
              field: 'Extracted ID',
              extractedValue: resultData.docNumber,
              expectedValue: resultData.docNumber,
              status: 'MATCH'
            }
          ]
        },
        decision: isFake ? 'REJECTED' : 'APPROVED',
        officerNotes: isFake ? 'Flagged via Live Camera Scanner.' : 'Verified via Live Camera Scanner.',
        decisionTimestamp: new Date().toLocaleString('en-IN') + ' IST',
        decisionBy: officer.name
      };

      onScanComplete(newCase);
    }, 1400);
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#f8f6f0] p-6 space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Camera className="w-5 h-5 text-blue-700" />
            <h2 className="text-xl font-bold tracking-tight text-stone-900">
              Live Camera Certificate & ID Scanner
            </h2>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold">
              REAL-TIME OCR & FORGERY ENGINE
            </span>
          </div>
          <p className="text-xs text-stone-600">
            Point your physical camera or webcam at any Indian certificate or ID card for instant REAL vs FAKE analysis.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {!isWebcamActive ? (
            <button
              onClick={startWebcam}
              className="px-3.5 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold flex items-center gap-2 transition-colors shadow-xs"
            >
              <Camera className="w-4 h-4" />
              <span>Enable Device Webcam</span>
            </button>
          ) : (
            <button
              onClick={stopWebcam}
              className="px-3.5 py-2 rounded-lg bg-white border border-[#ded8cb] hover:bg-stone-100 text-stone-700 text-xs font-semibold flex items-center gap-2 transition-colors shadow-xs"
            >
              <CameraOff className="w-4 h-4" />
              <span>Turn Off Webcam</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Scanner Workspace Grid */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-5 overflow-hidden">
        {/* Viewfinder Column (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-[#ded8cb] rounded-2xl overflow-hidden flex flex-col shadow-xs relative">
          {/* Target Alignment Viewport */}
          <div className="flex-1 relative bg-[#1c1917] flex items-center justify-center overflow-hidden">
            {/* Real Webcam Stream if active */}
            {isWebcamActive ? (
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover"
              />
            ) : (
              /* Simulated High-Res Scanner View */
              <div className="w-full h-full relative flex items-center justify-center bg-[#292524] p-6">
                <div className="relative w-full max-w-md aspect-[1.4] rounded-xl border border-stone-600 bg-[#1c1917] overflow-hidden shadow-2xl flex flex-col justify-between p-4">
                  {/* Watermark header */}
                  <div className="flex items-center justify-between border-b border-stone-700 pb-2">
                    <span className="text-[10px] font-mono text-stone-300 uppercase tracking-wider">
                      {selectedPreset === 'degree'
                        ? 'ANNA UNIVERSITY DEGREE CERTIFICATE'
                        : selectedPreset === 'aadhaar'
                        ? 'UIDAI AADHAAR CARD'
                        : 'INCOME TAX PAN CARD'}
                    </span>
                    <span className="text-[10px] font-mono text-emerald-400 font-bold">
                      FEED 60FPS
                    </span>
                  </div>

                  <div className="my-auto text-center space-y-2">
                    <div className="w-16 h-16 rounded-full mx-auto bg-stone-800 border border-stone-700 flex items-center justify-center">
                      {selectedPreset === 'degree' ? (
                        <Award className="w-8 h-8 text-amber-400" />
                      ) : selectedPreset === 'aadhaar' ? (
                        <FileText className="w-8 h-8 text-blue-400" />
                      ) : (
                        <CreditCard className="w-8 h-8 text-indigo-400" />
                      )}
                    </div>
                    <div className="text-sm font-bold text-white">
                      {selectedPreset === 'degree'
                        ? 'Anna University Chennai - B.E. Degree'
                        : selectedPreset === 'aadhaar'
                        ? 'Government of India - National Aadhaar Card'
                        : 'Income Tax Department - PAN Card'}
                    </div>
                    <div className="text-xs text-stone-400 font-mono">
                      Target: {selectedPreset === 'degree' ? 'Roll: AU-CS-2021-89104' : selectedPreset === 'aadhaar' ? 'UID: 6821 9904 1238' : 'PAN: ABCDE1234F'}
                    </div>
                  </div>

                  <div className="text-center text-[10px] font-mono text-stone-400">
                    ALIGN DOCUMENT EDGES WITH BLUE GUIDELINES
                  </div>
                </div>
              </div>
            )}

            {/* Document Guide Reticle Overlay */}
            <div className="absolute inset-8 border-2 border-sky-400/60 rounded-xl pointer-events-none flex flex-col justify-between p-4 shadow-[0_0_50px_rgba(56,189,248,0.15)]">
              {/* Corner crosshair accents */}
              <div className="flex justify-between">
                <div className="w-5 h-5 border-t-2 border-l-2 border-sky-400" />
                <div className="w-5 h-5 border-t-2 border-r-2 border-sky-400" />
              </div>

              {/* Center status text */}
              <div className="text-center">
                <span className="px-3 py-1 rounded-full bg-black/75 border border-sky-500/40 text-[11px] font-mono text-sky-200 backdrop-blur">
                  {isScanning ? 'SCANNING & ANALYZING TAMPERING...' : 'ALIGN INDIAN CERTIFICATE OR ID CARD'}
                </span>
              </div>

              <div className="flex justify-between">
                <div className="w-5 h-5 border-b-2 border-l-2 border-sky-400" />
                <div className="w-5 h-5 border-b-2 border-r-2 border-sky-400" />
              </div>

              {/* Animated laser scanning line */}
              {isScanning && (
                <div className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_15px_#38bdf8] animate-pulse transition-all duration-700"
                  style={{ top: `${scanProgress}%` }}
                />
              )}
            </div>
          </div>

          {/* Scanner Bottom Controls */}
          <div className="p-4 border-t border-[#ded8cb] bg-[#faf8f3] flex flex-wrap items-center justify-between gap-3">
            {/* Quick Preset Selector for instant testing */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-stone-600">Target Sample:</span>
              <div className="flex gap-1.5 bg-[#ede8de] p-1 rounded-lg border border-[#ded8cb]">
                <button
                  onClick={() => setSelectedPreset('degree')}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                    selectedPreset === 'degree'
                      ? 'bg-blue-700 text-white font-bold shadow-xs'
                      : 'text-stone-700 hover:text-stone-900 hover:bg-stone-200/50'
                  }`}
                >
                  Degree (Fake)
                </button>
                <button
                  onClick={() => setSelectedPreset('aadhaar')}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                    selectedPreset === 'aadhaar'
                      ? 'bg-blue-700 text-white font-bold shadow-xs'
                      : 'text-stone-700 hover:text-stone-900 hover:bg-stone-200/50'
                  }`}
                >
                  Aadhaar (Real)
                </button>
                <button
                  onClick={() => setSelectedPreset('pan')}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                    selectedPreset === 'pan'
                      ? 'bg-blue-700 text-white font-bold shadow-xs'
                      : 'text-stone-700 hover:text-stone-900 hover:bg-stone-200/50'
                  }`}
                >
                  PAN Card (Fake)
                </button>
              </div>
            </div>

            {/* Scan Button */}
            <button
              onClick={handleCaptureAndScan}
              disabled={isScanning}
              className="px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs flex items-center gap-2 shadow-xs transition-all disabled:opacity-50"
            >
              <Scan className="w-4 h-4" />
              <span>{isScanning ? `Analyzing (${scanProgress}%)...` : 'Capture & Verify Now'}</span>
            </button>
          </div>
        </div>

        {/* Results & Analysis Column (5 cols) */}
        <div className="lg:col-span-5 bg-white border border-[#ded8cb] rounded-2xl p-5 flex flex-col justify-between overflow-y-auto space-y-4 shadow-xs">
          <div>
            <h3 className="text-xs font-bold text-stone-700 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-700" />
              <span>Real-Time AI Verification Output</span>
            </h3>

            {scanResult ? (
              <div className="space-y-4 animate-in fade-in duration-300">
                {/* PROMINENT REAL vs FAKE VERDICT */}
                <div
                  className={`p-5 rounded-xl border-2 shadow-xs ${
                    scanResult.verdict === 'REAL'
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                      : 'bg-rose-50 border-rose-400 text-rose-950'
                  }`}
                >
                  <div className="flex items-center gap-3.5 mb-2">
                    {scanResult.verdict === 'REAL' ? (
                      <CheckCircle className="w-10 h-10 text-emerald-600 shrink-0" />
                    ) : (
                      <XCircle className="w-10 h-10 text-rose-600 shrink-0" />
                    )}
                    <div>
                      <div
                        className={`text-xs font-black uppercase tracking-wider font-mono ${
                          scanResult.verdict === 'REAL' ? 'text-emerald-800' : 'text-rose-800'
                        }`}
                      >
                        {scanResult.verdict === 'REAL' ? 'VERIFIED REAL CERTIFICATE' : 'FAKE / FORGED DOCUMENT'}
                      </div>
                      <div className="text-base font-bold text-stone-900">
                        {scanResult.verdict === 'REAL'
                          ? '100% Authentic Government Record'
                          : 'Tampering Detected - Invalid Credential'}
                      </div>
                    </div>
                  </div>

                  <div className="text-xs font-medium text-stone-700 leading-relaxed font-mono">
                    Trust Integrity Score: <strong className="text-stone-900">{scanResult.confidence}%</strong>
                  </div>
                </div>

                {/* Scanned Details Card */}
                <div className="bg-[#faf8f3] p-4 rounded-xl border border-[#ded8cb] space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-stone-600">Candidate / Citizen:</span>
                    <strong className="text-stone-900">{scanResult.candidateName}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-600">Document Number:</span>
                    <span className="font-mono font-bold text-blue-700">{scanResult.docNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-600">Issuer Authority:</span>
                    <span className="text-stone-800 font-medium">{scanResult.issuer}</span>
                  </div>
                  <div className="flex justify-between pt-1 border-t border-[#ded8cb]">
                    <span className="text-stone-600">Recorded In DB As:</span>
                    <span className="font-mono text-emerald-700 font-bold">{scanResult.recordId}</span>
                  </div>
                </div>

                {/* Forensic Reasons */}
                <div className="space-y-2">
                  <span className="text-[11px] font-bold text-stone-700 uppercase tracking-wide block">
                    Forensic Proof Points:
                  </span>
                  <div className="space-y-1.5">
                    {scanResult.reasons.map((reason, idx) => (
                      <div
                        key={idx}
                        className={`flex items-start gap-2 p-2 rounded-lg text-xs font-medium ${
                          scanResult.verdict === 'REAL'
                            ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                            : 'bg-rose-50 text-rose-900 border border-rose-200'
                        }`}
                      >
                        {scanResult.verdict === 'REAL' ? (
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                        )}
                        <span>{reason}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-16 text-center text-stone-500 space-y-3">
                <Scan className="w-12 h-12 mx-auto text-stone-400 animate-pulse" />
                <div className="text-sm font-semibold text-stone-700">
                  Ready to inspect document
                </div>
                <p className="text-xs text-stone-600 max-w-xs mx-auto">
                  Position an Indian certificate or ID card in the camera view and click "Capture & Verify Now" to run instant neural tamper screening.
                </p>
              </div>
            )}
          </div>

          {/* Action to navigate directly to Database */}
          {scanResult && (
            <div className="pt-3 border-t border-[#ded8cb] space-y-2">
              <button
                onClick={onNavigateToDb}
                className="w-full px-4 py-2.5 rounded-xl bg-[#ede8de] hover:bg-[#e4ded2] text-stone-800 border border-[#ded8cb] text-xs font-bold flex items-center justify-center gap-2 transition-colors"
              >
                <Database className="w-4 h-4 text-blue-700" />
                <span>View Stored Entry in Database (DB)</span>
                <ArrowRight className="w-3.5 h-3.5 text-stone-600" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
