import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './register.css';
import './global.css';
import logo from './components/imgs/logo.png';

function Register() {
  const navigate = useNavigate();

  const [user, setUser] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function handleRegister(e) {
    e.preventDefault();

    // Pega usuários já cadastrados
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];

    // Verifica se usuário já existe
    const userExists = storedUsers.some(u => u.user === user);
    if (userExists) {
      alert("Usuário já existe");
      return;
    }

    // Novo usuário
    const newUser = {
      user,
      email,
      password
    };

    // Salva no array
    storedUsers.push(newUser);
    localStorage.setItem("users", JSON.stringify(storedUsers));

    alert('Usuário cadastrado com sucesso!');
    navigate('/');
  }

  return (
    <div className="painel-login">
      <form className="form-container" onSubmit={handleRegister}>
        <img src={logo} alt="Logo" className="logo" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}/>

        <h2>Cadastrar Usuário</h2>

        <input
          type="text"
          placeholder="Usuário"
          className="input-text"
          value={user}
          onChange={(e) => setUser(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          className="input-text"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Senha"
          className="input-text"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="form-actions">
          <button type="submit" className="btn btn-login">
            Cadastrar
          </button>

          <button
            type="button"
            className="btn btn-newuser"
            onClick={() => navigate('/')}
          >
            Voltar para login
          </button>
        </div>
      </form>
    </div>
  );
}

export default Register;