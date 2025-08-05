import { useState } from 'react';
import api from '../api/index';
import { useNavigate } from 'react-router-dom';

export default function RoutineForm() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false); // <-- adiciona loading

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem('token'); // recupera o token armazenado no login

    if (!token) {
      alert('Usuário não autenticado.');
      return;
    }

    try {
      setLoading(true);
      await api.post(
        '/routine',
        { title, description },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setSuccess(true);
      setTimeout(() => navigate('/routines'), 1000);
    } catch (error) {
      console.error('Erro ao criar rotina:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 items-center justify-center flex flex-col border-2 border-gray-100 p-4 rounded-lg shadow-lg max-w-md mx-auto mt-10 ">
      <h1 className="text-xl mb-4">Criar Nova Rotina</h1>
      <form onSubmit={handleSubmit} className="flex flex-col max-w-md">
        <label className="mb-2">
          Título:
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border-b-1 p-2 w-full"
            required
            disabled={loading}
          />
        </label>
        <label className="mb-2">
          Descrição:
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border-b-1 p-2 w-full"
            required
            disabled={loading}
          />
        </label>
        <button
          type="submit"
          className="bg-blue-500 text-white p-2 mt-2 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-600 transition-colors duration-200"
          disabled={!title || !description || loading} 
        >
          {loading ? 'Criando...' : 'Criar Rotina'}
        </button>
        {success && <p className="text-green-500 mt-2">Rotina criada com sucesso!</p>}
      </form>
    </div>
  );
}
