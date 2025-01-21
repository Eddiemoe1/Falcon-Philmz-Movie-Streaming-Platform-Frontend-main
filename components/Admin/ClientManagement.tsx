import React, { useEffect, useState } from 'react';
import api from '../../services/api';

interface Client {
  id: number;
  name: string;
  email: string;
  created_at: string;
}

const ClientManagement: React.FC = () => {
  const [clients, setClients] = useState<Client[]>([]);

  useEffect(() => {
    api.get('/clients')
      .then((response) => {
        setClients(response.data);
      })
      .catch((error) => {
        console.error('Error fetching clients:', error);
      });
  }, []);

  const deleteClient = (id: number) => {
    api.delete(`/clients/${id}`)
      .then(() => {
        setClients((prevClients) => prevClients.filter((client) => client.id !== id));
      })
      .catch((error) => {
        console.error('Error deleting client:', error);
      });
  };

  return (
    <div className="p-4 bg-white rounded shadow">
      <h2 className="text-xl font-bold mb-4">Client Management</h2>
      <table className="table-auto w-full border">
        <thead>
          <tr>
            <th className="px-4 py-2 border">ID</th>
            <th className="px-4 py-2 border">Name</th>
            <th className="px-4 py-2 border">Email</th>
            <th className="px-4 py-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {clients.map((client) => (
            <tr key={client.id}>
              <td className="px-4 py-2 border">{client.id}</td>
              <td className="px-4 py-2 border">{client.name}</td>
              <td className="px-4 py-2 border">{client.email}</td>
              <td className="px-4 py-2 border">
                <button
                  onClick={() => deleteClient(client.id)}
                  className="px-2 py-1 bg-red-500 text-white rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ClientManagement;
