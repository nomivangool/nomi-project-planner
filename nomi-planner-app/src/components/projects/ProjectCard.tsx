import { useMemo } from 'react';
import { COLORS } from '../../lib/constants';
import { useBlocks } from '../../hooks/useBlocks';
import {
  calculateHoursCompleted,
  calculateProjectProgress,
  calculateRevenue,
  calculateRemainingHours,
} from '../../utils/calculations.utils';
import type { Project } from '../../types/project.types';

interface ProjectCardProps {
  project: Project & { client_name?: string };
  onEdit: () => void;
}

export function ProjectCard({ project, onEdit }: ProjectCardProps) {
  const { data: allBlocks = [] } = useBlocks();

  const stats = useMemo(() => {
    const projectBlocks = allBlocks.filter(b => b.project_id === project.id);
    const completed = calculateHoursCompleted(projectBlocks);
    const progress = calculateProjectProgress(project, projectBlocks);
    const revenue = calculateRevenue(project, projectBlocks);
    const remaining = calculateRemainingHours(project, projectBlocks);

    return { completed, progress, revenue, remaining };
  }, [project, allBlocks]);

  const color = COLORS[project.color_idx || 0];

  return (
    <div
      className="bg-white rounded-custom p-5 shadow-custom border-l-4 transition-all duration-200 hover:-translate-y-1 hover:shadow-custom-lg cursor-pointer"
      style={{ borderLeftColor: color }}
      onClick={onEdit}
    >
      <h3 className="text-lg font-bold text-text mb-1">{project.name}</h3>
      <p className="text-sm text-text-light mb-3">{project.client_name || 'No client'}</p>

      <div className="flex flex-wrap gap-2 mb-3">
        <span className="px-2 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
          {stats.completed}h / {project.hours || '∞'}h
        </span>
        <span className="px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800">
          €{project.rate}/h
        </span>
        {project.deadline && (
          <span className="px-2 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-800">
            📅 {new Date(project.deadline).toLocaleDateString()}
          </span>
        )}
        <span
          className="px-2 py-1 rounded-full text-xs font-semibold"
          style={{
            backgroundColor: project.type === 'fixed' ? '#EDE9FE' : '#DBEAFE',
            color: project.type === 'fixed' ? '#5B3FD4' : '#1D4ED8',
          }}
        >
          {project.type === 'fixed' ? 'Fixed' : 'Hourly'}
        </span>
      </div>

      {project.hours > 0 && (
        <>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden mb-2">
            <div
              className="h-full transition-all duration-500 rounded-full"
              style={{
                width: `${stats.progress}%`,
                backgroundColor: color,
              }}
            />
          </div>
          <div className="flex justify-between text-xs text-text-light">
            <span>{stats.progress}% complete</span>
            <span>{stats.remaining.toFixed(1)}h remaining</span>
          </div>
        </>
      )}

      <div className="mt-3 pt-3 border-t border-border">
        <span className="text-lg font-bold text-success">
          €{stats.revenue.toLocaleString()}
        </span>
        <span className="text-xs text-text-light ml-1">
          {project.type === 'fixed' ? 'total' : 'earned'}
        </span>
      </div>
    </div>
  );
}
