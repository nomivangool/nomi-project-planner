import {
  format,
  startOfWeek as dateFnsStartOfWeek,
  addDays as dateFnsAddDays,
  startOfMonth as dateFnsStartOfMonth,
  endOfMonth as dateFnsEndOfMonth,
  addMonths as dateFnsAddMonths,
  getDaysInMonth as dateFnsGetDaysInMonth
} from 'date-fns';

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

/**
 * Get the first day of the month for a given date
 */
export function startOfMonth(date: Date): Date {
  return dateFnsStartOfMonth(date);
}

/**
 * Get the last day of the month for a given date
 */
export function endOfMonth(date: Date): Date {
  return dateFnsEndOfMonth(date);
}

/**
 * Add months to a date
 */
export function addMonths(date: Date, months: number): Date {
  return dateFnsAddMonths(date, months);
}

/**
 * Get total days in a specific month
 */
export function getDaysInMonth(date: Date): number {
  return dateFnsGetDaysInMonth(date);
}

/**
 * Get the calendar grid dates for month view
 * Returns 35 or 42 dates to fill a 5-6 week grid
 * Starts on Monday and includes previous/next month padding
 */
export function getMonthCalendarDates(date: Date): Date[] {
  const firstDay = startOfMonth(date);
  const lastDay = endOfMonth(date);

  // Get the Monday of the week containing the first day
  const startDate = startOfWeek(firstDay);

  // Get the Sunday of the week containing the last day
  // (we need to go to the next Monday, then back 1 day)
  const endWeekStart = startOfWeek(lastDay);
  const endDate = addDays(endWeekStart, 6);

  // Calculate total days needed
  const diffDays = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)) + 1;

  // Generate array of dates
  return Array.from({ length: diffDays }, (_, i) => addDays(startDate, i));
}

/**
 * Check if two dates are in the same month
 */
export function isSameMonth(date1: Date, date2: Date): boolean {
  return format(date1, 'yyyy-MM') === format(date2, 'yyyy-MM');
}

/**
 * Get blocks for a specific date
 */
export function getBlocksForDate(blocks: any[], date: Date): any[] {
  const dateStr = formatDate(date);
  return blocks.filter(block => block.date === dateStr);
}

/**
 * Format hour number to time string (e.g., 9.25 → "9:15", 14.5 → "14:30")
 */
export function formatTimeFromHour(hour: number): string {
  const hours = Math.floor(hour);
  const minutes = Math.round((hour % 1) * 60);
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
}
