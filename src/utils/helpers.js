/**
 * Helper utilities for bilingual text lookup, Bengali numerals, and calendar exports.
 */

const BENGALI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

/** Picks the localized string for `lang`, safely falling back to English or raw string. */
export function t(value, lang = 'en') {
  if (value == null) return '';
  if (typeof value === 'string') return value;
  return value[lang] ?? value.en ?? value.bn ?? '';
}

/** Converts western digits to Bengali digits when `lang === 'bn'`. */
export function formatDigits(input, lang = 'en', padLength = 0) {
  let str = String(input);
  if (padLength > 0) {
    str = str.padStart(padLength, '0');
  }
  if (lang === 'bn') {
    return str.replace(/\d/g, (d) => BENGALI_DIGITS[Number(d)]);
  }
  return str;
}

/** Format an ISO string into compact UTC calendar timestamp `YYYYMMDDTHHMMSSZ`. */
function toCalendarTimestamp(isoString) {
  const date = new Date(isoString);
  return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
}

/** Generates a Google Calendar event creation URL. */
export function buildGoogleCalendarUrl({ title, description, location, isoStart, isoEnd }) {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${toCalendarTimestamp(isoStart)}/${toCalendarTimestamp(isoEnd)}`,
    details: description || '',
    location: location || '',
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/** Downloads an `.ics` file compatible with Apple Calendar, Outlook & Android. */
export function downloadIcsFile({ title, description, location, isoStart, isoEnd, filename }) {
  const escape = (str = '') =>
    str
      .replace(/\\/g, '\\\\')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,')
      .replace(/\n/g, '\\n');

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Royal Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${Date.now()}-${Math.random().toString(36).slice(2)}@royalwedding`,
    `DTSTAMP:${toCalendarTimestamp(new Date().toISOString())}`,
    `DTSTART:${toCalendarTimestamp(isoStart)}`,
    `DTEND:${toCalendarTimestamp(isoEnd)}`,
    `SUMMARY:${escape(title)}`,
    `DESCRIPTION:${escape(description)}`,
    `LOCATION:${escape(location)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${filename || 'wedding-event'}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
