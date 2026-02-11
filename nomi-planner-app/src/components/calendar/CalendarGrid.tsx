import { useState, useEffect } from 'react';
import { useDroppable } from '@dnd-kit/core';
import { HOURS_START, HOURS_END, DAYS, COLORS } from '../../lib/constants';
import { formatDate, isSameDay, getToday } from '../../utils/date.utils';
import { CalendarBlock } from './CalendarBlock';
import type { TimeBlock } from '../../types/block.types';

interface CalendarGridProps {
  weekDays: Date[];
  blocks: TimeBlock[];
  projects: any[];
}

export function CalendarGrid({ weekDays, blocks, projects }: CalendarGridProps) {
  const today = getToday();
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update current time every minute
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-w-[800px]">
      {/* Header with Days */}
      <div className="grid grid-cols-[60px_repeat(7,1fr)] bg-white border-b-2 border-border sticky top-0 z-10">
        <div className="border-r border-border" />
        {weekDays.map((day, idx) => {
          const isToday = isSameDay(day, today);
          return (
            <div
              key={idx}
              className={`p-3 text-center border-r border-border ${
                isToday ? 'bg-primary-light' : ''
              }`}
            >
              <div className={`text-xs font-bold uppercase ${isToday ? 'text-primary' : 'text-text-light'}`}>
                {DAYS[idx]}
              </div>
              <div className={`text-lg font-bold ${isToday ? 'text-primary' : 'text-text'}`}>
                {day.getDate()}
              </div>
            </div>
          );
        })}
      </div>

      {/* Time Grid */}
      <div className="grid grid-cols-[60px_repeat(7,1fr)]">
        {Array.from({ length: HOURS_END - HOURS_START }).map((_, hourIdx) => {
          const hour = HOURS_START + hourIdx;

          return (
            <div key={hour} className="contents">
              {/* Time Label */}
              <div className="h-12 px-2 py-1 text-right text-xs text-text-light border-r border-b border-border">
                {String(hour).padStart(2, '0')}:00
              </div>

              {/* Day Cells */}
              {weekDays.map((day, dayIdx) => (
                <CalendarCell
                  key={`${dayIdx}-${hour}`}
                  date={formatDate(day)}
                  hour={hour}
                  blocks={blocks.filter(
                    b => b.date === formatDate(day) && Math.floor(b.start_hour) === hour
                  )}
                  projects={projects}
                />
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface CalendarCellProps {
  date: string;
  hour: number;
  blocks: TimeBlock[];
  projects: any[];
}

function CalendarCell({ date, hour, blocks, projects }: CalendarCellProps) {
  const dropId = `cell-${date}-${hour}`;
  const { setNodeRef, isOver } = useDroppable({ id: dropId });
  const today = getToday();
  const now = new Date();

  // Check if this cell is today and calculate current time position
  const isToday = date === formatDate(today);
  const currentHour = now.getHours();
  const currentMinutes = now.getMinutes();
  const currentTimeInHours = currentHour + currentMinutes / 60;

  // Show time indicator if this is today and we're in the current hour
  const showTimeIndicator = isToday && hour === currentHour && currentTimeInHours >= HOURS_START && currentTimeInHours < HOURS_END;
  const timeIndicatorOffset = showTimeIndicator ? (currentMinutes / 60) * 48 : 0; // 48px per hour

  return (
    <div
      ref={setNodeRef}
      className={`relative h-12 border-r border-b border-border transition-colors ${
        isOver ? 'bg-primary-light' : 'hover:bg-gray-50'
      }`}
    >
      {blocks.map(block => {
        const project = projects.find(p => p.id === block.project_id);
        const color = project ? COLORS[project.color_idx || 0] : COLORS[0];

        return (
          <CalendarBlock
            key={block.id}
            block={block}
            project={project}
            color={color}
          />
        );
      })}

      {/* Current time indicator */}
      {showTimeIndicator && (
        <div
          className="absolute left-0 right-0 z-40 pointer-events-none"
          style={{ top: `${timeIndicatorOffset}px` }}
        >
          <div className="flex items-center">
            <div className="w-2 h-2 rounded-full bg-danger -ml-1" />
            <div className="flex-1 h-0.5 bg-danger" />
          </div>
        </div>
      )}
    </div>
  );
}
