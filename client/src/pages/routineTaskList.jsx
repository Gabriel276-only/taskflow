import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/index';

export const RoutineTaskList = () => {
  const { routineId } = useParams();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editDescription, setEditDescription] = useState('');

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          setError('Você precisa estar logado para ver as tarefas.');
          setLoading(false);
          return;
        }

        const response = await api.get(`tasks/routines/${routineId}/tasks/`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setTasks(response.data.map(task => ({
    ...task,
    done: task.completions?.[0]?.completed || false,
    completions: task.completions || [],
  })));
        setError(null);
      } catch (err) {
        setError('Erro ao buscar as tarefas. Tente novamente mais tarde.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, [routineId]);

 const updateTaskStatus = async (taskId, completed) => {
  try {
    const token = localStorage.getItem('token');

    // Envia para a rota correta de conclusão (TaskCompletion)
    await api.post(
      `/routineTask/${taskId}/completion`,
      { completed },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    // Atualiza o estado local para refletir a mudança
    setTasks(tasks.map(t =>
      t.id === taskId
        ? {
            ...t,
            done: completed,
            completions: [
              {
                ...t.completions?.[0],
                date: new Date().toISOString().slice(0, 10),
                completed,
              },
            ],
          }
        : t
    ));
  } catch (err) {
    console.error('Erro ao atualizar status:', err);
    alert('Erro ao atualizar o status da tarefa.');
  }
};


  const startEditing = (task) => {
    setEditingTaskId(task.id);
    setEditDescription(task.description);
  };

  const cancelEditing = () => {
    setEditingTaskId(null);
    setEditDescription('');
  };

  const saveDescription = async (taskId) => {
    try {
      const token = localStorage.getItem('token');
      await api.patch(
        `tasks/${taskId}`,
        { description: editDescription },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTasks(tasks.map(t => (t.id === taskId ? { ...t, description: editDescription } : t)));
      cancelEditing();
    } catch (err) {
      console.error('Erro ao salvar descrição:', err);
      alert('Não foi possível salvar a descrição.');
    }
  };

  const deleteTask = async (taskId) => {
    if (!window.confirm('Tem certeza que deseja deletar esta tarefa?')) return;
    try {
      const token = localStorage.getItem('token');
      await api.delete(`tasks/${taskId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(tasks.filter(t => t.id !== taskId));
    } catch (err) {
      console.error('Erro ao deletar tarefa:', err);
      alert('Não foi possível deletar a tarefa.');
    }
  };

  if (loading) {
    return <div className="p-5 italic">Carregando tarefas...</div>;
  }

  if (error) {
    return <div className="p-5 text-red-600 font-bold">{error}</div>;
  }

  if (tasks.length === 0) {
    return <div className="p-5">Nenhuma tarefa encontrada para essa rotina.</div>;
  }

  return (
    <div className="p-5">
      <h1 className="mb-6 text-2xl font-semibold">Tarefas da Rotina</h1>
      <ul className="space-y-4 list-none p-0">
        {tasks.map(task => (
          <li
            key={task.id}
            className={`flex justify-between items-center p-4 rounded-lg shadow
              ${task.done ? 'bg-green-100' : 'bg-red-100'}`}
          >
            <div className="flex-1 mr-4">
              {editingTaskId === task.id ? (
                <>
                  <input
                    type="text"
                    value={editDescription}
                    onChange={e => setEditDescription(e.target.value)}
                    className="w-full p-2 text-lg border border-gray-300 rounded"
                  />
                  <div className="mt-2 space-x-2">
                    <button
                      onClick={() => saveDescription(task.id)}
                      className="px-3 py-1 rounded bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
                    >
                      Salvar
                    </button>
                    <button
                      onClick={cancelEditing}
                      className="px-3 py-1 rounded bg-gray-300 hover:bg-gray-400 transition"
                    >
                      Cancelar
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <strong className="block">{task.description}</strong>
                  <div className="text-sm text-gray-600">
                    Status: {task.done ? 'Concluída ✅' : 'Pendente ⏳'}
                  </div>
                  {task.completions && task.completions.length > 0 && (
                    <div className="text-sm text-gray-800">
                      Concluída em:{' '}
                      {new Date(task.completions[0].date).toLocaleDateString()}
                    </div>
                  )}
                </>
              )}
            </div>

            {editingTaskId !== task.id && (
              <div className="flex gap-2">
                <button
                  onClick={() => updateTaskStatus(task.id, !task.done)}
                  className={`px-3 py-1 rounded font-semibold text-white transition
                    ${task.done ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-green-600 hover:bg-green-700'}`}
                  aria-label={task.done ? 'Marcar como pendente' : 'Marcar como concluída'}
                >
                  {task.done ? 'Marcar Pendente' : 'Marcar Concluída'}
                </button>
                <button
                  onClick={() => startEditing(task)}
                  className="px-3 py-1 rounded bg-blue-600 hover:bg-blue-700 text-white font-semibold transition"
                  aria-label={`Editar descrição da tarefa ${task.description}`}
                >
                  Editar
                </button>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="px-3 py-1 rounded bg-red-600 hover:bg-red-700 text-white font-semibold transition"
                  aria-label={`Deletar tarefa ${task.description}`}
                >
                  Excluir
                </button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RoutineTaskList;
