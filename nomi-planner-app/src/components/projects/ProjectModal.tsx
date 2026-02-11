import { useState, useEffect, FormEvent } from 'react';
import { Modal } from '../shared/Modal';
import { ColorPicker } from './ColorPicker';
import { useCreateProject, useUpdateProject, useDeleteProject } from '../../hooks/useProjects';
import { useClients } from '../../hooks/useClients';
import type { Project } from '../../types/project.types';
import toast from 'react-hot-toast';

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  project?: Project | null;
}

export function ProjectModal({ isOpen, onClose, project }: ProjectModalProps) {
  const [name, setName] = useState('');
  const [clientId, setClientId] = useState('');
  const [type, setType] = useState<'fixed' | 'hourly'>('fixed');
  const [hours, setHours] = useState('');
  const [rate, setRate] = useState('');
  const [deadline, setDeadline] = useState('');
  const [notes, setNotes] = useState('');
  const [colorIdx, setColorIdx] = useState(0);

  const { data: clients = [] } = useClients();
  const createProject = useCreateProject();
  const updateProject = useUpdateProject();
  const deleteProject = useDeleteProject();

  // Pre-fill form when editing
  useEffect(() => {
    if (project) {
      setName(project.name);
      setClientId(project.client_id);
      setType(project.type);
      setHours(project.hours?.toString() || '');
      setRate(project.rate?.toString() || '');
      setDeadline(project.deadline || '');
      setNotes(project.notes || '');
      setColorIdx(project.color_idx);
    } else {
      // Reset form for new project
      setName('');
      setClientId(clients[0]?.id || '');
      setType('fixed');
      setHours('');
      setRate('');
      setDeadline('');
      setNotes('');
      setColorIdx(0);
    }
  }, [project, isOpen, clients]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.error('Please enter a project name');
      return;
    }

    if (!clientId) {
      toast.error('Please select a client');
      return;
    }

    const projectData = {
      name: name.trim(),
      client_id: clientId,
      type,
      hours: parseFloat(hours) || 0,
      rate: parseFloat(rate) || 0,
      deadline: deadline || null,
      notes: notes.trim() || null,
      color_idx: colorIdx,
    };

    if (project) {
      await updateProject.mutateAsync({ id: project.id, data: projectData });
    } else {
      await createProject.mutateAsync(projectData);
    }

    onClose();
  };

  const handleDelete = async () => {
    if (!project) return;

    if (window.confirm('Delete this project and all its time blocks?')) {
      await deleteProject.mutateAsync(project.id);
      onClose();
    }
  };

  if (clients.length === 0 && !project) {
    return (
      <Modal isOpen={isOpen} onClose={onClose} title="Create Client First">
        <div className="text-center py-4">
          <p className="text-text-light mb-4">
            You need to create a client before adding projects.
          </p>
          <button onClick={onClose} className="btn btn-primary">
            OK
          </button>
        </div>
      </Modal>
    );
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={project ? 'Edit Project' : 'New Project'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-text-light mb-1">
            Client *
          </label>
          <select
            value={clientId}
            onChange={(e) => setClientId(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
            required
          >
            <option value="">Select a client...</option>
            {clients.map((client) => (
              <option key={client.id} value={client.id}>
                {client.name} {client.company ? `(${client.company})` : ''}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-text-light mb-1">
            Project Name *
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="e.g. Website Redesign"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-text-light mb-1">
            Color
          </label>
          <ColorPicker selectedColorIdx={colorIdx} onColorSelect={setColorIdx} />
        </div>

        <div>
          <label className="block text-sm font-semibold text-text-light mb-1">
            Pricing Model
          </label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value as 'fixed' | 'hourly')}
            className="w-full px-3 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="fixed">Fixed Quote (total hours)</option>
            <option value="hourly">Hourly (log as you go)</option>
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-text-light mb-1">
              Total Hours
            </label>
            <input
              type="number"
              value={hours}
              onChange={(e) => setHours(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="40"
              min="0"
              step="0.5"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-text-light mb-1">
              Hourly Rate (€)
            </label>
            <input
              type="number"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="85"
              min="0"
              step="5"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-text-light mb-1">
            Deadline
          </label>
          <input
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-text-light mb-1">
            Notes
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
            rows={2}
            placeholder="Optional notes..."
          />
        </div>

        <div className="flex gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="btn btn-secondary flex-1"
          >
            Cancel
          </button>
          {project && (
            <button
              type="button"
              onClick={handleDelete}
              className="btn btn-danger"
            >
              Delete
            </button>
          )}
          <button
            type="submit"
            className="btn btn-primary flex-1"
            disabled={createProject.isPending || updateProject.isPending}
          >
            {createProject.isPending || updateProject.isPending ? 'Saving...' : 'Save'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
