import { useState, useMemo, useEffect } from 'react';
import { DndContext, DragOverlay } from '@dnd-kit/core';
import type { DragEndEvent, DragStartEvent } from '@dnd-kit/core';
import {
  startOfWeek,
  addDays,
  formatDate,
  formatDateShort,
  getDaysInWeek,
  formatMonth,
  addMonths,
  startOfMonth,
  getMonthCalendarDates,
} from '../../utils/date.utils';
import { CalendarGrid } from './CalendarGrid';
import { CalendarSidebar } from './CalendarSidebar';
import { MonthView } from './MonthView';
import { ViewTabs } from './ViewTabs';
import { useBlocks } from '../../hooks/useBlocks';
import { useProjects } from '../../hooks/useProjects';
import { useUpdateBlock, useCreateBlock } from '../../hooks/useBlocks';
import type { TimeBlock } from '../../types/block.types';

export function Calendar() {
  // View mode state with localStorage persistence
  const [viewMode, setViewMode] = useState<'week' | 'month'>(() => {
    const saved = localStorage.getItem('calendarViewMode');
    return (saved as 'week' | 'month') || 'week';
  });

  const [currentDate, setCurrentDate] = useState(() => startOfWeek(new Date()));
  const [activeBlock, setActiveBlock] = useState<TimeBlock | null>(null);

  // Persist view mode preference
  useEffect(() => {
    localStorage.setItem('calendarViewMode', viewMode);
  }, [viewMode]);

  const { data: blocks = [] } = useBlocks();
  const { data: projects = [] } = useProjects();
  const updateBlock = useUpdateBlock();
  const createBlock = useCreateBlock();

  // Calculate current week/month ranges
  const weekStart = useMemo(() => startOfWeek(currentDate), [currentDate]);
  const weekDays = useMemo(() => getDaysInWeek(weekStart), [weekStart]);
  const weekEnd = addDays(weekStart, 6);

  // Filter blocks for current week
  const weekBlocks = useMemo(() => {
    const startDate = formatDate(weekStart);
    const endDate = formatDate(weekEnd);

    return blocks.filter(block => {
      return block.date >= startDate && block.date <= endDate;
    });
  }, [blocks, weekStart, weekEnd]);

  // Filter blocks for current month
  const monthBlocks = useMemo(() => {
    const monthDates = getMonthCalendarDates(currentDate);
    const startDate = formatDate(monthDates[0]);
    const endDate = formatDate(monthDates[monthDates.length - 1]);

    return blocks.filter(block => {
      return block.date >= startDate && block.date <= endDate;
    });
  }, [blocks, currentDate]);

  const handlePrevious = () => {
    if (viewMode === 'week') {
      setCurrentDate(prev => addDays(prev, -7));
    } else {
      setCurrentDate(prev => addMonths(prev, -1));
    }
  };

  const handleNext = () => {
    if (viewMode === 'week') {
      setCurrentDate(prev => addDays(prev, 7));
    } else {
      setCurrentDate(prev => addMonths(prev, 1));
    }
  };

  const handleToday = () => {
    const today = new Date();
    if (viewMode === 'week') {
      setCurrentDate(startOfWeek(today));
    } else {
      setCurrentDate(startOfMonth(today));
    }
  };

  const handleDayClick = (date: Date) => {
    setCurrentDate(startOfWeek(date));
    setViewMode('week');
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
    if (!over) {
      console.log('No drop target');
      return;
    }

    const blockId = active.id as string;
    const block = blocks.find(b => b.id === blockId);

    console.log('Drag end:', { blockId, hasBlock: !!block, totalBlocks: blocks.length });

    if (!block) {
      // This is a new block being dragged from sidebar (project)
      const projectId = active.id as string;
      const dropId = over.id as string;

      console.log('Creating new block for project:', projectId);

      // Parse dropId format: "cell-YYYY-MM-DD-HH" where HH can be decimal (e.g., 9.25 for 9:15)
      // Remove "cell-" prefix and split remaining parts
      const parts = dropId.replace('cell-', '').split('-');
      // Last part is hour (including quarter hour as decimal), rest is date
      const hour = parts[parts.length - 1];
      const date = parts.slice(0, -1).join('-');

      if (date && hour) {
        try {
          await createBlock.mutateAsync({
            project_id: projectId,
            task_id: null,
            date,
            start_hour: parseFloat(hour),
            duration: 0.5, // Default 30 minutes
            description: null,
            done: false,
          });
          console.log('Block created successfully');
        } catch (error) {
          console.error('Failed to create block:', error);
        }
      }
      return;
    }

    // Moving existing block
    const dropId = over.id as string;

    console.log('Moving existing block:', blockId);

    // Parse dropId format: "cell-YYYY-MM-DD-HH"
    const parts = dropId.replace('cell-', '').split('-');
    const hour = parts[parts.length - 1];
    const date = parts.slice(0, -1).join('-');

    if (date && hour) {
      try {
        await updateBlock.mutateAsync({
          id: blockId,
          data: {
            date,
            start_hour: parseFloat(hour),
          },
        });
        console.log('Block moved successfully');
      } catch (error) {
        console.error('Failed to move block:', error);
      }
    }
  };

  return (
    <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="flex flex-col h-screen">
        {/* Calendar Header */}
        <div className="bg-white border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <ViewTabs activeView={viewMode} onViewChange={setViewMode} />
              <button onClick={handlePrevious} className="btn btn-secondary btn-sm">
                ‹
              </button>
              <h2 className="text-lg font-bold text-text min-w-[250px] text-center">
                {viewMode === 'week'
                  ? `${formatDateShort(weekStart)} — ${formatDateShort(weekEnd)}, ${weekEnd.getFullYear()}`
                  : formatMonth(currentDate)}
              </h2>
              <button onClick={handleNext} className="btn btn-secondary btn-sm">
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
          {/* Main Calendar View */}
          <div className="flex-1 overflow-auto">
            {viewMode === 'week' ? (
              <CalendarGrid
                weekDays={weekDays}
                blocks={weekBlocks}
                projects={projects}
              />
            ) : (
              <MonthView
                currentDate={currentDate}
                blocks={monthBlocks}
                projects={projects}
                onDayClick={handleDayClick}
              />
            )}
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
