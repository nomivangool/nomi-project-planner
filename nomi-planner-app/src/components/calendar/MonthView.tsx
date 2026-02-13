import { useMemo } from 'react';
import { MonthDayCell } from './MonthDayCell';
import { DAYS } from '../../lib/constants';
import {
  getMonthCalendarDates,
  isSameMonth,
  isSameDay,
  getToday,
  formatDate,
  getBlocksForDate,
} from '../../utils/date.utils';
import type { TimeBlock } from '../../types/block.types';

interface MonthViewProps {
  currentDate: Date;
  blocks: TimeBlock[];
  projects: any[];
  onDayClick: (date: Date) => void;
}

function DayHeader({ day }: { day: string }) {
  return (
    <div className="text-center py-2 text-xs font-bold text-text-light uppercase">
      {day}
    </div>
  );
}

export function MonthView({
  currentDate,
  blocks,
  projects,
  onDayClick,
}: MonthViewProps) {
  const monthDates = useMemo(
    () => getMonthCalendarDates(currentDate),
    [currentDate]
  );
  const today = getToday();

  return (
    <div className="flex-1 overflow-auto p-4">
      {/* Day Headers */}
      <div className="grid grid-cols-7 mb-2">
        {DAYS.map((day) => (
          <DayHeader key={day} day={day} />
        ))}
      </div>

      {/* Month Grid: 5-6 rows × 7 columns */}
      <div
        className="grid grid-cols-7 gap-2 auto-rows-fr"
        style={{ height: 'calc(100vh - 200px)' }}
      >
        {monthDates.map((date) => (
          <MonthDayCell
            key={formatDate(date)}
            date={date}
            isCurrentMonth={isSameMonth(date, currentDate)}
            isToday={isSameDay(date, today)}
            blocks={getBlocksForDate(blocks, date)}
            projects={projects}
            onClick={() => onDayClick(date)}
          />
        ))}
      </div>
    </div>
  );
}
