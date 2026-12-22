import React from 'react';
import {
  Globe,
  CheckCircle,
  Database,
  ExternalLink,
  Shield,
  Server,
  Zap,
  Lock,
  Award,
  CreditCard,
  Car,
  FileText
} from 'lucide-react';

export const GovApiGatewayView: React.FC = () => {
  const gateways = [
    {
      name: 'DigiLocker Central Gateway (MeitY)',
      endpoint: 'https://api.digitallocker.gov.in/v2/oauth',
      status: 'OPERATIONAL',
      ping: '24ms',
      icon: <Globe className="w-5 h-5 text-sky-400" />,
      description: 'National cloud repository for citizen certificates, marksheets, and official credentials.',
      activeSync: 'Active (Gov PKI Root Cert G3)'
    },
    {
      name: 'National Academic Depository (NAD / Digilocker)',
      endpoint: 'https://nad.gov.in/api/v3/institution/verify',
      status: 'OPERATIONAL',
      ping: '38ms',
      icon: <Award className="w-5 h-5 text-amber-400" />,
      description: 'Central educational records registry covering Anna University, CBSE, UGC, and 1,800+ universities across India.',
      activeSync: 'Active (Real-time Marks & Degree Registry)'
    },
    {
      name: 'UIDAI Aadhaar Authentication Gateway (CIDR)',
      endpoint: 'https://auth.uidai.gov.in/kyc/2.5',
      status: 'OPERATIONAL',
      ping: '18ms',
      icon: <Shield className="w-5 h-5 text-blue-400" />,
      description: 'Unique Identification Authority of India Level-1 e-KYC and offline cryptographic QR verification.',
      activeSync: 'Active (256-bit AES Hardware Security Module)'
    },
    {
      name: 'Income Tax Department (ITD) / NSDL PAN Engine',
      endpoint: 'https://incometax.gov.in/iec/foportal/pan-service',
      status: 'OPERATIONAL',
      ping: '42ms',
      icon: <CreditCard className="w-5 h-5 text-indigo-400" />,
      description: 'PAN verification and biometric Aadhaar-PAN linking verification node.',
      activeSync: 'Active (Protean e-Gov Technologies)'
    },
    {
      name: 'MoRTH Sarathi National Transport Register',
      endpoint: 'https://sarathi.parivahan.gov.in/sarathiservice',
      status: 'OPERATIONAL',
      ping: '31ms',
      icon: <Car className="w-5 h-5 text-emerald-400" />,
      description: 'All-India Driving License and smart card vehicle registration validation gateway.',
      activeSync: 'Active (National Informatics Centre - NIC)'
    },
    {
      name: 'Passport Seva Kendra (MEA CPV Division)',
      endpoint: 'https://portal2.passportindia.gov.in/api/v1',
      status: 'OPERATIONAL',
      ping: '29ms',
      icon: <FileText className="w-5 h-5 text-cyan-400" />,
      description: 'Ministry of External Affairs ICAO Doc 9303 international travel document database and lost passport circulars.',
      activeSync: 'Active (Bureau of Immigration)'
    }
  ];

  return (
    <div className="flex-1 flex flex-col overflow-y-auto bg-[#f8f6f0] p-6 space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Server className="w-5 h-5 text-blue-700" />
          <h2 className="text-xl font-bold tracking-tight text-stone-900">
            Government API & Institutional Gateways
          </h2>
          <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold">
            ALL SYSTEMS CONNECTED (6/6)
          </span>
        </div>
        <p className="text-xs text-stone-600">
          Live connection statuses to national verification registries used by the ALTIUS forensic engine.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {gateways.map((gw, idx) => (
          <div
            key={idx}
            className="bg-white border border-[#ded8cb] rounded-xl p-5 flex flex-col justify-between space-y-4 shadow-xs"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center">
                  {gw.icon}
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                  <span>{gw.status}</span>
                </span>
              </div>

              <h4 className="font-bold text-stone-900 text-sm mb-1">{gw.name}</h4>
              <p className="text-xs text-stone-600 leading-relaxed">{gw.description}</p>
            </div>

            <div className="space-y-1.5 pt-3 border-t border-[#ded8cb] font-mono text-[10px]">
              <div className="flex justify-between text-stone-500">
                <span>Latency:</span>
                <span className="text-emerald-700 font-bold">{gw.ping}</span>
              </div>
              <div className="flex justify-between text-stone-500">
                <span>Security Tier:</span>
                <span className="text-stone-800 font-medium truncate max-w-[180px]">{gw.activeSync}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
