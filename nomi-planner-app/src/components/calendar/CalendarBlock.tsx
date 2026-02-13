import { useState, useRef } from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { useUpdateBlock, useDeleteBlock } from '../../hooks/useBlocks';
import { BlockModal } from './BlockModal';
import type { TimeBlock } from '../../types/block.types';

interface CalendarBlockProps {
  block: TimeBlock;
  project: any;
  color: string;
}

export function CalendarBlock({ block, project, color }: CalendarBlockProps) {
  const [isResizing, setIsResizing] = useState(false);
  const [tempDuration, setTempDuration] = useState(block.duration);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const blockRef = useRef<HTMLDivElement>(null);
  const startYRef = useRef(0);
  const startDurationRef = useRef(block.duration);
  const isDraggingRef = useRef(false);

  const updateBlock = useUpdateBlock();
  const deleteBlock = useDeleteBlock();

  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: block.id,
    disabled: isResizing, // Disable dragging while resizing
    onDragStart: () => {
      isDraggingRef.current = true;
    },
    onDragEnd: () => {
      // Reset dragging flag after a short delay to prevent click event
      setTimeout(() => {
        isDraggingRef.current = false;
      }, 100);
    },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    backgroundColor: color,
    opacity: block.done ? 0.6 : 1,
    textDecoration: block.done ? 'line-through' : 'none',
    transition: 'opacity 0.2s ease, text-decoration 0.2s ease',
  };

  // Calculate position and height based on start_hour and duration
  const startOffset = (block.start_hour % 1) * 48; // 48px per hour
  const currentDuration = isResizing ? tempDuration : block.duration;
  const height = currentDuration * 48 - 4; // -4 for spacing

  const handleResizeStart = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault(); // Prevent drag from starting
    setIsResizing(true);
    startYRef.current = e.clientY;
    startDurationRef.current = block.duration;

    const handleMouseMove = (moveEvent: MouseEvent) => {
      const deltaY = moveEvent.clientY - startYRef.current;
      const deltaDuration = deltaY / 48; // 48px = 1 hour
      let newDuration = startDurationRef.current + deltaDuration;

      // Snap to 0.25 hour (15 minute) increments
      newDuration = Math.round(newDuration * 4) / 4;

      // Min 0.25 hours (15 min), max 8 hours
      newDuration = Math.max(0.25, Math.min(8, newDuration));

      setTempDuration(newDuration);
    };

    const handleMouseUp = async () => {
      setIsResizing(false);

      if (tempDuration !== block.duration) {
        await updateBlock.mutateAsync({
          id: block.id,
          data: { duration: tempDuration },
        });
      }

      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  const handleBlockClick = (e: React.MouseEvent) => {
    // Don't open modal if we're dragging or resizing
    if (isDraggingRef.current || isResizing) return;

    // Don't open if clicking the resize handle or delete button
    if ((e.target as HTMLElement).closest('[data-resize-handle]')) return;
    if ((e.target as HTMLElement).closest('[data-delete-button]')) return;

    setIsModalOpen(true);
  };

  const handleDelete = async (e: React.MouseEvent) => {
    console.log('Delete button clicked', block.id);
    e.stopPropagation();
    e.preventDefault();

    const confirmed = confirm('Delete this time block?');
    console.log('User confirmed:', confirmed);

    if (confirmed) {
      try {
        console.log('Calling deleteBlock.mutateAsync');
        await deleteBlock.mutateAsync(block.id);
        console.log('Delete completed successfully');
      } catch (error) {
        console.error('Delete failed:', error);
      }
    }
  };

  return (
    <>
      <div
        ref={(node) => {
          setNodeRef(node);
          if (node) blockRef.current = node;
        }}
        style={{
          ...style,
          position: 'absolute',
          top: `${startOffset}px`,
          left: '2px',
          right: '2px',
          height: `${height}px`,
          zIndex: isDragging || isResizing ? 50 : 10,
        }}
        className={`group rounded px-2 py-1 text-white text-xs font-semibold shadow-md hover:shadow-lg transition-shadow overflow-hidden ${
          isDragging || isResizing ? 'opacity-50' : ''
        } ${!isResizing ? 'cursor-grab active:cursor-grabbing' : ''}`}
        onClick={handleBlockClick}
        {...(!isResizing ? listeners : {})}
        {...(!isResizing ? attributes : {})}
      >
      <div className="flex items-start justify-between gap-1">
        <div className="truncate flex-1">{project?.name || 'Unknown Project'}</div>
        <div className="flex items-center gap-1 flex-shrink-0">
          {block.done && (
            <div className="w-4 h-4 rounded-full bg-white bg-opacity-30 flex items-center justify-center">
              <span className="text-[10px]">✓</span>
            </div>
          )}
          <button
            type="button"
            data-delete-button
            onClick={handleDelete}
            onMouseDown={(e) => {
              e.stopPropagation();
              e.preventDefault();
            }}
            onPointerDown={(e) => {
              e.stopPropagation();
              e.preventDefault();
            }}
            className="w-4 h-4 rounded flex items-center justify-center hover:bg-white hover:bg-opacity-30 transition-colors opacity-0 group-hover:opacity-100 relative z-50 pointer-events-auto"
            title="Delete block"
          >
            <span className="text-[10px] leading-none pointer-events-none">×</span>
          </button>
        </div>
      </div>
      {block.description && (
        <div className="text-[10px] opacity-90 truncate">{block.description}</div>
      )}

      {/* Duration display */}
      <div className="text-[10px] opacity-75 mt-1">
        {currentDuration}h
      </div>

      {/* Resize Handle */}
      <div
        data-resize-handle
        onMouseDown={handleResizeStart}
        onPointerDown={(e) => e.stopPropagation()}
        className="absolute bottom-0 left-0 right-0 h-3 cursor-ns-resize hover:bg-white hover:bg-opacity-20 transition-colors group"
        style={{ zIndex: 100, touchAction: 'none' }}
      >
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-1 bg-white opacity-50 group-hover:opacity-100 rounded-full" />
      </div>
    </div>

    <BlockModal
      isOpen={isModalOpen}
      onClose={() => setIsModalOpen(false)}
      block={block}
      project={project}
      color={color}
    />
  </>
  );
}
