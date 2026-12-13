import { useState } from 'react';
import { Check, Database, ShieldCheck } from 'lucide-react';
import {
  ClientReviewItem,
  CorporateStatItem,
  DEFAULT_CORPORATE_STATS,
  DRAFT_SAMPLE_COMMENTS,
  ReviewStatus,
} from '../lib/trust-data';
import {
  LOCAL_REVIEWS_KEY,
  LOCAL_STATS_KEY,
  readLocalJson,
  writeLocalJson,
} from '../lib/free-media';

export function AdminImpactEditor({
  stats,
  comments,
  onRefresh,
}: {
  stats: CorporateStatItem[];
  comments: ClientReviewItem[];
  onRefresh: () => Promise<void>;
}) {
  const [syncing, setSyncing] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const storage = typeof window !== 'undefined' ? window.localStorage : null;
  const [allAdminComments, setAllAdminComments] = useState<ClientReviewItem[]>(() =>
    readLocalJson<ClientReviewItem[]>(LOCAL_REVIEWS_KEY, comments, storage)
  );

  const statsById = new Map(stats.map((s) => [s.id, s]));
  const displayedStats = DEFAULT_CORPORATE_STATS.map((def) => statsById.get(def.id) || def);
  const displayedComments =
    allAdminComments.length > 0 ? allAdminComments.slice(0, 3) : DRAFT_SAMPLE_COMMENTS;

  async function syncDefaultsToLocal() {
    setSyncing(true);
    setNotice(null);
    writeLocalJson(LOCAL_STATS_KEY, DEFAULT_CORPORATE_STATS, storage);
    writeLocalJson(LOCAL_REVIEWS_KEY, DRAFT_SAMPLE_COMMENTS, storage);
    setAllAdminComments(DRAFT_SAMPLE_COMMENTS);
    setNotice('Reset 4 Impact Statistics and 3 Sample Comments to local defaults.');
    await onRefresh();
    setSyncing(false);
  }

  async function saveStat(next: CorporateStatItem) {
    const updatedList = displayedStats.map((s) =>
      s.id === next.id
        ? {
            ...next,
            numericTarget: Math.max(0, Math.min(100000000, Math.round(next.numericTarget))),
            displayValue: next.displayValue.slice(0, 30),
            label: next.label.slice(0, 120),
            honestHeading: next.honestHeading.slice(0, 120),
            honestDescription: next.honestDescription.slice(0, 300),
            evidenceNote: next.evidenceNote.slice(0, 300),
            isVerified: Boolean(next.isVerified),
          }
        : s
    );
    writeLocalJson(LOCAL_STATS_KEY, updatedList, storage);
    setNotice(`Saved "${next.label}" locally.`);
    await onRefresh();
  }

  async function saveComment(next: ClientReviewItem) {
    const cleaned: ClientReviewItem = {
      ...next,
      displayName: next.displayName.slice(0, 120),
      country: next.country.slice(0, 80),
      serviceReceived: next.serviceReceived.slice(0, 120),
      headline: next.headline.slice(0, 140),
      feedback: next.feedback.slice(0, 2000),
      isVerified: Boolean(next.isVerified),
      isSample: next.isVerified ? false : Boolean(next.isSample),
      submittedDate: next.submittedDate.slice(0, 30),
      verificationNotes: (next.verificationNotes || '').slice(0, 240),
    };
    const updated = displayedComments.map((c) => (c.id === cleaned.id ? cleaned : c));
    writeLocalJson(LOCAL_REVIEWS_KEY, updated, storage);
    setAllAdminComments(updated);
    setNotice(`Saved customer comment "${next.displayName}" locally.`);
    await onRefresh();
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="max-w-2xl space-y-1">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9a7116]">
            OUR IMPACT. OUR EXPERIENCE. YOUR TRUST.
          </p>
          <h2 className="text-base font-semibold text-[#0f1115]">
            Edit Homepage Impact Statistics & Customer Comments
          </h2>
          <p className="text-xs text-slate-600">
            Update any of the 4 animated statistics or 3 homepage customer comments below. Verify
            numbers against analytics or workshop records, and replace sample comments with genuine
            approved client feedback.
          </p>
        </div>

        <button
          type="button"
          disabled={syncing}
          onClick={() => void syncDefaultsToLocal()}
          className="inline-flex items-center gap-2 rounded-lg border border-[#b5892e] bg-[#b5892e]/10 px-4 py-2.5 text-xs font-semibold text-[#9a7116] hover:bg-[#b5892e]/20 disabled:opacity-50"
        >
          <Database className="h-4 w-4" />
          <span>{syncing ? 'Resetting...' : 'Reset 4 Impact Stats & 3 Comments'}</span>
        </button>
      </div>

      {notice && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-900">
          {notice}
        </div>
      )}

      {/* 4 Editable Corporate Statistics */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-[#0f1115]">
          4 Editable Impact Statistics
        </h3>
        <div className="grid gap-6 md:grid-cols-2">
          {displayedStats.map((st) => (
            <CompactStatCard key={st.id} stat={st} onSave={saveStat} />
          ))}
        </div>
      </div>

      {/* 3 Editable Customer Comments */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-[#0f1115]">
          3 Homepage Customer Comments
        </h3>
        <div className="grid gap-6 md:grid-cols-3">
          {displayedComments.map((c) => (
            <CompactCommentCard key={c.id} comment={c} onSave={saveComment} />
          ))}
        </div>
      </div>
    </div>
  );
}

function CompactStatCard({
  stat,
  onSave,
}: {
  stat: CorporateStatItem;
  onSave: (next: CorporateStatItem) => Promise<void>;
}) {
  const [displayValue, setDisplayValue] = useState(stat.displayValue);
  const [numericTarget, setNumericTarget] = useState(stat.numericTarget);
  const [label, setLabel] = useState(stat.label);
  const [honestHeading, setHonestHeading] = useState(stat.honestHeading);
  const [honestDescription, setHonestDescription] = useState(stat.honestDescription);
  const [evidenceNote, setEvidenceNote] = useState(stat.evidenceNote);
  const [isVerified, setIsVerified] = useState(stat.isVerified);
  const [saving, setSaving] = useState(false);

  async function submit() {
    setSaving(true);
    await onSave({
      ...stat,
      displayValue,
      numericTarget: Number(numericTarget) || 0,
      label,
      honestHeading,
      honestDescription,
      evidenceNote,
      isVerified,
    });
    setSaving(false);
  }

  return (
    <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm text-xs">
      <div className="flex items-center justify-between">
        <span className="font-mono text-slate-500">#{stat.order} · {stat.metricKey}</span>
        <span className={`font-semibold ${isVerified ? 'text-emerald-700' : 'text-amber-700'}`}>
          {isVerified ? 'Verified Record' : 'Pending Audit'}
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1 block font-medium text-slate-600">Display Figure</label>
          <input
            value={displayValue}
            onChange={(e) => setDisplayValue(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-[#0f1115]"
          />
        </div>
        <div>
          <label className="mb-1 block font-medium text-slate-600">Animation Target</label>
          <input
            type="number"
            min={0}
            value={numericTarget}
            onChange={(e) => setNumericTarget(Number(e.target.value))}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-[#0f1115]"
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block font-medium text-slate-600">Metric Label</label>
        <input
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-[#0f1115]"
        />
      </div>

      <div>
        <label className="mb-1 block font-medium text-slate-600">Honest Alternative Heading</label>
        <input
          value={honestHeading}
          onChange={(e) => setHonestHeading(e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-[#0f1115]"
        />
      </div>

      <div>
        <label className="mb-1 block font-medium text-slate-600">Unverified Commitment Text</label>
        <textarea
          value={honestDescription}
          onChange={(e) => setHonestDescription(e.target.value)}
          rows={2}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-[#0f1115]"
        />
      </div>

      <div>
        <label className="mb-1 block font-medium text-slate-600">Verification / Analytics Note</label>
        <input
          value={evidenceNote}
          onChange={(e) => setEvidenceNote(e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-[#0f1115]"
        />
      </div>

      <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 p-2.5 font-semibold text-[#0f1115]">
        <input
          type="checkbox"
          checked={isVerified}
          onChange={(e) => setIsVerified(e.target.checked)}
          className="h-4 w-4 rounded border-slate-300 text-[#9a7116]"
        />
        <span>Verified against real records / analytics (Publish figure)</span>
      </label>

      <button
        type="button"
        disabled={saving}
        onClick={() => void submit()}
        className="rounded-lg bg-[#0f1115] px-4 py-2 text-xs font-semibold text-white hover:bg-[#9a7116] disabled:opacity-50"
      >
        {saving ? 'Saving...' : 'Save Statistic'}
      </button>
    </div>
  );
}

function CompactCommentCard({
  comment,
  onSave,
}: {
  comment: ClientReviewItem;
  onSave: (next: ClientReviewItem) => Promise<void>;
}) {
  const [feedback, setFeedback] = useState(comment.feedback);
  const [displayName, setDisplayName] = useState(comment.displayName);
  const [status, setStatus] = useState<ReviewStatus>(comment.status);
  const [isSample, setIsSample] = useState(comment.isSample);
  const [isVerified, setIsVerified] = useState(comment.isVerified);
  const [saving, setSaving] = useState(false);

  async function submit() {
    setSaving(true);
    await onSave({
      ...comment,
      feedback,
      displayName,
      status,
      isSample,
      isVerified,
    });
    setSaving(false);
  }

  return (
    <div className="flex flex-col justify-between space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm text-xs">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="font-mono text-slate-500">{comment.id}</span>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as ReviewStatus)}
            className="rounded border border-slate-300 bg-white px-2 py-1 text-xs font-medium"
          >
            <option value="APPROVED">Approved (Visible)</option>
            <option value="HIDDEN">Hidden</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block font-medium text-slate-600">Comment Quote</label>
          <textarea
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            rows={3}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-[#0f1115]"
          />
        </div>

        <div>
          <label className="mb-1 block font-medium text-slate-600">Attribution / Label</label>
          <input
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-[#0f1115]"
          />
        </div>

        <div className="space-y-1.5 rounded-lg border border-slate-200 bg-slate-50 p-2.5">
          <label className="flex cursor-pointer items-center gap-2 text-slate-700">
            <input
              type="checkbox"
              checked={isSample}
              onChange={(e) => setIsSample(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-[#9a7116]"
            />
            <span>Label as Sample Comment</span>
          </label>
          <label className="flex cursor-pointer items-center gap-2 font-semibold text-[#0f1115]">
            <input
              type="checkbox"
              checked={isVerified}
              onChange={(e) => {
                setIsVerified(e.target.checked);
                if (e.target.checked) setIsSample(false);
              }}
              className="h-4 w-4 rounded border-slate-300 text-[#9a7116]"
            />
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" />
            <span>Verified Customer Comment</span>
          </label>
        </div>
      </div>

      <button
        type="button"
        disabled={saving}
        onClick={() => void submit()}
        className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0f1115] px-4 py-2 text-xs font-semibold text-white hover:bg-[#9a7116] disabled:opacity-50"
      >
        <Check className="h-3.5 w-3.5" />
        <span>{saving ? 'Saving...' : 'Save Comment'}</span>
      </button>
    </div>
  );
}
