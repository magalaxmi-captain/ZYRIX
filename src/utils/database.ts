import { DbRecord, ScreeningCase, OfficerProfile } from '../types/screening';

const DB_STORAGE_KEY = 'altius_government_db_records_v1';

export const INITIAL_DB_RECORDS: DbRecord[] = [
  {
    id: 'rec-001',
    recordNumber: 'GOV-IN-2026-89104',
    candidateName: 'Pooja K. Sharma',
    documentType: 'DEGREE_CERTIFICATE',
    documentTitle: 'Anna University Chennai - B.E. Computer Science Degree',
    documentNumber: 'AU-CS-2021-89104',
    issuerAuthority: 'Anna University / National Academic Depository (NAD)',
    verdict: 'FAKE',
    integrityScore: 24,
    digilockerStatus: 'NOT_FOUND',
    faceMatchScore: 91,
    tamperingCount: 3,
    tamperingReasons: [
      'CGPA altered from 6.12 to 8.94 with micro-font baseline distortion',
      'Counterfeit university Senate seal lacking micro-guilloche security pattern',
      'Roll number AU-CS-2021-89104 not found in DigiLocker / NAD central records'
    ],
    scannedAt: '2026-09-26 11:15:02 IST',
    officerName: 'Insp. Rajesh Varma',
    checkpoint: 'Chennai Secretariat Document Audit Cell',
    decision: 'REJECTED',
    officerNotes: 'Syndicate counterfeit diploma detected. Forwarded to Higher Education Vigilance wing.',
    caseRefId: 'case-4401',
  },
  {
    id: 'rec-002',
    recordNumber: 'GOV-IN-2026-33921',
    candidateName: 'Amitabh Sen',
    documentType: 'AADHAAR',
    documentTitle: 'Government of India - National Identity Card (Aadhaar)',
    documentNumber: '6821 9904 1238',
    issuerAuthority: 'Unique Identification Authority of India (UIDAI)',
    verdict: 'REAL',
    integrityScore: 96,
    digilockerStatus: 'VERIFIED',
    faceMatchScore: 98,
    tamperingCount: 0,
    tamperingReasons: [],
    scannedAt: '2026-09-26 10:45:11 IST',
    officerName: 'Insp. Rajesh Varma',
    checkpoint: 'Terminal 3 - Counter B04 (IGI Airport, New Delhi)',
    decision: 'APPROVED',
    officerNotes: 'UIDAI offline cryptographic signature matched. Live biometric check passed.',
    caseRefId: 'case-7734',
  },
  {
    id: 'rec-003',
    recordNumber: 'GOV-IN-2026-91820',
    candidateName: 'Vikram S. Rathore',
    documentType: 'PASSPORT',
    documentTitle: 'Republic of India - Regular Passport (Type P)',
    documentNumber: 'P8921045',
    issuerAuthority: 'Ministry of External Affairs - Passport Seva Kendra',
    verdict: 'FAKE',
    integrityScore: 35,
    digilockerStatus: 'TAMPERED',
    faceMatchScore: 38,
    tamperingCount: 3,
    tamperingReasons: [
      'Photo swap detected: Gradient discontinuity along portrait boundary',
      'Year of birth altered from 1994 to 1988',
      'ICAO Doc 9303 MRZ Check Digit invalid in Line 2'
    ],
    scannedAt: '2026-09-26 10:20:18 IST',
    officerName: 'Insp. Rajesh Varma',
    checkpoint: 'Terminal 3 - Counter B04 (IGI Airport, New Delhi)',
    decision: 'REJECTED',
    officerNotes: 'Stolen booklet series. Intercepted by immigration bureau.',
    caseRefId: 'case-9182',
  },
  {
    id: 'rec-004',
    recordNumber: 'GOV-IN-2026-72419',
    candidateName: 'Karthik Ramanathan',
    documentType: 'PAN_CARD',
    documentTitle: 'Income Tax Department - Permanent Account Number (PAN)',
    documentNumber: 'ABCDE1234F',
    issuerAuthority: 'Income Tax Department / NSDL',
    verdict: 'FAKE',
    integrityScore: 31,
    digilockerStatus: 'NOT_FOUND',
    faceMatchScore: 45,
    tamperingCount: 2,
    tamperingReasons: [
      'Father Name and DOB font rasterization does not match official NSDL layout',
      'PAN number ABCDE1234F registered to different taxpayer in Income Tax e-Filing database'
    ],
    scannedAt: '2026-09-26 09:30:44 IST',
    officerName: 'Insp. Rajesh Varma',
    checkpoint: 'Chennai Secretariat Document Audit Cell',
    decision: 'REJECTED',
    officerNotes: 'Fabricated plastic PVC card with cloned QR code.',
    caseRefId: 'case-pan-fake',
  },
  {
    id: 'rec-005',
    recordNumber: 'GOV-IN-2026-55102',
    candidateName: 'Kavitha Narayanan',
    documentType: 'DRIVING_LICENSE',
    documentTitle: 'Transport Department Tamil Nadu - Smart Card Driving License',
    documentNumber: 'TN-01-2019004291',
    issuerAuthority: 'Ministry of Road Transport and Highways (MoRTH / Sarathi)',
    verdict: 'REAL',
    integrityScore: 97,
    digilockerStatus: 'VERIFIED',
    faceMatchScore: 96,
    tamperingCount: 0,
    tamperingReasons: [],
    scannedAt: '2026-09-26 08:45:20 IST',
    officerName: 'Insp. Rajesh Varma',
    checkpoint: 'Chennai Secretariat Document Audit Cell',
    decision: 'APPROVED',
    officerNotes: 'Parivahan Sarathi national database confirmed. Smart chip public key authentic.',
    caseRefId: 'case-dl-real',
  }
];

