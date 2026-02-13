import { COLORS } from '../../lib/constants';
import { formatTimeFromHour } from '../../utils/date.utils';
import type { TimeBlock } from '../../types/block.types';

interface MonthBlockProps {
  block: TimeBlock;
  project: any;
  isCurrentMonth: boolean;
}

export function MonthBlock({ block, project, isCurrentMonth }: MonthBlockProps) {
  const color = COLORS[project?.color_idx || 0];
  const startTime = formatTimeFromHour(block.start_hour);

  return (
    <div
      className="text-xs px-1.5 py-0.5 rounded truncate cursor-pointer hover:opacity-80 transition-opacity"
      style={{
        backgroundColor: color,
        opacity: isCurrentMonth ? (block.done ? 0.6 : 1) : 0.4,
      }}
      title={`${startTime} - ${project?.name || 'Unknown'} (${block.duration}h)${
        block.description ? ` - ${block.description}` : ''
      }`}
    >
      <div className="flex items-center gap-1">
        <span className="font-semibold text-white text-[10px]">{startTime}</span>
        <span className="text-white truncate text-[10px]">{project?.name || 'Unknown'}</span>
        {block.done && <span className="text-white text-[10px]">✓</span>}
      </div>
    </div>
  );
}
