import  { useState, useEffect } from 'react';
import api from '../api/api';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

const handleLogin = async (e) => {
  e.preventDefault();
  console.log('Tentando fazer login com:', { email, password });
  try {
    const response = await api.post('/login', { email, password });
    localStorage.setItem('token', response.data.token); // armazena o token no localStorage
    console.log('Resposta do login:', response.data);
    console.log('token caralho fdp', response.data.token);

    if (response?.data?.userId) {
      setIsLoggedIn(true);
    } else {
      setError('Usuário ou senha incorretos.');
    }
  } catch (err) {
    setError(
      err?.response?.data?.message || 'Erro ao fazer login, tente novamente'
    );
  }
};


useEffect(() => {
  if (isLoggedIn) {
    console.log('Redirecionando...');
    navigate('/routines');
  }
}, [isLoggedIn, navigate]);


  return (
    <>
      <h1 className="text-2xl font-bold p-4 bg-blue-500">Página Inicial</h1>
      <div className="p-4 items-center justify-center flex flex-col">
        <h1 className="text-2xl font-bold mb-4">
          Bem-vindo ao Gerenciador de Rotinas
        </h1>
        <p className="mb-4">
          Esta é a página inicial do seu aplicativo de gerenciamento de
          rotinas.
        </p>
        <h2>Insira seu Usuário e sua Senha</h2>

        {error && <p className="text-red-500 my-2">{error}</p>}

        <form
          className="flex flex-col max-w-sm"
          onSubmit={handleLogin}
        >
          <label className="mb-2">
            Email:
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border border-gray-300 p-2 rounded w-full"
            />
          </label>
          <label className="mb-2">
            Senha:
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border border-gray-300 p-2 rounded w-full"
            />
          </label>
          <button 
            type="submit"
            className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
          >
            Entrar
          </button>
        </form>
        <p className="mt-4">
          Não tem uma conta?{' '}
          <a href="/auth/register" className="text-blue-500 hover:underline">
            Cadastre-se aqui
          </a>
        </p>
      </div>
    </>
  );
}


