import { useEffect, useRef, useState } from 'react';
import { Building2, Eye, Globe2, Quote, ShieldCheck, Wrench } from 'lucide-react';
import {
  CorporateStatItem,
  VERIFIED_FOUNDATION_METRICS,
} from '../lib/trust-data';
import { useVelltron } from '../context/VelltronContext';

function formatAnimatedNumber(current: number, target: number, displayValue: string): string {
  if (current >= target) return displayValue;
  const hasPlus = displayValue.endsWith('+');
  return `${current.toLocaleString()}${hasPlus && current > 0 ? '+' : ''}`;
}

function useCountUpOnce(active: boolean, target: number, durationMs = 600): number {
  const [value, setValue] = useState(0);
  const doneRef = useRef(false);

  useEffect(() => {
    if (!active || doneRef.current) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || target <= 0) {
      setValue(target);
      doneRef.current = true;
      return;
    }

    let rafId = 0;
    const start = performance.now();

    const finishTimer = window.setTimeout(() => {
      window.cancelAnimationFrame(rafId);
      setValue(target);
      doneRef.current = true;
    }, durationMs + 50);

    const step = (now: number) => {
      const progress = Math.max(0, Math.min(1, (now - start) / durationMs));
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        window.clearTimeout(finishTimer);
        setValue(target);
        doneRef.current = true;
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(finishTimer);
    };
  }, [active, target, durationMs]);

  return value;
}

function statIconForKey(metricKey: string) {
  if (metricKey === 'audience_reach') return Eye;
  if (metricKey === 'vehicles_worked') return Wrench;
  if (metricKey === 'government_institutions') return Building2;
  return Globe2;
}

function ImpactStatCard({
  stat,
  animate,
}: {
  stat: CorporateStatItem;
  animate: boolean;
}) {
  const Icon = statIconForKey(stat.metricKey);
  const isVisionText = stat.metricKey === 'regional_vision' || stat.numericTarget === 0;
  const current = useCountUpOnce(animate && !isVisionText, stat.numericTarget);

  let statusTag = 'Reported Figure';
  if (isVisionText) {
    statusTag = 'Regional Vision';
  } else if (stat.isVerified) {
    statusTag = 'Verified';
  } else if (stat.metricKey === 'audience_reach') {
    statusTag = 'Audience Reach';
  }

  return (
    <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#d4af37]/40 bg-[#d4af37]/10 text-[#9a7116]">
            <Icon className="h-4 w-4" />
          </span>
          <span
            className={`text-[11px] font-medium ${
              stat.isVerified && !isVisionText ? 'text-emerald-700' : 'text-slate-400'
            }`}
          >
            {statusTag}
          </span>
        </div>

        <p
          className={`mt-4 font-display font-bold tabular-nums tracking-tight text-[#0f1115] ${
            isVisionText ? 'text-3xl sm:text-[2rem]' : 'text-3xl sm:text-4xl'
          }`}
        >
          {isVisionText
            ? stat.displayValue
            : formatAnimatedNumber(current, stat.numericTarget, stat.displayValue)}
        </p>

        <h3 className="mt-2 text-sm font-semibold text-[#0f1115]">{stat.label}</h3>

        {stat.metricKey === 'audience_reach' && (
          <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
            Vehicle views &amp; digital audience visibility — not vehicles repaired.
          </p>
        )}
      </div>
    </div>
  );
}

function FoundationAnimatedCounter({
  numericValue,
  suffix,
  label,
  animate,
}: {
  numericValue: number;
  suffix: string;
  label: string;
  animate: boolean;
}) {
  const current = useCountUpOnce(animate, numericValue, 900);
  return (
    <div className="flex items-baseline gap-2">
      <span className="font-mono text-xl font-bold tabular-nums text-[#9a7116]">
        {current}
        {current >= numericValue ? suffix : ''}
      </span>
      <span className="text-xs font-medium text-slate-700">{label}</span>
    </div>
  );
}

export function ImpactSection() {
  const { corporateStats, approvedReviews } = useVelltron();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    setVisible(true);
  }, []);

  const displayedComments = approvedReviews.slice(0, 3);

  return (
    <section
      id="impact"
      ref={sectionRef}
      className="border-b border-slate-200 bg-white py-14 lg:py-16"
    >
      <div className="mx-auto max-w-7xl space-y-8 px-4 lg:px-6">
        {/* Compact Header + Foundation Scale Strip */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a7116]">
              Corporate Impact &amp; Client Confidence
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0f1115] sm:text-3xl">
              OUR IMPACT. OUR EXPERIENCE. YOUR TRUST.
            </h2>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5">
            {VERIFIED_FOUNDATION_METRICS.map((m) => (
              <FoundationAnimatedCounter
                key={m.key}
                numericValue={m.numericValue}
                suffix={m.suffix}
                label={m.label}
                animate={visible}
              />
            ))}
          </div>
        </div>

        {/* 4 Large Animated Corporate Statistic Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {corporateStats.slice(0, 4).map((stat) => (
            <ImpactStatCard key={stat.id} stat={stat} animate={visible} />
          ))}
        </div>

        {/* 3 Short Customer Comment Cards */}
        {displayedComments.length > 0 && (
          <div className="grid gap-5 md:grid-cols-3">
            {displayedComments.map((comment) => (
              <article
                key={comment.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-6"
              >
                <div className="flex items-start gap-3">
                  <Quote className="mt-0.5 h-4 w-4 shrink-0 text-[#b5892e]" />
                  <p className="text-sm leading-relaxed text-[#0f1115]">
                    &ldquo;{comment.feedback}&rdquo;
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-200/80 pt-3 text-xs">
                  <span className="font-semibold text-slate-700">{comment.displayName}</span>
                  {comment.isVerified ? (
                    <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      <span>Verified</span>
                    </span>
                  ) : (
                    <span className="text-slate-400">
                      {comment.isSample ? 'Sample Comment' : 'Approved'}
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
