import type { Project } from '../types/project.types';
import type { TimeBlock } from '../types/block.types';

/**
 * Calculate total hours completed for a project
 */
export function calculateHoursCompleted(blocks: TimeBlock[]): number {
  return blocks
    .filter(block => block.done)
    .reduce((total, block) => total + block.duration, 0);
}

/**
 * Calculate total hours planned for a project
 */
export function calculateHoursPlanned(blocks: TimeBlock[]): number {
  return blocks.reduce((total, block) => total + block.duration, 0);
}

/**
 * Calculate project progress percentage
 */
export function calculateProjectProgress(project: Project, blocks: TimeBlock[]): number {
  if (!project.hours || project.hours === 0) return 0;

  const completed = calculateHoursCompleted(blocks);
  return Math.min(100, Math.round((completed / project.hours) * 100));
}

/**
 * Calculate remaining hours for a project
 * Uses scheduled hours (all blocks) not just completed hours
 */
export function calculateRemainingHours(project: Project, blocks: TimeBlock[]): number {
  const scheduled = calculateHoursPlanned(blocks);
  return Math.max(0, project.hours - scheduled);
}

/**
 * Calculate revenue for a project
 * - Fixed projects: total hours * rate
 * - Hourly projects: completed hours * rate
 */
export function calculateRevenue(project: Project, blocks: TimeBlock[]): number {
  if (project.type === 'fixed') {
    return project.hours * project.rate;
  } else {
    const completed = calculateHoursCompleted(blocks);
    return completed * project.rate;
  }
}

/**
 * Calculate earned revenue (actual work completed)
 */
export function calculateEarnedRevenue(project: Project, blocks: TimeBlock[]): number {
  const completed = calculateHoursCompleted(blocks);
  return completed * project.rate;
}

/**
 * Check if project is approaching hour limit (within 10%)
 */
export function isApproachingLimit(project: Project, blocks: TimeBlock[]): boolean {
  if (project.type !== 'fixed' || !project.hours) return false;

  const remaining = calculateRemainingHours(project, blocks);
  return remaining > 0 && remaining <= project.hours * 0.1;
}

/**
 * Check if project has exceeded hour limit
 */
export function hasExceededLimit(project: Project, blocks: TimeBlock[]): boolean {
  if (project.type !== 'fixed' || !project.hours) return false;

  const remaining = calculateRemainingHours(project, blocks);
  return remaining <= 0;
}

/**
 * Calculate days until deadline
 * Returns negative number if deadline has passed
 */
export function daysUntilDeadline(deadline: string): number {
  const deadlineDate = new Date(deadline);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  deadlineDate.setHours(0, 0, 0, 0);

  const diffTime = deadlineDate.getTime() - today.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}
