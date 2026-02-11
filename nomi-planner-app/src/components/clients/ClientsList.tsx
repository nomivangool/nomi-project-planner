import { useState } from 'react';
import { useClients } from '../../hooks/useClients';
import { useProjects } from '../../hooks/useProjects';
import { ClientModal } from './ClientModal';
import { COLORS } from '../../lib/constants';
import type { Client } from '../../types/client.types';

export function ClientsList() {
  const { data: clients = [], isLoading } = useClients();
  const { data: allProjects = [] } = useProjects();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);

  const handleEditClient = (client: Client) => {
    setSelectedClient(client);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedClient(null);
  };

  const handleNewClient = () => {
    setSelectedClient(null);
    setIsModalOpen(true);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="text-4xl mb-2 animate-spin">⚙️</div>
          <p className="text-text-light">Loading clients...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-text">Clients</h2>
        <button onClick={handleNewClient} className="btn btn-primary">
          + New Client
        </button>
      </div>

      {clients.length === 0 ? (
        <div className="bg-white rounded-custom shadow-custom p-12 text-center">
          <div className="text-6xl mb-4">👥</div>
          <h3 className="text-xl font-bold text-text mb-2">No clients yet</h3>
          <p className="text-text-light mb-6">
            Create your first client to start organizing your projects
          </p>
          <button onClick={handleNewClient} className="btn btn-primary">
            + Create First Client
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {clients.map((client) => {
            const clientProjects = allProjects.filter((p: any) => p.client_id === client.id);
            const color = COLORS[client.color_idx || 0];

            return (
              <div
                key={client.id}
                className="bg-white rounded-custom p-5 shadow-custom border-l-4 transition-all duration-200 hover:-translate-y-1 hover:shadow-custom-lg cursor-pointer"
                style={{ borderLeftColor: color }}
                onClick={() => handleEditClient(client)}
              >
                <h3 className="text-lg font-bold text-text mb-1">{client.name}</h3>
                {client.company && (
                  <p className="text-sm text-text-light mb-2">{client.company}</p>
                )}

                <div className="flex flex-wrap gap-2 mb-3">
                  {client.email && (
                    <span className="px-2 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
                      📧 {client.email}
                    </span>
                  )}
                  {client.phone && (
                    <span className="px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800">
                      📞 {client.phone}
                    </span>
                  )}
                </div>

                <div className="mt-3 pt-3 border-t border-border">
                  <span className="text-sm text-text-light">
                    {clientProjects.length} project{clientProjects.length !== 1 ? 's' : ''}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <ClientModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        client={selectedClient}
      />
    </div>
  );
}
