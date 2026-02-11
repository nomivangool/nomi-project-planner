import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { COLORS } from '../../lib/constants';

interface CalendarSidebarProps {
  projects: any[];
}

export function CalendarSidebar({ projects }: CalendarSidebarProps) {
  return (
    <div className="w-80 bg-white border-l border-border overflow-y-auto">
      <div className="p-4 border-b border-border sticky top-0 bg-white z-10">
        <h3 className="font-bold text-text">Projects</h3>
        <p className="text-xs text-text-light mt-1">
          Drag projects to the calendar to create time blocks
        </p>
      </div>

      <div className="p-4 space-y-2">
        {projects.length === 0 ? (
          <div className="text-center py-8 text-text-light text-sm">
            No projects yet.
            <br />
            Create a project first!
          </div>
        ) : (
          projects.map(project => (
            <DraggableProject key={project.id} project={project} />
          ))
        )}
      </div>
    </div>
  );
}

function DraggableProject({ project }: { project: any }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: project.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
  };

  const color = COLORS[project.color_idx || 0];

  return (
    <div
      ref={setNodeRef}
      style={{ ...style, borderLeftColor: color }}
      className={`p-3 rounded-lg border-l-4 bg-gray-50 hover:bg-gray-100 cursor-grab active:cursor-grabbing transition-all ${
        isDragging ? 'opacity-50' : ''
      }`}
      {...listeners}
      {...attributes}
    >
      <div className="font-semibold text-sm text-text truncate">{project.name}</div>
      {project.client_name && (
        <div className="text-xs text-text-light truncate mt-1">{project.client_name}</div>
      )}
      <div className="flex gap-1 mt-2">
        <span className="text-xs px-2 py-0.5 bg-white rounded">
          {project.hours || '∞'}h
        </span>
        <span className="text-xs px-2 py-0.5 bg-white rounded">
          €{project.rate}/h
        </span>
      </div>
    </div>
  );
}
