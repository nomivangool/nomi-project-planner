import { useState, useMemo } from 'react';
import { DndContext, DragOverlay } from '@dnd-kit/core';
import type { DragEndEvent, DragStartEvent } from '@dnd-kit/core';
import { startOfWeek, addDays, formatDate, formatDateShort, getDaysInWeek } from '../../utils/date.utils';
import { CalendarGrid } from './CalendarGrid';
import { CalendarSidebar } from './CalendarSidebar';
import { useBlocks } from '../../hooks/useBlocks';
import { useProjects } from '../../hooks/useProjects';
import { useUpdateBlock, useCreateBlock } from '../../hooks/useBlocks';
import type { TimeBlock } from '../../types/block.types';

export function Calendar() {
  const [currentWeekStart, setCurrentWeekStart] = useState(() => startOfWeek(new Date()));
  const [activeBlock, setActiveBlock] = useState<TimeBlock | null>(null);

  const { data: blocks = [] } = useBlocks();
  const { data: projects = [] } = useProjects();
  const updateBlock = useUpdateBlock();
  const createBlock = useCreateBlock();

  const weekDays = useMemo(() => getDaysInWeek(currentWeekStart), [currentWeekStart]);
  const weekEnd = addDays(currentWeekStart, 6);

  // Filter blocks for current week
  const weekBlocks = useMemo(() => {
    const startDate = formatDate(currentWeekStart);
    const endDate = formatDate(weekEnd);

    return blocks.filter(block => {
      return block.date >= startDate && block.date <= endDate;
    });
  }, [blocks, currentWeekStart, weekEnd]);

  const handlePrevWeek = () => {
    setCurrentWeekStart(prev => addDays(prev, -7));
  };

  const handleNextWeek = () => {
    setCurrentWeekStart(prev => addDays(prev, 7));
  };

  const handleToday = () => {
    setCurrentWeekStart(startOfWeek(new Date()));
  };

  const handleDragStart = (event: DragStartEvent) => {
    const block = blocks.find(b => b.id === event.active.id);
    if (block) {
      setActiveBlock(block);
    } else {
      // If not a block, it might be a project being dragged from sidebar
      setActiveBlock(null);
    }
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    setActiveBlock(null);

    const { active, over } = event;
    if (!over) return;

    const blockId = active.id as string;
    const block = blocks.find(b => b.id === blockId);

    if (!block) {
      // This is a new block being dragged from sidebar (project)
      const projectId = active.id as string;
      const dropId = over.id as string;

      // Parse dropId format: "cell-YYYY-MM-DD-HH"
      // Remove "cell-" prefix and split remaining parts
      const parts = dropId.replace('cell-', '').split('-');
      // Last part is hour, rest is date
      const hour = parts[parts.length - 1];
      const date = parts.slice(0, -1).join('-');

      if (date && hour) {
        await createBlock.mutateAsync({
          project_id: projectId,
          task_id: null,
          date,
          start_hour: parseFloat(hour),
          duration: 1, // Default 1 hour
          description: null,
          done: false,
        });
      }
      return;
    }

    // Moving existing block
    const dropId = over.id as string;

    // Parse dropId format: "cell-YYYY-MM-DD-HH"
    const parts = dropId.replace('cell-', '').split('-');
    const hour = parts[parts.length - 1];
    const date = parts.slice(0, -1).join('-');

    if (date && hour) {
      await updateBlock.mutateAsync({
        id: blockId,
        data: {
          date,
          start_hour: parseFloat(hour),
        },
      });
    }
  };

  return (
    <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="flex flex-col h-screen">
        {/* Calendar Header */}
        <div className="bg-white border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button onClick={handlePrevWeek} className="btn btn-secondary btn-sm">
                ‹
              </button>
              <h2 className="text-lg font-bold text-text min-w-[250px] text-center">
                {formatDateShort(currentWeekStart)} — {formatDateShort(weekEnd)}, {weekEnd.getFullYear()}
              </h2>
              <button onClick={handleNextWeek} className="btn btn-secondary btn-sm">
                ›
              </button>
              <button onClick={handleToday} className="btn btn-secondary btn-sm">
                Today
              </button>
            </div>
          </div>
        </div>

        {/* Calendar Body with Sidebar */}
        <div className="flex flex-1 overflow-hidden">
          {/* Main Calendar Grid */}
          <div className="flex-1 overflow-auto">
            <CalendarGrid
              weekDays={weekDays}
              blocks={weekBlocks}
              projects={projects}
            />
          </div>

          {/* Sidebar with Projects */}
          <CalendarSidebar projects={projects} />
        </div>

        {/* Drag Overlay */}
        <DragOverlay>
          {activeBlock && (() => {
            const project = projects.find(p => p.id === activeBlock.project_id);
            return (
              <div className="bg-primary text-white px-4 py-3 rounded-custom shadow-custom-lg opacity-90 min-w-[200px]">
                <div className="font-bold text-sm">{project?.name || 'Block'}</div>
                <div className="text-xs opacity-90 mt-1">
                  {activeBlock.duration}h
                  {activeBlock.description && ` • ${activeBlock.description}`}
                </div>
              </div>
            );
          })()}
        </DragOverlay>
      </div>
    </DndContext>
  );
}
