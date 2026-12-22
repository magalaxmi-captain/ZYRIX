import React, { useState } from 'react';
import { DbRecord } from '../types/screening';
import {
  Database,
  Search,
  Download,
  FileSpreadsheet,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Eye,
  Trash2,
  Filter,
  RefreshCw,
  ShieldCheck,
  ShieldAlert,
  Calendar,
  User,
  Hash,
  Award,
  CreditCard,
  Car,
  FileText,
  Printer,
  X
} from 'lucide-react';
import { exportRecordsAsCsv, exportRecordsAsJson } from '../utils/database';

interface RecordsDatabaseViewProps {
  records: DbRecord[];
  onDeleteRecord: (id: string) => void;
  onViewRecordDetails: (record: DbRecord) => void;
  onRefreshDb: () => void;
}

export const RecordsDatabaseView: React.FC<RecordsDatabaseViewProps> = ({
  records,
  onDeleteRecord,
  onViewRecordDetails,
  onRefreshDb,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'REAL' | 'FAKE'>('ALL');
  const [docTypeFilter, setDocTypeFilter] = useState<string>('ALL');
  const [inspectRecord, setInspectRecord] = useState<DbRecord | null>(null);

  // Filter records
  const filteredRecords = records.filter((r) => {
    const matchesSearch =
      r.candidateName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.documentNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.recordNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.documentTitle.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === 'ALL' || r.verdict === statusFilter;

    const matchesDocType =
      docTypeFilter === 'ALL' || r.documentType === docTypeFilter;

    return matchesSearch && matchesStatus && matchesDocType;
  });

  const totalCount = records.length;
  const realCount = records.filter((r) => r.verdict === 'REAL').length;
  const fakeCount = records.filter((r) => r.verdict === 'FAKE').length;
  const matchRate = totalCount > 0 ? Math.round((realCount / totalCount) * 100) : 0;

  const getDocTypeIcon = (type: string) => {
    switch (type) {
      case 'DEGREE_CERTIFICATE':
        return <Award className="w-3.5 h-3.5 text-amber-400" />;
      case 'AADHAAR':
        return <FileText className="w-3.5 h-3.5 text-blue-400" />;
      case 'PAN_CARD':
        return <CreditCard className="w-3.5 h-3.5 text-indigo-400" />;
      case 'DRIVING_LICENSE':
        return <Car className="w-3.5 h-3.5 text-emerald-400" />;
      case 'PASSPORT':
        return <FileText className="w-3.5 h-3.5 text-sky-400" />;
      default:
        return <FileText className="w-3.5 h-3.5 text-slate-400" />;
    }
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#f8f6f0] p-6 space-y-5">
      {/* Top Banner & Metrics */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Database className="w-5 h-5 text-blue-700" />
            <h2 className="text-xl font-bold tracking-tight text-stone-900">
              Official Verification Records Database (DB)
            </h2>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-blue-100 text-blue-800 border border-blue-200 font-bold">
              NATIONAL FRAUD REGISTRY LEDGER
            </span>
          </div>
          <p className="text-xs text-stone-600">
            Immutable log of all Indian certificates and identity credentials screened at this checkpoint.
          </p>
        </div>

        {/* Export and Action buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => exportRecordsAsCsv(records)}
            className="px-3.5 py-2 rounded-lg bg-white hover:bg-stone-50 border border-[#ded8cb] text-stone-700 text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={() => exportRecordsAsJson(records)}
            className="px-3.5 py-2 rounded-lg bg-white hover:bg-stone-50 border border-[#ded8cb] text-stone-700 text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs"
          >
            <Download className="w-3.5 h-3.5 text-blue-700" />
            <span>Export JSON</span>
          </button>

          <button
            onClick={onRefreshDb}
            className="p-2 rounded-lg bg-white hover:bg-stone-50 border border-[#ded8cb] text-stone-600 hover:text-stone-900 transition-colors shadow-xs"
            title="Reset Database to Baseline"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 4 Metric Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="bg-white border border-[#ded8cb] rounded-xl p-4 flex items-center gap-3.5 shadow-xs">
          <div className="w-10 h-10 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-700">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <div className="text-2xl font-bold font-mono text-stone-900">{totalCount}</div>
            <div className="text-[11px] text-stone-500 font-medium">Total Scanned Records</div>
          </div>
        </div>

        <div className="bg-white border border-[#ded8cb] rounded-xl p-4 flex items-center gap-3.5 shadow-xs">
          <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
            <CheckCircle className="w-5 h-5" />
          </div>
          <div>
            <div className="text-2xl font-bold font-mono text-emerald-700">{realCount}</div>
            <div className="text-[11px] text-stone-500 font-medium">Genuine (Real) Verified</div>
          </div>
        </div>

        <div className="bg-white border border-[#ded8cb] rounded-xl p-4 flex items-center gap-3.5 shadow-xs">
          <div className="w-10 h-10 rounded-lg bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-600">
            <XCircle className="w-5 h-5" />
          </div>
          <div>
            <div className="text-2xl font-bold font-mono text-rose-700">{fakeCount}</div>
            <div className="text-[11px] text-stone-500 font-medium">Fake / Forged Detected</div>
          </div>
        </div>

        <div className="bg-white border border-[#ded8cb] rounded-xl p-4 flex items-center gap-3.5 shadow-xs">
          <div className="w-10 h-10 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="text-2xl font-bold font-mono text-amber-700">{matchRate}%</div>
            <div className="text-[11px] text-stone-500 font-medium">Authenticity Ratio</div>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white border border-[#ded8cb] rounded-xl p-3 flex flex-wrap items-center justify-between gap-3 shadow-xs">
        {/* Search */}
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by Candidate Name, Roll Number, or Record ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-1.5 bg-[#faf8f3] border border-[#ded8cb] rounded-lg text-xs text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-blue-600 focus:bg-white transition-colors"
          />
        </div>

        {/* Status Filters */}
        <div className="flex items-center gap-1.5 bg-[#ede8de] p-1 rounded-lg border border-[#ded8cb]">
          <button
            onClick={() => setStatusFilter('ALL')}
            className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
              statusFilter === 'ALL'
                ? 'bg-white text-stone-900 shadow-xs font-bold border border-stone-200/80'
                : 'text-stone-600 hover:text-stone-900 hover:bg-stone-200/50'
            }`}
          >
            All ({records.length})
          </button>
          <button
            onClick={() => setStatusFilter('REAL')}
            className={`px-3 py-1 rounded-md text-xs font-medium transition-all flex items-center gap-1 ${
              statusFilter === 'REAL'
                ? 'bg-white text-emerald-800 shadow-xs font-bold border border-stone-200/80'
                : 'text-stone-600 hover:text-stone-900 hover:bg-stone-200/50'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
            <span>Real ({realCount})</span>
          </button>
          <button
            onClick={() => setStatusFilter('FAKE')}
            className={`px-3 py-1 rounded-md text-xs font-medium transition-all flex items-center gap-1 ${
              statusFilter === 'FAKE'
                ? 'bg-white text-rose-800 shadow-xs font-bold border border-stone-200/80'
                : 'text-stone-600 hover:text-stone-900 hover:bg-stone-200/50'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-rose-600" />
            <span>Fake ({fakeCount})</span>
          </button>
        </div>

        {/* Document Type Dropdown */}
        <div className="flex items-center gap-2">
          <Filter className="w-3.5 h-3.5 text-stone-500" />
          <select
            value={docTypeFilter}
            onChange={(e) => setDocTypeFilter(e.target.value)}
            className="bg-[#faf8f3] border border-[#ded8cb] text-stone-800 text-xs rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-blue-600 focus:bg-white"
          >
            <option value="ALL">All Document Types</option>
            <option value="DEGREE_CERTIFICATE">University Degree Certificates</option>
            <option value="AADHAAR">Aadhaar Card (UIDAI)</option>
            <option value="PAN_CARD">PAN Card (ITD)</option>
            <option value="DRIVING_LICENSE">Driving License (Sarathi)</option>
            <option value="PASSPORT">Indian Passport (MEA)</option>
          </select>
        </div>
      </div>

      {/* Main Database Table */}
      <div className="flex-1 bg-white border border-[#ded8cb] rounded-xl overflow-hidden flex flex-col shadow-xs">
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#f4efe4] border-b border-[#ded8cb] text-[11px] font-bold text-stone-600 uppercase tracking-wider sticky top-0 z-10">
              <tr>
                <th className="py-3 px-4">Record ID</th>
                <th className="py-3 px-4">Candidate / Citizen</th>
                <th className="py-3 px-4">Document Details</th>
                <th className="py-3 px-4">Status Verdict</th>
                <th className="py-3 px-4">Trust Score</th>
                <th className="py-3 px-4">DigiLocker Status</th>
                <th className="py-3 px-4">Screened At</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ede8de] font-sans">
              {filteredRecords.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-stone-500">
                    <Database className="w-8 h-8 mx-auto mb-2 text-stone-400" />
                    <span>No records found matching your search criteria.</span>
                  </td>
                </tr>
              ) : (
                filteredRecords.map((r) => {
                  const isRecordReal = r.verdict === 'REAL';
                  return (
                    <tr
                      key={r.id}
                      className="hover:bg-[#faf8f3] transition-colors group cursor-pointer"
                      onClick={() => setInspectRecord(r)}
                    >
                      <td className="py-3 px-4 font-mono font-bold text-blue-700">
                        {r.recordNumber}
                      </td>

                      <td className="py-3 px-4">
                        <div className="font-semibold text-stone-900">
                          {r.candidateName}
                        </div>
                        <div className="text-[10px] text-stone-500 font-mono">
                          ID: {r.documentNumber}
                        </div>
                      </td>

                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1.5 font-medium text-stone-800">
                          {getDocTypeIcon(r.documentType)}
                          <span className="truncate max-w-[200px]">{r.documentTitle}</span>
                        </div>
                        <div className="text-[10px] text-stone-500 truncate max-w-[220px]">
                          {r.issuerAuthority}
                        </div>
                      </td>

                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold font-mono border ${
                            isRecordReal
                              ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                              : 'bg-rose-100 text-rose-800 border-rose-300'
                          }`}
                        >
                          {isRecordReal ? (
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-700" />
                          ) : (
                            <XCircle className="w-3.5 h-3.5 text-rose-700" />
                          )}
                          <span>{isRecordReal ? 'REAL / VERIFIED' : 'FAKE / FORGED'}</span>
                        </span>
                      </td>

                      <td className="py-3 px-4 font-mono">
                        <div className="flex items-center gap-2">
                          <span className={`font-bold ${isRecordReal ? 'text-emerald-700' : 'text-rose-700'}`}>
                            {r.integrityScore}%
                          </span>
                          <div className="w-12 h-1.5 bg-[#ede8de] rounded-full overflow-hidden">
                            <div
                              className={`h-full ${isRecordReal ? 'bg-emerald-600' : 'bg-rose-600'}`}
                              style={{ width: `${r.integrityScore}%` }}
                            />
                          </div>
                        </div>
                      </td>

                      <td className="py-3 px-4">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold border ${
                            r.digilockerStatus === 'VERIFIED'
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                              : 'bg-rose-50 text-rose-800 border-rose-200'
                          }`}
                        >
                          {r.digilockerStatus === 'VERIFIED' ? 'DIGILOCKER MATCH' : 'NOT FOUND IN REGISTRY'}
                        </span>
                      </td>

                      <td className="py-3 px-4 text-stone-600 text-[11px] whitespace-nowrap">
                        <div className="font-medium text-stone-800">{r.scannedAt}</div>
                        <div className="text-[10px] text-stone-500">{r.officerName}</div>
                      </td>

                      <td className="py-3 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => setInspectRecord(r)}
                            className="p-1.5 rounded-lg hover:bg-blue-50 text-stone-500 hover:text-blue-700 transition-colors"
                            title="View Full Inspection Dossier"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => onDeleteRecord(r.id)}
                            className="p-1.5 rounded-lg hover:bg-rose-50 text-stone-400 hover:text-rose-600 transition-colors"
                            title="Delete Record"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="px-4 py-3 border-t border-[#ded8cb] bg-[#faf8f3] flex items-center justify-between text-xs text-stone-600">
          <div>
            Showing <strong className="text-stone-900">{filteredRecords.length}</strong> of{' '}
            <strong className="text-stone-900">{records.length}</strong> database entries
          </div>
          <div className="font-mono text-[11px] text-stone-600">
            Database Status: <span className="text-emerald-700 font-bold">Encrypted & Synchronized</span>
          </div>
        </div>
      </div>

      {/* Inspection Dossier Modal */}
      {inspectRecord && (
        <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#fcfbf8] border border-[#ded8cb] rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-[#ded8cb] flex items-center justify-between bg-[#f4efe4] sticky top-0 z-10">
              <div className="flex items-center gap-2.5">
                <FileText className="w-5 h-5 text-blue-700" />
                <div>
                  <h3 className="font-bold text-stone-900 text-base">
                    Official Verification Dossier
                  </h3>
                  <span className="text-xs font-mono text-stone-500">
                    Record ID: {inspectRecord.recordNumber}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setInspectRecord(null)}
                className="p-1 rounded-lg text-stone-500 hover:text-stone-900 hover:bg-stone-200/60"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-4">
              {/* Verdict Banner */}
              <div
                className={`p-4 rounded-xl border-2 flex items-center justify-between shadow-xs ${
                  inspectRecord.verdict === 'REAL'
                    ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                    : 'bg-rose-50 border-rose-400 text-rose-950'
                }`}
              >
                <div className="flex items-center gap-3">
                  {inspectRecord.verdict === 'REAL' ? (
                    <CheckCircle className="w-8 h-8 text-emerald-600" />
                  ) : (
                    <XCircle className="w-8 h-8 text-rose-600" />
                  )}
                  <div>
                    <div className="text-sm font-black uppercase font-mono tracking-wider">
                      {inspectRecord.verdict === 'REAL' ? 'AUTHENTIC / GENUINE CERTIFICATE' : 'FAKE / FORGED DOCUMENT'}
                    </div>
                    <div className="text-xs font-medium opacity-90">
                      Overall Trust Integrity: {inspectRecord.integrityScore}%
                    </div>
                  </div>
                </div>

                <span className="text-xs font-mono font-bold px-2 py-1 rounded bg-white border border-[#ded8cb] text-stone-800 shadow-2xs">
                  {inspectRecord.decision}
                </span>
              </div>

              {/* Record Summary Grid */}
              <div className="grid grid-cols-2 gap-3 text-xs bg-white p-4 rounded-xl border border-[#ded8cb] shadow-xs">
                <div>
                  <span className="text-stone-500 block text-[11px]">Candidate / Citizen Name:</span>
                  <strong className="text-stone-900 text-sm">{inspectRecord.candidateName}</strong>
                </div>

                <div>
                  <span className="text-stone-500 block text-[11px]">Document Type:</span>
                  <strong className="text-stone-900">{inspectRecord.documentTitle}</strong>
                </div>

                <div>
                  <span className="text-stone-500 block text-[11px]">Document / Roll Number:</span>
                  <span className="font-mono font-bold text-blue-700">{inspectRecord.documentNumber}</span>
                </div>

                <div>
                  <span className="text-stone-500 block text-[11px]">Issuer Authority:</span>
                  <span className="text-stone-800 font-medium">{inspectRecord.issuerAuthority}</span>
                </div>

                <div>
                  <span className="text-stone-500 block text-[11px]">Screening Officer:</span>
                  <span className="text-stone-800 font-medium">{inspectRecord.officerName}</span>
                </div>

                <div>
                  <span className="text-stone-500 block text-[11px]">Screening Timestamp:</span>
                  <span className="font-mono text-stone-700">{inspectRecord.scannedAt}</span>
                </div>
              </div>

              {/* Tampering Evidence Findings */}
              <div className="bg-white p-4 rounded-xl border border-[#ded8cb] space-y-2 shadow-xs">
                <h4 className="text-xs font-bold text-stone-800 uppercase tracking-wider">
                  Forensic Examination Findings
                </h4>
                {inspectRecord.tamperingReasons && inspectRecord.tamperingReasons.length > 0 ? (
                  <ul className="space-y-1.5 text-xs text-rose-950">
                    {inspectRecord.tamperingReasons.map((reason, idx) => (
                      <li key={idx} className="flex items-start gap-2 bg-rose-50/80 p-2.5 rounded-lg border border-rose-200">
                        <XCircle className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                        <span>{reason}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="text-xs text-emerald-950 flex items-center gap-2 bg-emerald-50/80 p-2.5 rounded-lg border border-emerald-200">
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                    <span>No digital or physical tampering detected. Document is authentic.</span>
                  </div>
                )}
              </div>

              {/* Officer Notes */}
              {inspectRecord.officerNotes && (
                <div className="bg-[#faf8f3] p-4 rounded-xl border border-[#ded8cb] space-y-1 text-xs">
                  <span className="text-stone-500 block text-[11px]">Officer Notes:</span>
                  <p className="text-stone-800 italic">{inspectRecord.officerNotes}</p>
                </div>
              )}
            </div>

            {/* Modal Actions */}
            <div className="px-6 py-4 border-t border-[#ded8cb] bg-[#f4efe4] flex items-center justify-between">
              <button
                onClick={() => window.print()}
                className="px-4 py-2 rounded-lg bg-white border border-[#ded8cb] hover:bg-stone-100 text-stone-800 text-xs font-bold flex items-center gap-2 shadow-xs"
              >
                <Printer className="w-4 h-4" />
                <span>Print Official Docket</span>
              </button>

              <button
                onClick={() => setInspectRecord(null)}
                className="px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold shadow-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
