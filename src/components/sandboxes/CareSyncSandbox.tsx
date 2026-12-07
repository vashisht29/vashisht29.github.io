import { useState } from 'react';
import { Calendar, CheckCircle2, Lock, ShieldCheck, Sparkles, Stethoscope, User, Users } from 'lucide-react';

type RoleType = 'Patient' | 'Doctor' | 'Admin';

interface ClinicalPreset {
  id: string;
  label: string;
  rawNote: string;
  summary: string;
  medications: { name: string; schedule: string; note: string }[];
  followUp: string;
}

const CLINICAL_PRESETS: ClinicalPreset[] = [
  {
    id: 'bp',
    label: 'Hypertension Review',
    rawNote:
      'BP 146/92 mmHg. Start Tab Amlodipine 5mg OD morning. Low-Na diet <2g/day. Brisk walk 30m. Recheck BP in 14d.',
    summary:
      'Your blood pressure is mildly elevated today (146/92). We are starting a gentle once-daily tablet and simple lifestyle adjustments to bring it into a healthy range.',
    medications: [
      { name: 'Amlodipine 5mg', schedule: '1 tablet every morning', note: 'Take after breakfast with water' },
    ],
    followUp: 'Follow-up BP check in 14 days · Synced to Google Calendar',
  },
  {
    id: 'viral',
    label: 'Acute Viral Fever',
    rawNote:
      'Temp 101.4F, mild pharyngitis. Tab Paracetamol 650mg SOS q6h (max 3/day). ORS hydration 2.5L/day. Rest 72h. Red flags: persistent >3d.',
    summary:
      'You have a mild viral throat infection with fever. Focus on rest and hydration; use the fever medicine only when temperature rises or you feel body ache.',
    medications: [
      {
        name: 'Paracetamol 650mg',
        schedule: 'As needed (min 6 hrs apart)',
        note: 'Do not exceed 3 tablets in 24 hours',
      },
      { name: 'Oral Rehydration (ORS)', schedule: 'Sip throughout the day', note: 'Target 2.5L fluids daily' },
    ],
    followUp: 'Tele-consult reminder in 72 hours · Synced to Google Calendar',
  },
];

const ROLE_VIEWS: Record<RoleType, { title: string; metrics: string[]; badge: string }> = {
  Patient: {
    title: 'Patient Care Portal',
    metrics: ['Next Appt: Thu 10:30 AM (Dr. Sharma)', 'Calendar Sync: OAuth 2.0 Active', '2 AI Care Plans Ready'],
    badge: 'JWT + Email OTP Verified',
  },
  Doctor: {
    title: 'Clinician Workbench',
    metrics: ['12 Consultations Today', 'Gemini Note-to-Care Latency: 1.1s', 'Availability Slot: Open'],
    badge: 'RBAC: ROLE_DOCTOR',
  },
  Admin: {
    title: 'Hospital Operations Console',
    metrics: ['34 Specialists Online', 'PostgreSQL Pool: Healthy', 'Reminder Cron: 99.8% Delivered'],
    badge: 'RBAC: ROLE_ADMIN',
  },
};

export function CareSyncSandbox() {
  const [role, setRole] = useState<RoleType>('Patient');
  const [presetId, setPresetId] = useState<string>('bp');
  const [transformed, setTransformed] = useState<boolean>(true);
  const [calendarSynced, setCalendarSynced] = useState<boolean>(false);

  const preset = CLINICAL_PRESETS.find((p) => p.id === presetId) ?? CLINICAL_PRESETS[0];
  const roleInfo = ROLE_VIEWS[role];

  return (
    <div className="rounded-xl border border-emerald-500/25 bg-[#080d14] p-4 sm:p-5 space-y-4">
      {/* Top bar: Role Switcher + Security Badge */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-3">
        <div className="flex items-center gap-1.5 rounded-lg bg-slate-900/90 p-1 border border-slate-800">
          {(['Patient', 'Doctor', 'Admin'] as RoleType[]).map((r) => {
            const Icon = r === 'Patient' ? User : r === 'Doctor' ? Stethoscope : Users;
            const active = role === r;
            return (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition ${
                  active
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {r}
              </button>
            );
          })}
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] text-emerald-300">
          <Lock className="h-3 w-3" />
          {roleInfo.badge}
        </span>
      </div>

      {/* Role Status Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {roleInfo.metrics.map((m) => (
          <div
            key={m}
            className="rounded-lg border border-slate-800/80 bg-slate-900/50 px-3 py-2 font-mono text-[11px] text-slate-300"
          >
            {m}
          </div>
        ))}
      </div>

      {/* Gemini AI Clinical Note Transformer */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-slate-400">1. Doctor Consultation Shorthand</span>
            <div className="flex gap-1.5">
              {CLINICAL_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setPresetId(p.id);
                    setTransformed(true);
                    setCalendarSynced(false);
                  }}
                  className={`rounded-md px-2 py-0.5 text-[11px] font-medium transition ${
                    presetId === p.id
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-slate-800 bg-[#0b1018] p-3 font-mono text-xs text-slate-300 leading-relaxed min-h-[92px]">
            {preset.rawNote}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setTransformed(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Transform with Gemini AI
            </button>
            <button
              type="button"
              onClick={() => setCalendarSynced(true)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                calendarSynced
                  ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                  : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-600'
              }`}
            >
              {calendarSynced ? (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  Synced to Google Calendar
                </>
              ) : (
                <>
                  <Calendar className="h-3.5 w-3.5" />
                  Sync Reminder (OAuth 2.0)
                </>
              )}
            </button>
          </div>
        </div>

        {/* Output Panel */}
        <div className="rounded-lg border border-emerald-500/20 bg-emerald-950/10 p-3.5 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-mono text-xs text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              2. Structured Patient Care Plan
            </span>
            <span className="font-mono text-[10px] text-slate-500">Spring Boot + Gemini AI</span>
          </div>

          {transformed && (
            <>
              <p className="text-xs text-slate-200 leading-relaxed">{preset.summary}</p>
              <div className="space-y-1.5">
                {preset.medications.map((med) => (
                  <div
                    key={med.name}
                    className="rounded-md border border-slate-800/90 bg-[#0b1119] px-2.5 py-2 text-xs"
                  >
                    <div className="flex items-center justify-between font-medium text-emerald-300">
                      <span>{med.name}</span>
                      <span className="font-mono text-[11px] text-slate-400">{med.schedule}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5">{med.note}</p>
                  </div>
                ))}
              </div>
              <div className="pt-1 font-mono text-[11px] text-emerald-400/90">{preset.followUp}</div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
