import { useState } from 'react';
import api from '../api/api';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await api.post('/register', { name, email, password });
      setSuccess('Usuário cadastrado com sucesso! Redirecionando...');
      setError('');
      setTimeout(() => navigate('/auth/login'), 2000); // Redireciona para login após 2s
    } catch (err) {
      setError(err?.response?.data?.error || 'Erro ao registrar usuário');
      setSuccess('');
    }
  };



  return (
    <div className="p-4 items-center justify-center flex flex-col">
      <h1 className="text-2xl font-bold mb-4">Cadastro de Usuário</h1>
      {error && <p className="text-red-500 my-2">{error}</p>}
      {success && <p className="text-green-600 my-2">{success}</p>}
      <form onSubmit={handleRegister} className="flex flex-col max-w-sm w-full">
        <label className="mb-2">
          Nome:
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border border-gray-300 p-2 rounded w-full"
            required
          />
        </label>
        <label className="mb-2">
          Email:
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-gray-300 p-2 rounded w-full"
            required
          />
        </label>
        <label className="mb-2">
          Senha:
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-gray-300 p-2 rounded w-full"
            required
          />
        </label>
        <button
          type="submit"
          className="bg-green-600 text-white p-2 rounded hover:bg-green-700"
        >
          Cadastrar
        </button>
      </form>
    </div>
  );
}
