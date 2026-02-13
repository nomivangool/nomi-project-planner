import { useMemo } from 'react';
import { MonthBlock } from './MonthBlock';
import type { TimeBlock } from '../../types/block.types';

interface MonthDayCellProps {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  blocks: TimeBlock[];
  projects: any[];
  onClick: () => void;
}

const MAX_VISIBLE_BLOCKS = 3;

export function MonthDayCell({
  date,
  isCurrentMonth,
  isToday,
  blocks,
  projects,
  onClick,
}: MonthDayCellProps) {
  // Sort blocks by start time
  const sortedBlocks = useMemo(
    () => blocks.sort((a, b) => a.start_hour - b.start_hour),
    [blocks]
  );

  const visibleBlocks = sortedBlocks.slice(0, MAX_VISIBLE_BLOCKS);
  const remainingCount = Math.max(0, sortedBlocks.length - MAX_VISIBLE_BLOCKS);

  return (
    <div
      onClick={onClick}
      className={`
        relative border rounded-custom-sm p-2 cursor-pointer
        transition-all hover:shadow-custom
        ${isCurrentMonth ? 'bg-white' : 'bg-gray-50'}
        ${isToday ? 'ring-2 ring-primary bg-primary-light' : 'border-border'}
      `}
    >
      {/* Day Number */}
      <div
        className={`text-sm font-bold mb-2 ${
          isToday
            ? 'text-primary'
            : isCurrentMonth
            ? 'text-text'
            : 'text-text-light'
        }`}
      >
        {date.getDate()}
      </div>

      {/* Mini Blocks */}
      <div className="space-y-1">
        {visibleBlocks.map((block) => (
          <MonthBlock
            key={block.id}
            block={block}
            project={projects.find((p) => p.id === block.project_id)}
            isCurrentMonth={isCurrentMonth}
          />
        ))}

        {/* More Count */}
        {remainingCount > 0 && (
          <div className="text-xs text-text-light px-1">
            +{remainingCount} more
          </div>
        )}
      </div>
    </div>
  );
}
