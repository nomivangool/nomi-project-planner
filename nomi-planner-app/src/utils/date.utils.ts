import { format, startOfWeek as dateFnsStartOfWeek, addDays as dateFnsAddDays } from 'date-fns';

/**
 * Get the Monday of the week for a given date
 */
export function startOfWeek(date: Date): Date {
  return dateFnsStartOfWeek(date, { weekStartsOn: 1 }); // 1 = Monday
}

/**
 * Add days to a date
 */
export function addDays(date: Date, days: number): Date {
  return dateFnsAddDays(date, days);
}

/**
 * Format date as ISO string (YYYY-MM-DD)
 */
export function formatDate(date: Date): string {
  return format(date, 'yyyy-MM-dd');
}

/**
 * Format date as short string (e.g., "Jan 15")
 */
export function formatDateShort(date: Date): string {
  return format(date, 'MMM d');
}

/**
 * Format month and year (e.g., "January 2026")
 */
export function formatMonth(date: Date): string {
  return format(date, 'MMMM yyyy');
}

/**
 * Get array of 7 dates starting from a week's Monday
 */
export function getDaysInWeek(weekStart: Date): Date[] {
  return Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
}

/**
 * Check if two dates are the same day
 */
export function isSameDay(date1: Date, date2: Date): boolean {
  return formatDate(date1) === formatDate(date2);
}

/**
 * Get today's date at midnight
 */
export function getToday(): Date {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today;
}
