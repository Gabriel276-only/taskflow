import { useEffect, useState } from 'react';
import api from '../api/index';

export default function RoutineList() {
  const [routines, setRoutines] = useState([]);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    const fetchRoutines = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await api.get('/routine', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setRoutines(response.data);
      } catch (error) {
        console.error('Erro ao buscar rotinas:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRoutines();
  }, []);

  if (loading) {
    return <div className="p-4 text-gray-600">Carregando...</div>;
  }

  return (
    <div className="p-6 justify-center items-center flex flex-col bg-gray-50 border-2 border-gray-100 rounded-lg shadow-lg max-w-4xl mx-auto mt-10">
      <div className="mb-6 text-center">
        <h2 className="text-xl font-bold text-gray-800">Bem-vindo(a)!</h2>
        <p className="text-gray-600">Pronto para gerenciar suas rotinas?</p>
      </div>

      <h1 className="text-2xl font-semibold mb-4">Lista de Rotinas</h1>

      {routines.length === 0 ? (
        <p className="text-gray-500">Nenhuma rotina encontrada.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
            <thead className="bg-blue-500 text-white">
              <tr>
                <th className="py-3 px-6 text-left">Título</th>
                <th className="py-3 px-6 text-left">Descrição</th>
                <th className="py-3 px-6 text-left">Tarefas</th>
                <th className="py-3 px-6">Ações</th>
              </tr>
            </thead>
            <tbody className="text-gray-700">
              {routines.map((routine) => (
                <tr key={routine.id} className="border-b hover:bg-gray-100 transition">
                  <td className="py-2 px-6">{routine.title}</td>
                  <td className="py-2 px-6">{routine.description}</td>
                  <td className="py-2 px-6">
                    {routine.tasks && routine.tasks.length > 0 ? (
                      <ul className="list-disc pl-4">
                        {routine.tasks.map((task) => (
                          <li key={task.id}>{task.title}</li>
                        ))}
                      </ul>
                    ) : (
                      <span className="text-gray-400">Sem tarefas</span>
                    )}
                  </td>
                  <td className="py-2 px-6 text-center">
                    <a
                      href={`/routines/${routine.id}`}
                      className="text-blue-600 hover:underline"
                    >
                      Ver Detalhes
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="mt-6">
        <a
          href="/routines/:id/routine"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
        >
          Criar Nova Rotina
        </a>
      </div>

    </div>
  );
}
