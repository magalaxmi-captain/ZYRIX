import React, { useState, useEffect } from 'react';
import { MOCK_CASES, CURRENT_OFFICER, CHECKPOINTS } from './data/mockCases';
import { ScreeningCase, ScreeningDecision, DbRecord } from './types/screening';
import { TopNavbar, AppTab } from './components/TopNavbar';
import { DocumentVerificationView } from './components/DocumentVerificationView';
import { LiveCameraScanner } from './components/LiveCameraScanner';
import { RecordsDatabaseView } from './components/RecordsDatabaseView';
import { GovApiGatewayView } from './components/GovApiGatewayView';
import { InvestigationModal } from './components/InvestigationModal';
import { UploadModal } from './components/UploadModal';
import {
  getStoredDbRecords,
  addScanToDatabase,
  deleteDbRecord,
  saveDbRecords,
  INITIAL_DB_RECORDS
} from './utils/database';
import { CheckCircle, AlertTriangle, ShieldAlert } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('verify');
  const [cases, setCases] = useState<ScreeningCase[]>(MOCK_CASES);
  const [selectedCaseId, setSelectedCaseId] = useState<string>(MOCK_CASES[0].id);
  const [currentCheckpoint, setCurrentCheckpoint] = useState<string>(CHECKPOINTS[0]);
  const [dbRecords, setDbRecords] = useState<DbRecord[]>(() => getStoredDbRecords());
  const [isInvestigationOpen, setIsInvestigationOpen] = useState<boolean>(false);
  const [isUploadOpen, setIsUploadOpen] = useState<boolean>(false);
  const [feedbackToast, setFeedbackToast] = useState<{
    message: string;
    type: 'success' | 'danger' | 'warning';
  } | null>(null);

  const currentCase = cases.find((c) => c.id === selectedCaseId) || cases[0];

  const showToast = (message: string, type: 'success' | 'danger' | 'warning') => {
    setFeedbackToast({ message, type });
    setTimeout(() => {
      setFeedbackToast(null);
    }, 4000);
  };

  const handleSaveToDb = (caseData: ScreeningCase) => {
    const existing = dbRecords.find(
      (r) => r.documentNumber === caseData.claimedIdNumber && r.candidateName === caseData.subjectName
    );
    if (existing) {
      showToast(`Record ${existing.recordNumber} is already stored in the Database.`, 'warning');
      return;
    }
    const newRecord = addScanToDatabase(caseData, {
      ...CURRENT_OFFICER,
      currentCheckpoint,
    });
    setDbRecords((prev) => [newRecord, ...prev]);
    showToast(`Stored in Database: Record #${newRecord.recordNumber}`, 'success');
  };

  const handleDeleteDbRecord = (id: string) => {
    const updated = deleteDbRecord(id);
    setDbRecords(updated);
    showToast('Record deleted from Database.', 'warning');
  };

  const handleRefreshDb = () => {
    saveDbRecords(INITIAL_DB_RECORDS);
    setDbRecords(INITIAL_DB_RECORDS);
    showToast('Database reset to verified baseline records.', 'success');
  };

  const handleScanComplete = (newCase: ScreeningCase) => {
    setCases((prev) => [newCase, ...prev]);
    setSelectedCaseId(newCase.id);
    const newRecord = addScanToDatabase(newCase, {
      ...CURRENT_OFFICER,
      currentCheckpoint,
    });
    setDbRecords((prev) => [newRecord, ...prev]);
    showToast(
      `Live Scan Verified: Result [${newCase.verdict}] stored into Database as #${newRecord.recordNumber}`,
      newCase.verdict === 'REAL' ? 'success' : 'danger'
    );
  };

  const handleAddUploadedCase = (newCase: ScreeningCase) => {
    setCases((prev) => [newCase, ...prev]);
    setSelectedCaseId(newCase.id);
    const newRecord = addScanToDatabase(newCase, {
      ...CURRENT_OFFICER,
      currentCheckpoint,
    });
    setDbRecords((prev) => [newRecord, ...prev]);
    setActiveTab('verify');
    showToast(`Document Ingested & Analyzed: Stored in DB as #${newRecord.recordNumber}`, 'success');
  };

  const handleConfirmDecision = (
    decision: ScreeningDecision,
    notes: string,
    legalSections: string[]
  ) => {
    setCases((prev) =>
      prev.map((c) => {
        if (c.id === currentCase.id) {
          return {
            ...c,
            decision,
            officerNotes: notes,
            decisionTimestamp: new Date().toLocaleString('en-IN') + ' IST',
            decisionBy: CURRENT_OFFICER.name,
            investigationDocketId: `DOCKET-IN-${Math.floor(10000 + Math.random() * 90000)}`,
          };
        }
        return c;
      })
    );
    setIsInvestigationOpen(false);
    showToast(`Legal Investigation Docket opened for ${currentCase.subjectName}. Case escalated.`, 'danger');
  };

  const isCurrentCaseSaved = dbRecords.some(
    (r) => r.documentNumber === currentCase.claimedIdNumber && r.candidateName === currentCase.subjectName
  );

  return (
    <div className="flex flex-col h-screen w-screen bg-[#f8f6f0] text-stone-900 font-sans overflow-hidden">
      {/* Toast Notification */}
      {feedbackToast && (
        <div
          className={`fixed top-18 right-6 z-50 px-4 py-2.5 rounded-lg shadow-xl border text-xs font-mono font-semibold flex items-center gap-2 animate-in slide-in-from-top-4 duration-200 ${
            feedbackToast.type === 'success'
              ? 'bg-emerald-50 border-emerald-300 text-emerald-900 shadow-emerald-900/10'
              : feedbackToast.type === 'warning'
              ? 'bg-amber-50 border-amber-300 text-amber-900 shadow-amber-900/10'
              : 'bg-rose-50 border-rose-300 text-rose-900 shadow-rose-900/10'
          }`}
        >
          {feedbackToast.type === 'success' ? (
            <CheckCircle className="w-4 h-4 text-emerald-600" />
          ) : feedbackToast.type === 'warning' ? (
            <AlertTriangle className="w-4 h-4 text-amber-600" />
          ) : (
            <ShieldAlert className="w-4 h-4 text-rose-600" />
          )}
          <span>{feedbackToast.message}</span>
        </div>
      )}

      {/* Top Navbar */}
      <TopNavbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        officer={{
          ...CURRENT_OFFICER,
          currentCheckpoint,
        }}
        checkpoints={CHECKPOINTS}
        currentCheckpoint={currentCheckpoint}
        onSelectCheckpoint={setCurrentCheckpoint}
        dbCount={dbRecords.length}
      />

      {/* Main Tab Content */}
      <main className="flex-1 flex overflow-hidden">
        {activeTab === 'verify' && (
          <DocumentVerificationView
            currentCase={currentCase}
            allCases={cases}
            onSelectCase={setSelectedCaseId}
            onOpenUpload={() => setIsUploadOpen(true)}
            onSaveToDb={handleSaveToDb}
            onOpenInvestigation={() => setIsInvestigationOpen(true)}
            officer={{
              ...CURRENT_OFFICER,
              currentCheckpoint,
            }}
            isSavedInDb={isCurrentCaseSaved}
          />
        )}

        {activeTab === 'camera' && (
          <LiveCameraScanner
            onScanComplete={handleScanComplete}
            officer={{
              ...CURRENT_OFFICER,
              currentCheckpoint,
            }}
            onNavigateToDb={() => setActiveTab('database')}
          />
        )}

        {activeTab === 'database' && (
          <RecordsDatabaseView
            records={dbRecords}
            onDeleteRecord={handleDeleteDbRecord}
            onViewRecordDetails={(rec) => {
              const matchedCase = cases.find((c) => c.claimedIdNumber === rec.documentNumber);
              if (matchedCase) {
                setSelectedCaseId(matchedCase.id);
                setActiveTab('verify');
              }
            }}
            onRefreshDb={handleRefreshDb}
          />
        )}

        {activeTab === 'gateways' && <GovApiGatewayView />}
      </main>

      {/* Investigation Modal */}
      {isInvestigationOpen && (
        <InvestigationModal
          isOpen={isInvestigationOpen}
          onClose={() => setIsInvestigationOpen(false)}
          decisionType="REJECTED"
          currentCase={currentCase}
          onConfirmDecision={handleConfirmDecision}
        />
      )}

      {/* Upload Modal */}
      {isUploadOpen && (
        <UploadModal
          isOpen={isUploadOpen}
          onClose={() => setIsUploadOpen(false)}
          onAddCase={handleAddUploadedCase}
        />
      )}
    </div>
  );
}
