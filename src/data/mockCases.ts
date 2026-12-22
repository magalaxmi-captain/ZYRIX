import { ScreeningCase, OfficerProfile } from '../types/screening';

export const CURRENT_OFFICER: OfficerProfile = {
  name: 'Insp. Rajesh Varma',
  badgeId: 'OFF-84092',
  rank: 'Senior Document Forensic Examiner',
  department: 'Bureau of Immigration & Document Verification Cell',
  currentCheckpoint: 'Chennai Secretariat Document Audit Cell (TN GovTech)',
  shiftDuration: '04h 30m on duty',
};

export const CHECKPOINTS = [
  'Chennai Secretariat Document Audit Cell (TN GovTech)',
  'Terminal 3 - Counter B04 (IGI Airport, New Delhi)',
  'University Credential Audit Cell (Higher Education Bureau)',
  'Income Tax Verification Wing (NSDL & ITD Cell)',
  'Regional Transport Office (RTO Chennai Central)',
  'Attari Border Land Port Authority (ICP Checkpoint)',
];

export const MOCK_CASES: ScreeningCase[] = [
  {
    id: 'case-4401',
    caseNumber: 'ALTIUS-IN-2026-4401',
    subjectName: 'Pooja K. Sharma',
    claimedIdNumber: 'AU-CS-2021-89104',
    documentType: 'DEGREE_CERTIFICATE',
    documentTitle: 'Anna University Chennai - B.E. Computer Science Degree',
    checkpointLocation: 'Chennai Secretariat Document Audit Cell (TN GovTech)',
    screeningTimestamp: '2026-09-26 11:15:02 IST',
    riskLevel: 'CRITICAL',
    verdict: 'FAKE',
    overallConfidenceScore: 24,
    trustVerdict: 'FAKE / FORGED CERTIFICATE DETECTED',

    documentSvgType: 'degree',
    keyTamperingReasons: [
      'CGPA altered from 6.12 to 8.94 with micro-font baseline distortion',
      'Counterfeit university Senate seal lacking micro-guilloche security pattern',
      'Roll number AU-CS-2021-89104 not found in DigiLocker / NAD central records',
      'Registrar digital facsimile signature hash mismatch'
    ],
    boundingBoxes: [
      {
        id: 'deg-box-1',
        x: 30,
        y: 46,
        width: 40,
        height: 14,
        label: 'CGPA Grade Alteration (6.12 overwritten with 8.94)',
        type: 'TAMPERED_TEXT',
        severity: 'high',
        confidence: 96.5,
        description: 'Micro-font baseline offset detected (+1.8pt). Digital stamp over-printed with synthetic raster grain to simulate parchment texture.',
      },
      {
        id: 'deg-box-2',
        x: 68,
        y: 66,
        width: 24,
        height: 26,
        label: 'Counterfeit University Embossed Seal',
        type: 'WATERMARK_ANOMALY',
        severity: 'high',
        confidence: 88.7,
        description: 'Guilloche pattern vectors show mathematical phase shift from official University Senate seal. Missing micro-printed motto text.',
      },
      {
        id: 'deg-box-3',
        x: 18,
        y: 30,
        width: 38,
        height: 12,
        label: 'Roll Number Serial Format Discrepancy',
        type: 'FONT_MISMATCH',
        severity: 'medium',
        confidence: 91.2,
        description: 'Font typeface matches Arial Unicode rather than official institutional Monotype Old Style serif.',
      }
    ],
    elaHeatmapHighlights: [
      { x: 50, y: 53, radius: 52, intensity: 0.96 },
      { x: 80, y: 79, radius: 42, intensity: 0.88 }
    ],

    facialData: {
      matchPercentage: 91.2,
      cosineSimilarity: 0.912,
      landmarkAlignmentScore: 92.4,
      fiswgGuidelinePass: true,
      livenessDetected: true,
      antiSpoofingConfidence: 98.9,
      documentPortraitUrl: '',
      liveSubjectUrl: '',
      findings: 'Live applicant matches document bearer (Authentic individual holding fraudulent/altered academic certificate).',
    },

    digilocker: {
      status: 'NOT_FOUND',
      statusText: 'Certificate Record Not Found in DigiLocker / NAD Repository',
      issuerAuthority: 'Anna University / National Academic Depository (NAD)',
      docType: 'Undergraduate Degree Award (B.E.)',
      docUid: 'AU-CS-2021-89104',
      digilockerTxId: 'DL-NAD-ERR-404-NO_RECORD',
      queryTimestamp: '2026-09-26 11:15:03.018 IST',
      signatureVerified: false,
      hashMatch: false,
      rawPayloadSnippet: '{\n  "status": "NOT_FOUND",\n  "institution": "ANNA_UNIVERSITY_CHENNAI",\n  "repository": "NAD_VERIFIED_DEGREES",\n  "search_roll": "AU-CS-2021-89104",\n  "result": "No graduating record registered for academic year 2021-2025."\n}',
    },

    ocrValidation: {
      fields: [
        {
          field: 'Candidate Name',
          extractedValue: 'POOJA K. SHARMA',
          expectedValue: 'POOJA K. SHARMA',
          status: 'MATCH',
          levenshteinDistance: 0,
        },
        {
          field: 'University Roll Number',
          extractedValue: 'AU-CS-2021-89104',
          expectedValue: 'NOT FOUND ON RECORD',
          status: 'INVALID_FORMAT',
          note: 'Invalid batch roll format: CS department allocations ended at 240 for 2021.',
        },
        {
          field: 'Division / Cumulative GPA',
          extractedValue: 'First Class with Distinction (CGPA: 8.94)',
          expectedValue: 'Second Class (CGPA: 6.12)',
          status: 'MISMATCH',
          levenshteinDistance: 6,
          note: 'Altered from internal marksheet database original value of 6.12.',
        }
      ]
    },

    decision: 'REJECTED',
    officerNotes: 'Syndicate counterfeit diploma detected. Forwarded to Higher Education Vigilance wing.',
    decisionTimestamp: '2026-09-26 11:20:10 IST',
    decisionBy: 'Insp. Rajesh Varma',
    investigationDocketId: 'DOCKET-IN-AU-89104',
  },

  {
    id: 'case-7734',
    caseNumber: 'ALTIUS-IN-2026-7734',
    subjectName: 'Amitabh Sen',
    claimedIdNumber: '6821 9904 1238',
    documentType: 'AADHAAR',
    documentTitle: 'Government of India - National Identity Card (Aadhaar)',
    checkpointLocation: 'Terminal 3 - Counter B04 (IGI Airport, New Delhi)',
    screeningTimestamp: '2026-09-26 10:45:11 IST',
    riskLevel: 'SAFE',
    verdict: 'REAL',
    overallConfidenceScore: 98,
    trustVerdict: 'REAL & VERIFIED GENUINE AADHAAR',

    documentSvgType: 'aadhaar',
    keyTamperingReasons: [],
    boundingBoxes: [],
    elaHeatmapHighlights: [],

    facialData: {
      matchPercentage: 97.4,
      cosineSimilarity: 0.974,
      landmarkAlignmentScore: 98.1,
      fiswgGuidelinePass: true,
      livenessDetected: true,
      antiSpoofingConfidence: 99.2,
      documentPortraitUrl: '',
      liveSubjectUrl: '',
      findings: 'Live facial capture matches UIDAI biometric database photograph perfectly. Liveness check 99.2%.',
    },

    digilocker: {
      status: 'VERIFIED',
      statusText: 'UIDAI Central Record Cryptographically Verified & Active',
      issuerAuthority: 'Unique Identification Authority of India (UIDAI)',
      docType: 'Electronic Aadhaar (e-KYC)',
      docUid: '6821 9904 1238',
      digilockerTxId: 'DL-UIDAI-20260926-33921',
      queryTimestamp: '2026-09-26 10:45:12.100 IST',
      signatureVerified: true,
      hashMatch: true,
      rawPayloadSnippet: '{\n  "status": "VALID_UID_MATCH",\n  "name": "Amitabh Sen",\n  "uid_token": "6821-XXXX-1238",\n  "kyc_tier": "LEVEL_1_VERIFIED",\n  "uidai_signature": "VALID_PKI_CERT"\n}',
    },

    ocrValidation: {
      fields: [
        {
          field: 'Full Legal Name',
          extractedValue: 'AMITABH SEN',
          expectedValue: 'AMITABH SEN',
          status: 'MATCH',
          levenshteinDistance: 0,
        },
        {
          field: 'Aadhaar UID Number',
          extractedValue: '6821 9904 1238',
          expectedValue: '6821 9904 1238',
          status: 'MATCH',
          levenshteinDistance: 0,
        },
        {
          field: 'Date of Birth (DOB)',
          extractedValue: '28/09/1979',
          expectedValue: '28/09/1979',
          status: 'MATCH',
          levenshteinDistance: 0,
        }
      ]
    },

    decision: 'APPROVED',
    officerNotes: 'UIDAI offline cryptographic signature matched. Live biometric check passed.',
    decisionTimestamp: '2026-09-26 10:48:30 IST',
    decisionBy: 'Insp. Rajesh Varma',
  },

  {
    id: 'case-pan-fake',
    caseNumber: 'ALTIUS-IN-2026-72419',
    subjectName: 'Karthik Ramanathan',
    claimedIdNumber: 'ABCDE1234F',
    documentType: 'PAN_CARD',
    documentTitle: 'Income Tax Department - Permanent Account Number (PAN)',
    checkpointLocation: 'Income Tax Verification Wing (NSDL & ITD Cell)',
    screeningTimestamp: '2026-09-26 09:30:44 IST',
    riskLevel: 'CRITICAL',
    verdict: 'FAKE',
    overallConfidenceScore: 31,
    trustVerdict: 'FAKE / FORGED PAN CARD DETECTED',

    documentSvgType: 'pan',
    keyTamperingReasons: [
      'Taxpayer name & Father name font typography mismatched against NSDL standard',
      'PAN number ABCDE1234F belongs to a different registered corporate entity in Income Tax e-Filing database',
      'Synthetic QR code contains corrupted checksum string'
    ],
    boundingBoxes: [
      {
        id: 'pan-box-1',
        x: 10,
        y: 40,
        width: 48,
        height: 22,
        label: 'Typography Inconsistency & Layer Splice',
        type: 'FONT_MISMATCH',
        severity: 'high',
        confidence: 94.8,
        description: 'Printed text font deviates from NSDL OCR-B standard. Edge halos indicate digital text replacement on scanned background.',
      },
      {
        id: 'pan-box-2',
        x: 65,
        y: 40,
        width: 25,
        height: 40,
        label: 'Invalid QR Code Digest',
        type: 'CHECKSUM_ERROR',
        severity: 'high',
        confidence: 98.2,
        description: 'Decoded QR payload does not decrypt with NSDL public key. Fake static QR code.',
      }
    ],
    elaHeatmapHighlights: [
      { x: 34, y: 51, radius: 45, intensity: 0.92 },
      { x: 77, y: 60, radius: 35, intensity: 0.89 }
    ],

    facialData: {
      matchPercentage: 45.2,
      cosineSimilarity: 0.452,
      landmarkAlignmentScore: 50.1,
      fiswgGuidelinePass: false,
      livenessDetected: true,
      antiSpoofingConfidence: 97.1,
      documentPortraitUrl: '',
      liveSubjectUrl: '',
      findings: 'Portrait on PAN card is generic stock photograph. Facial vector mismatch with live applicant.',
    },

    digilocker: {
      status: 'NOT_FOUND',
      statusText: 'PAN Number Mismatched with Income Tax Central Database',
      issuerAuthority: 'Income Tax Department (ITD) / Protean (NSDL)',
      docType: 'Permanent Account Number (PAN)',
      docUid: 'ABCDE1234F',
      digilockerTxId: 'DL-ITD-ERR-MISMATCH-401',
      queryTimestamp: '2026-09-26 09:30:45.300 IST',
      signatureVerified: false,
      hashMatch: false,
      rawPayloadSnippet: '{\n  "status": "MISMATCH_SUSPECT",\n  "pan": "ABCDE1234F",\n  "registered_entity": "ENTERPRISE_HOLDING_LTD",\n  "queried_holder": "Karthik Ramanathan",\n  "alert": "INDIVIDUAL_CLAIMING_CORPORATE_PAN"\n}',
    },

    ocrValidation: {
      fields: [
        {
          field: 'Cardholder Name',
          extractedValue: 'KARTHIK RAMANATHAN',
          expectedValue: 'ENTERPRISE HOLDINGS LTD',
          status: 'MISMATCH',
          levenshteinDistance: 16,
          note: 'PAN number belongs to corporate entity, not individual applicant.',
        },
        {
          field: 'PAN Number',
          extractedValue: 'ABCDE1234F',
          expectedValue: 'ABCDE1234F',
          status: 'MATCH',
          levenshteinDistance: 0,
        },
        {
          field: 'Father Name',
          extractedValue: 'S. RAMANATHAN',
          expectedValue: 'N/A',
          status: 'INVALID_FORMAT',
        }
      ]
    },

    decision: 'REJECTED',
    officerNotes: 'Fabricated plastic PVC card with cloned QR code.',
    decisionTimestamp: '2026-09-26 09:34:10 IST',
    decisionBy: 'Insp. Rajesh Varma',
  },

  {
    id: 'case-dl-real',
    caseNumber: 'ALTIUS-IN-2026-55102',
    subjectName: 'Kavitha Narayanan',
    claimedIdNumber: 'TN-01-2019004291',
    documentType: 'DRIVING_LICENSE',
    documentTitle: 'Transport Department Tamil Nadu - Smart Card Driving License',
    checkpointLocation: 'Regional Transport Office (RTO Chennai Central)',
    screeningTimestamp: '2026-09-26 08:45:20 IST',
    riskLevel: 'SAFE',
    verdict: 'REAL',
    overallConfidenceScore: 97,
    trustVerdict: 'REAL & VERIFIED DRIVING LICENSE',

    documentSvgType: 'dl',
    keyTamperingReasons: [],
    boundingBoxes: [],
    elaHeatmapHighlights: [],

    facialData: {
      matchPercentage: 96.1,
      cosineSimilarity: 0.961,
      landmarkAlignmentScore: 97.2,
      fiswgGuidelinePass: true,
      livenessDetected: true,
      antiSpoofingConfidence: 99.0,
      documentPortraitUrl: '',
      liveSubjectUrl: '',
      findings: 'Live facial capture matches MoRTH Sarathi national database biometric image. Liveness verified.',
    },

    digilocker: {
      status: 'VERIFIED',
      statusText: 'MoRTH Sarathi National Portal Record Matched & Valid',
      issuerAuthority: 'Ministry of Road Transport and Highways (MoRTH / Sarathi)',
      docType: 'Motor Vehicle Driving License (Smart Card)',
      docUid: 'TN-01-2019004291',
      digilockerTxId: 'DL-MORTH-20260926-77810',
      queryTimestamp: '2026-09-26 08:45:21.050 IST',
      signatureVerified: true,
      hashMatch: true,
      rawPayloadSnippet: '{\n  "status": "VALID_ACTIVE",\n  "holder": "Kavitha Narayanan",\n  "dl_number": "TN-01-2019004291",\n  "validity": "2039-05-14",\n  "chip_cert": "MORTH_ROOT_VALID"\n}',
    },

    ocrValidation: {
      fields: [
        {
          field: 'Licensee Name',
          extractedValue: 'KAVITHA NARAYANAN',
          expectedValue: 'KAVITHA NARAYANAN',
          status: 'MATCH',
          levenshteinDistance: 0,
        },
        {
          field: 'DL Number',
          extractedValue: 'TN-01-2019004291',
          expectedValue: 'TN-01-2019004291',
          status: 'MATCH',
          levenshteinDistance: 0,
        },
        {
          field: 'Date of Birth (DOB)',
          extractedValue: '15/05/1990',
          expectedValue: '15/05/1990',
          status: 'MATCH',
          levenshteinDistance: 0,
        }
      ]
    },

    decision: 'APPROVED',
    officerNotes: 'Parivahan Sarathi national database confirmed. Smart chip public key authentic.',
    decisionTimestamp: '2026-09-26 08:48:00 IST',
    decisionBy: 'Insp. Rajesh Varma',
  },

  {
    id: 'case-9182',
    caseNumber: 'ALTIUS-IN-2026-91820',
    subjectName: 'Vikram S. Rathore',
    claimedIdNumber: 'P8921045',
    documentType: 'PASSPORT',
    documentTitle: 'Republic of India - Regular Passport (Type P)',
    checkpointLocation: 'Terminal 3 - Counter B04 (IGI Airport, New Delhi)',
    screeningTimestamp: '2026-09-26 10:20:18 IST',
    riskLevel: 'CRITICAL',
    verdict: 'FAKE',
    overallConfidenceScore: 35,
    trustVerdict: 'FAKE / FORGED PASSPORT DETECTED',

    documentSvgType: 'passport',
    keyTamperingReasons: [
      'Photo swap detected: Gradient discontinuity along portrait boundary',
      'Year of birth altered from 1994 to 1988',
      'ICAO Doc 9303 MRZ Check Digit invalid in Line 2',
      'Passport booklet reported stolen in MEA central blacklist'
    ],
    boundingBoxes: [
      {
        id: 'box-1',
        x: 14,
        y: 22,
        width: 28,
        height: 48,
        label: 'Photo Swap / Boundary Resampling Discontinuity',
        type: 'PHOTO_SWAP',
        severity: 'high',
        confidence: 94.2,
        description: 'Spectral gradient discontinuity along photo perimeter. Secondary paste layer detected with conflicting bilinear interpolation grid.',
      },
      {
        id: 'box-2',
        x: 48,
        y: 42,
        width: 44,
        height: 14,
        label: 'Altered Date of Birth & Rasterization Anomaly',
        type: 'TAMPERED_TEXT',
        severity: 'high',
        confidence: 91.8,
        description: 'Digit "1988" was modified over original "1994". Inconsistent font stroke thickness, pixel edge bleeding, and anti-aliasing mismatch.',
      },
      {
        id: 'box-3',
        x: 8,
        y: 78,
        width: 84,
        height: 18,
        label: 'ICAO MRZ Check Digit Invalidation',
        type: 'CHECKSUM_ERROR',
        severity: 'high',
        confidence: 99.1,
        description: 'Machine Readable Zone Line 2: Check digit for DOB computes to "4" using Modulo 10 weight (7,3,1), but document encodes "9".',
      }
    ],
    elaHeatmapHighlights: [
      { x: 28, y: 46, radius: 65, intensity: 0.95 },
      { x: 70, y: 49, radius: 45, intensity: 0.88 },
      { x: 50, y: 86, radius: 55, intensity: 0.92 }
    ],

    facialData: {
      matchPercentage: 38.4,
      cosineSimilarity: 0.412,
      landmarkAlignmentScore: 42.1,
      fiswgGuidelinePass: false,
      livenessDetected: true,
      antiSpoofingConfidence: 97.4,
      documentPortraitUrl: '',
      liveSubjectUrl: '',
      findings: 'Critical mismatch: Inter-pupillary to nasal base ratio delta 18.2%. Chin contour geometry does not match portrait on credential.',
    },

    digilocker: {
      status: 'REVOKED',
      statusText: 'Document Revoked / Fake ID Detected in National Registry',
      issuerAuthority: 'Ministry of External Affairs - CPV Division',
      docType: 'Standard International Passport',
      docUid: 'P8921045',
      digilockerTxId: 'DL-MEA-20260926-88192-REV',
      queryTimestamp: '2026-09-26 10:20:19.412 IST',
      signatureVerified: false,
      hashMatch: false,
      rawPayloadSnippet: '{\n  "status": "REVOKED_FRAUD",\n  "revocation_reason": "REPORTED_LOST_ALTERED",\n  "hash_signature": "INVALID_X509_FAIL",\n  "registered_name": "Rohan A. Verma",\n  "queried_name": "Vikram S. Rathore"\n}',
    },

    ocrValidation: {
      fields: [
        {
          field: 'Given Name & Surname',
          extractedValue: 'VIKRAM S. RATHORE',
          expectedValue: 'ROHAN A. VERMA',
          status: 'MISMATCH',
          levenshteinDistance: 11,
          note: 'Severe identity mismatch against Passport Seva Kendra central record.',
        },
        {
          field: 'Document Number',
          extractedValue: 'P8921045',
          expectedValue: 'P8921045',
          status: 'MATCH',
          levenshteinDistance: 0,
        },
        {
          field: 'Date of Birth (DOB)',
          extractedValue: '14/06/1988',
          expectedValue: '14/06/1994',
          status: 'MISMATCH',
          levenshteinDistance: 2,
        }
      ]
    },

    decision: 'REJECTED',
    officerNotes: 'Stolen booklet series. Intercepted by immigration bureau.',
    decisionTimestamp: '2026-09-26 10:25:00 IST',
    decisionBy: 'Insp. Rajesh Varma',
  }
];
