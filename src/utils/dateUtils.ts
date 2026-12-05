/**
 * Date and Time utilities for Community Emergency Response Platform
 * Indian Standard Time (IST, UTC+5:30) standardized display
 */

const TZ = 'Asia/Kolkata';

const fmt12h = new Intl.DateTimeFormat('en-IN', {
  timeZone: TZ,
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
});

const fmt24h = new Intl.DateTimeFormat('en-IN', {
  timeZone: TZ,
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
});

const fmtDate = new Intl.DateTimeFormat('en-IN', {
  timeZone: TZ,
  day: 'numeric',
  month: 'short',
  year: 'numeric',
});

const fmtMonth = new Intl.DateTimeFormat('en-IN', {
  timeZone: TZ,
  month: 'long',
  year: 'numeric',
});

export function formatIstTime(
  isoDateStr?: string | null,
  mode: '12h' | '24h' | 'full' | 'relative' = '12h'
): string {
  if (!isoDateStr) return '—';

  const date = new Date(isoDateStr);
  if (isNaN(date.getTime())) return '—';

  if (mode === 'relative') {
    const diffSec = Math.floor((Date.now() - date.getTime()) / 1000);
    if (diffSec < 15) return 'Just now';
    if (diffSec < 60) return `${diffSec}s ago`;
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return `${diffMin}m ago`;
    const diffHours = Math.floor(diffMin / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays}d ago`;
  }

  if (mode === '12h') {
    // Resident format: "2:30 PM IST"
    return `${fmt12h.format(date)} IST`;
  }

  if (mode === '24h') {
    // Security/Admin format: "14:30:15 IST"
    return `${fmt24h.format(date)} IST`;
  }

  // Full format: "24 Oct 2026, 14:30 IST"
  return `${fmtDate.format(date)}, ${fmt12h.format(date)} IST`;
}

export function formatMonthGroup(isoDateStr: string): string {
  const date = new Date(isoDateStr);
  if (isNaN(date.getTime())) return 'Unknown Date';
  return fmtMonth.format(date);
}
