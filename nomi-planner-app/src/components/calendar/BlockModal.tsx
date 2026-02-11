import { Fragment, useState, useEffect } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { useUpdateBlock, useDeleteBlock } from '../../hooks/useBlocks';
import type { TimeBlock } from '../../types/block.types';

interface BlockModalProps {
  isOpen: boolean;
  onClose: () => void;
  block: TimeBlock | null;
  project: any;
  color: string;
}

export function BlockModal({ isOpen, onClose, block, project, color }: BlockModalProps) {
  const [description, setDescription] = useState('');
  const [duration, setDuration] = useState(1);
  const [startHour, setStartHour] = useState(9);
  const [done, setDone] = useState(false);

  const updateBlock = useUpdateBlock();
  const deleteBlock = useDeleteBlock();

  useEffect(() => {
    if (block) {
      setDescription(block.description || '');
      setDuration(block.duration);
      setStartHour(block.start_hour);
      setDone(block.done);
    }
  }, [block]);

  if (!block) return null;

  const handleSave = async () => {
    await updateBlock.mutateAsync({
      id: block.id,
      data: {
        description: description.trim() || null,
        duration,
        start_hour: startHour,
        done,
      },
    });
    onClose();
  };

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this time block?')) {
      await deleteBlock.mutateAsync(block.id);
      onClose();
    }
  };

  const handleToggleDone = async () => {
    const newDone = !done;
    setDone(newDone);
    await updateBlock.mutateAsync({
      id: block.id,
      data: { done: newDone },
    });
  };

  // Generate hour options (0-23)
  const hourOptions = Array.from({ length: 24 }, (_, i) => i);

  // Generate duration options (0.5 to 8 hours in 0.5 increments)
  const durationOptions = Array.from({ length: 16 }, (_, i) => (i + 1) * 0.5);

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black bg-opacity-25" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-custom bg-white p-6 shadow-custom-lg transition-all">
                {/* Header with project color indicator */}
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className="w-1 h-12 rounded-full"
                    style={{ backgroundColor: color }}
                  />
                  <div className="flex-1">
                    <Dialog.Title className="text-lg font-bold text-text">
                      {project?.name || 'Unknown Project'}
                    </Dialog.Title>
                    {project?.client_name && (
                      <p className="text-sm text-text-light">{project.client_name}</p>
                    )}
                  </div>
                  <button
                    onClick={handleToggleDone}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                      done
                        ? 'bg-success text-white'
                        : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                    }`}
                  >
                    {done ? '✓ Done' : 'Mark Done'}
                  </button>
                </div>

                {/* Form */}
                <div className="space-y-4">
                  {/* Date and Time Info */}
                  <div className="bg-gray-50 rounded-custom-sm p-3">
                    <p className="text-sm text-text-light">
                      <span className="font-semibold">Date:</span> {block.date}
                    </p>
                  </div>

                  {/* Start Hour */}
                  <div>
                    <label className="block text-sm font-semibold text-text mb-2">
                      Start Time
                    </label>
                    <select
                      value={startHour}
                      onChange={(e) => setStartHour(parseFloat(e.target.value))}
                      className="input w-full"
                    >
                      {hourOptions.map((hour) => (
                        <option key={hour} value={hour}>
                          {String(hour).padStart(2, '0')}:00
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Duration */}
                  <div>
                    <label className="block text-sm font-semibold text-text mb-2">
                      Duration
                    </label>
                    <select
                      value={duration}
                      onChange={(e) => setDuration(parseFloat(e.target.value))}
                      className="input w-full"
                    >
                      {durationOptions.map((dur) => (
                        <option key={dur} value={dur}>
                          {dur} hour{dur !== 1 ? 's' : ''}
                        </option>
                      ))}
                    </select>
                    <p className="text-xs text-text-light mt-1">
                      You can also resize blocks directly on the calendar
                    </p>
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-sm font-semibold text-text mb-2">
                      Description / Notes
                    </label>
                    <textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Add notes about this time block..."
                      className="input w-full resize-none"
                      rows={3}
                    />
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 mt-6">
                  <button
                    onClick={handleDelete}
                    className="btn btn-danger flex-1"
                    disabled={deleteBlock.isPending}
                  >
                    {deleteBlock.isPending ? 'Deleting...' : 'Delete'}
                  </button>
                  <button
                    onClick={onClose}
                    className="btn btn-secondary flex-1"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    className="btn btn-primary flex-1"
                    disabled={updateBlock.isPending}
                  >
                    {updateBlock.isPending ? 'Saving...' : 'Save'}
                  </button>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}