export function getStoredDbRecords(): DbRecord[] {
  try {
    const raw = localStorage.getItem(DB_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(INITIAL_DB_RECORDS));
      return INITIAL_DB_RECORDS;
    }
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error loading DB records from localStorage', err);
    return INITIAL_DB_RECORDS;
  }
}

export function saveDbRecords(records: DbRecord[]): void {
  try {
    localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(records));
  } catch (err) {
    console.error('Error saving DB records to localStorage', err);
  }
}

export function addScanToDatabase(caseData: ScreeningCase, officer: OfficerProfile): DbRecord {
  const currentRecords = getStoredDbRecords();
  
  const newRecord: DbRecord = {
    id: `rec-${Date.now().toString(36)}`,
    recordNumber: `GOV-IN-2026-${Math.floor(10000 + Math.random() * 90000)}`,
    candidateName: caseData.subjectName,
    documentType: caseData.documentType,
    documentTitle: caseData.documentTitle,
    documentNumber: caseData.claimedIdNumber,
    issuerAuthority: caseData.digilocker.issuerAuthority,
    verdict: caseData.verdict,
    integrityScore: caseData.overallConfidenceScore,
    digilockerStatus: caseData.digilocker.status === 'VERIFIED' ? 'VERIFIED' : caseData.digilocker.status === 'NOT_FOUND' ? 'NOT_FOUND' : 'TAMPERED',
    faceMatchScore: Math.round(caseData.facialData.matchPercentage),
    tamperingCount: caseData.boundingBoxes.length,
    tamperingReasons: caseData.keyTamperingReasons || [],
    scannedAt: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST',
    officerName: officer.name,
    checkpoint: officer.currentCheckpoint,
    decision: caseData.decision,
    officerNotes: caseData.officerNotes || (caseData.verdict === 'REAL' ? 'Verified genuine document.' : 'Flagged as forged/fake certificate.'),
    caseRefId: caseData.id,
  };

  const updated = [newRecord, ...currentRecords];
  saveDbRecords(updated);
  return newRecord;
}

export function deleteDbRecord(id: string): DbRecord[] {
  const currentRecords = getStoredDbRecords();
  const updated = currentRecords.filter((r) => r.id !== id);
  saveDbRecords(updated);
  return updated;
}

export function exportRecordsAsCsv(records: DbRecord[]): void {
  const headers = [
    'Record Number',
    'Candidate Name',
    'Document Type',
    'Document Number',
    'Issuer Authority',
    'Verdict',
    'Integrity Score (%)',
    'DigiLocker Status',
    'Face Match (%)',
    'Tampering Count',
    'Tampering Reasons',
    'Scanned At',
    'Officer Name',
    'Decision'
  ];

  const rows = records.map((r) => [
    `"${r.recordNumber}"`,
    `"${r.candidateName}"`,
    `"${r.documentType}"`,
    `"${r.documentNumber}"`,
    `"${r.issuerAuthority}"`,
    `"${r.verdict}"`,
    r.integrityScore,
    `"${r.digilockerStatus}"`,
    r.faceMatchScore,
    r.tamperingCount,
    `"${r.tamperingReasons.join(' | ')}"`,
    `"${r.scannedAt}"`,
    `"${r.officerName}"`,
    `"${r.decision}"`
  ]);

  const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `ALTIUS_Government_Inspection_Ledger_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function exportRecordsAsJson(records: DbRecord[]): void {
  const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(records, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute('href', dataStr);
  downloadAnchor.setAttribute('download', `ALTIUS_Government_DB_Dataset_${new Date().toISOString().slice(0, 10)}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}
