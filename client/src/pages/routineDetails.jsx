import { useParams } from 'react-router-dom';
import api from '../api/index';
import { useEffect, useState } from 'react';

export default function RoutineDetail() {
  const { id } = useParams();
  const [routine, setRoutine] = useState(null);

  useEffect(() => {
    const fetchRoutine = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await api.get(`/routine/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (!response.data) throw new Error('Nenhuma rotina encontrada');
        setRoutine(response.data);
      } catch (error) {
        console.error('Erro ao buscar rotina:', error);
      }
    };

    fetchRoutine();
  }, [id]);

  if (!routine) {
    return <div className="text-center mt-10 text-gray-500">Carregando...</div>;
  }

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-gray-50 rounded-xl shadow-md space-y-6">
      <h1 className="text-2xl font-bold text-gray-800 border-b pb-2 sticky top-0 bg-blue-500 ">📋 Detalhes da Rotina</h1>

      <div>
        <p className="text-lg">
          <span className="font-semibold text-gray-700">📝 Título:</span> {routine.title}
        </p>
        <p className="text-lg">
          <span className="font-semibold text-gray-700">🗒️ Descrição:</span> {routine.description}
        </p>
      </div>

      <div>
        <h2 className="text-xl font-semibold text-gray-800 mb-2">✅ Tarefas</h2>
        {routine.tasks && routine.tasks.length > 0 ? (
          <ul className="list-disc list-inside space-y-1">
            {routine.tasks.map((task) => (
              <li key={task.id} className="text-gray-700">{task.title}</li>
            ))}
          </ul>
        ) : (
          <>
<a href={`/routines/${id}/tasks/new`} className="border-2 border-blue-500 text-black rounded mt-5 px-4 py-1 mx-auto w-fit justify-center text-center hover:bg-blue-600 hover:text-white cursor-pointer">
  Adicionar uma nova tarefa
</a>

          <div className="mt-4">
            <a href={`/routines/${id}/tasks`} className="bg-blue-500 text-white rounded px-4 py-2 hover:bg-blue-600 transition">
              ver tarefas
            </a>
          </div>
          </>
        )}
      </div>

      <div className="text-sm text-gray-500 pt-4 border-t">
        <p>📅 Criado em: {new Date(routine.createdAt).toLocaleDateString()}</p>
        <p>🔄 Atualizado em: {new Date(routine.updatedAt).toLocaleDateString()}</p>
      </div>
    </div>
  );
}
