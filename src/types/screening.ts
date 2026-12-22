export type RiskLevel = 'CRITICAL' | 'WARNING' | 'SAFE';

export type VerificationVerdict = 'REAL' | 'FAKE' | 'SUSPICIOUS';

export type IndianDocType = 
  | 'DEGREE_CERTIFICATE' 
  | 'AADHAAR' 
  | 'PAN_CARD' 
  | 'DRIVING_LICENSE' 
  | 'PASSPORT' 
  | 'CBSE_CERTIFICATE';

export type ScreeningDecision = 'PENDING' | 'APPROVED' | 'FLAGGED' | 'REJECTED';

export type BoundingBoxType = 
  | 'TAMPERED_TEXT' 
  | 'PHOTO_SWAP' 
  | 'COMPRESSION_ARTIFACT' 
  | 'WATERMARK_ANOMALY' 
  | 'FONT_MISMATCH'
  | 'CHECKSUM_ERROR';

export interface BoundingBox {
  id: string;
  x: number; // percentage (0 - 100)
  y: number; // percentage (0 - 100)
  width: number; // percentage (0 - 100)
  height: number; // percentage (0 - 100)
  label: string;
  type: BoundingBoxType;
  severity: 'high' | 'medium' | 'low';
  confidence: number;
  description: string;
}

export interface DigilockerCheck {
  status: 'VERIFIED' | 'REVOKED' | 'NOT_FOUND' | 'TAMPERED';
  statusText: string;
  issuerAuthority: string;
  docType: string;
  docUid: string;
  digilockerTxId: string;
  queryTimestamp: string;
  signatureVerified: boolean;
  hashMatch: boolean;
  rawPayloadSnippet: string;
}

export interface OcrFieldComparison {
  field: string;
  extractedValue: string;
  expectedValue: string;
  status: 'MATCH' | 'MISMATCH' | 'INVALID_FORMAT';
  levenshteinDistance?: number;
  note?: string;
}

export interface FacialComparisonData {
  matchPercentage: number;
  cosineSimilarity: number;
  landmarkAlignmentScore: number;
  fiswgGuidelinePass: boolean;
  livenessDetected: boolean;
  antiSpoofingConfidence: number;
  documentPortraitUrl: string;
  liveSubjectUrl: string;
  findings: string;
}

export interface ScreeningCase {
  id: string;
  caseNumber: string;
  subjectName: string;
  claimedIdNumber: string;
  documentType: IndianDocType;
  documentTitle: string;
  checkpointLocation: string;
  screeningTimestamp: string;
  riskLevel: RiskLevel;
  verdict: VerificationVerdict; // REAL vs FAKE vs SUSPICIOUS
  overallConfidenceScore: number; // 0 - 100
  trustVerdict: string;
  
  // Tampering & Visuals
  documentImageUrl?: string;
  documentSvgType?: 'degree' | 'aadhaar' | 'pan' | 'dl' | 'passport';
  boundingBoxes: BoundingBox[];
  elaHeatmapHighlights: { x: number; y: number; radius: number; intensity: number }[];
  keyTamperingReasons: string[]; // Clear concise bullet points
  
  // Live Biometrics
  liveCaptureUrl?: string;
  facialData: FacialComparisonData;

  // Government Databases
  digilocker: DigilockerCheck;
  ocrValidation: {
    fields: OcrFieldComparison[];
  };
  
  // Officer Action & Record
  decision: ScreeningDecision;
  officerNotes?: string;
  decisionTimestamp?: string;
  decisionBy?: string;
  investigationDocketId?: string;
}

export interface DbRecord {
  id: string;
  recordNumber: string;
  candidateName: string;
  documentType: IndianDocType;
  documentTitle: string;
  documentNumber: string;
  issuerAuthority: string;
  verdict: VerificationVerdict;
  integrityScore: number;
  digilockerStatus: 'VERIFIED' | 'NOT_FOUND' | 'TAMPERED';
  faceMatchScore: number;
  tamperingCount: number;
  tamperingReasons: string[];
  scannedAt: string;
  officerName: string;
  checkpoint: string;
  decision: ScreeningDecision;
  officerNotes?: string;
  caseRefId: string;
}

export interface OfficerProfile {
  name: string;
  badgeId: string;
  rank: string;
  department: string;
  currentCheckpoint: string;
  shiftDuration: string;
}
