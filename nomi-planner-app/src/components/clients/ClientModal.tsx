import { useState, useEffect, FormEvent } from 'react';
import { Modal } from '../shared/Modal';
import { ColorPicker } from '../projects/ColorPicker';
import { useCreateClient, useUpdateClient, useDeleteClient } from '../../hooks/useClients';
import type { Client } from '../../types/client.types';
import toast from 'react-hot-toast';

interface ClientModalProps {
  isOpen: boolean;
  onClose: () => void;
  client?: Client | null;
}

export function ClientModal({ isOpen, onClose, client }: ClientModalProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [colorIdx, setColorIdx] = useState(0);

  const createClient = useCreateClient();
  const updateClient = useUpdateClient();
  const deleteClient = useDeleteClient();

  // Pre-fill form when editing
  useEffect(() => {
    if (client) {
      setName(client.name);
      setCompany(client.company || '');
      setEmail(client.email || '');
      setPhone(client.phone || '');
      setNotes(client.notes || '');
      setColorIdx(client.color_idx);
    } else {
      // Reset form for new client
      setName('');
      setCompany('');
      setEmail('');
      setPhone('');
      setNotes('');
      setColorIdx(0);
    }
  }, [client, isOpen]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.error('Please enter a client name');
      return;
    }

    const clientData = {
      name: name.trim(),
      company: company.trim() || null,
      email: email.trim() || null,
      phone: phone.trim() || null,
      notes: notes.trim() || null,
      color_idx: colorIdx,
    };

    if (client) {
      await updateClient.mutateAsync({ id: client.id, data: clientData });
    } else {
      await createClient.mutateAsync(clientData);
    }

    onClose();
  };

  const handleDelete = async () => {
    if (!client) return;

    if (window.confirm('Delete this client and all associated projects? This cannot be undone.')) {
      await deleteClient.mutateAsync(client.id);
      onClose();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={client ? 'Edit Client' : 'New Client'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-text-light mb-1">
            Client Name *
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="e.g. John Doe"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-text-light mb-1">
            Company
          </label>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="e.g. Acme Corp"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-text-light mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="email@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-text-light mb-1">
              Phone
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="+31 6 12345678"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-text-light mb-1">
            Color
          </label>
          <ColorPicker selectedColorIdx={colorIdx} onColorSelect={setColorIdx} />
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
          {client && (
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
            disabled={createClient.isPending || updateClient.isPending}
          >
            {createClient.isPending || updateClient.isPending ? 'Saving...' : 'Save'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
