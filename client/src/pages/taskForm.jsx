import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/index';


export default function TaskForm() {
  const { routineId, id } = useParams(); // id da tarefa (opcional)
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [description, setDescription] = useState('');
  const [isDone, setIsDone] = useState(false);
  const [loading, setLoading] = useState(false);

  // Busca tarefa se for edição
  useEffect(() => {
    if (isEditing && id) {
      const token = localStorage.getItem('token');
      if (!token) {
      alert('Token não encontrado. Por favor, faça login novamente.');
      navigate('/login');
      return;
      }
      api.get(`/tasks/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
      })
      .then(res => {
        if (res.data) {
        setDescription(res.data.description || '');
        setIsDone(res.data.done ?? res.data.isDone ?? false);
        } else {
        alert('Tarefa não encontrada. Verifique se o ID está correto.');
        navigate('/routines');
        }
      })
      .catch(() => {
        alert('Erro ao buscar tarefa. Verifique se o ID está correto.');
        navigate('/routines');
      });
    }
  }, [id, isEditing, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!description.trim()) {
      alert('Descrição da tarefa é obrigatória');
      return;
    }

    setLoading(true);

    const token = localStorage.getItem('token');
    const data = {
      description: description.trim(),
      done: isDone, // Ensure your backend expects 'done', not 'isDone'
      ...(routineId && { routineId }),
    };
    const config = {
      headers: { Authorization: `Bearer ${token}` },
    };

    try {
      // Criar nova tarefa
      if (!id) {
        const response = await api.post('/tasks', data, config);
        alert('Tarefa criada com sucesso!');
        setDescription('');
        setIsDone(false);
        navigate(`/routines/${routineId}/tasks/`);
        console.log('Tarefa criada:', response.data);
      } else {
        await api.put(`/tasks/${id}`, data, config);
        alert('Tarefa atualizada com sucesso!');
      }
    } catch (error) {
      console.error('Erro ao salvar tarefa:', error);
      alert('Erro ao salvar tarefa');
    } finally {
      setLoading(false);
    }
    
  };

  
  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-gray-50 rounded-xl shadow-md space-y-6">
      <h1 className="text-2xl font-bold border-b pb-2 bg-blue-500 text-white px-4 py-2 rounded">
        📝 {isEditing ? 'Editar Tarefa' : 'Criar Nova Tarefa'}
      </h1>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="block text-gray-700 mb-1" htmlFor="description">
            Descrição da Tarefa
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Descreva a tarefa"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 mb-1" htmlFor="done">
            Status da Tarefa
          </label>
          <select
            id="done"
            value={isDone ? 'true' : 'false'}
            onChange={(e) => setIsDone(e.target.value === 'true')}
            className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="false">Não Concluída</option>
            <option value="true">Concluída</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full text-white rounded px-4 py-2 transition-colors ${
            loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600'
          }`}
        >
          {loading ? 'Salvando...' : isEditing ? 'Atualizar Tarefa' : 'Criar Tarefa'}
        </button>
      </form>
    </div>
  );
}
