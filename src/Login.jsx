import './login.css';
import './global.css';

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import logo from './components/imgs/logo.png';

function Login() {
  const navigate = useNavigate();

  // USUÁRIOS CADASTRADOS (vem do Register)
  const [users, setUsers] = useState([]);

  const [user, setUser] = useState('');
  const [password, setPassword] = useState('');
  const [termos, setTermos] = useState(false);

  // CARREGA USUÁRIOS DO LOCALSTORAGE
  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(storedUsers);
  }, []);

  function handleSubmit(e) {
    e.preventDefault();

    if (!termos) {
      alert('Você precisa aceitar os termos');
      return;
    }

    // VALIDA LOGIN
    const userFound = users.find(
      (u) => u.user === user && u.password === password
    );

    if (userFound) {
      alert('Login realizado com sucesso!');
      // navigate('/dashboard'); //
    } else {
      alert('Usuário ou senha inválidos');
    }
  }

  return (
    <div className="painel-login">
      <form className="form-container" onSubmit={handleSubmit}>
        <img src={logo} alt="Logo" className="logo" onClick={() => navigate('/')}style={{ cursor: 'pointer' }}/>

        <div className="form-input">
          <input
            type="text"
            placeholder="Usuário"
            className="input-text"
            value={user}
            onChange={(e) => setUser(e.target.value)}
          />
        </div>

        <div className="form-input">
          <input
            type="password"
            placeholder="Senha"
            className="input-text"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <label className="form-checkbox">
          <input
            type="checkbox"
            checked={termos}
            onChange={(e) => setTermos(e.target.checked)}
          />
          Aceito os termos
        </label>

        <div className="form-actions">
          <button type="submit" className="btn btn-login">
            Login
          </button>

          <button
            type="button"
            className="btn btn-newuser"
            onClick={() => navigate('/register')}
          >
            Novo Usuário
          </button>
        </div>
      </form>
    </div>
  );
}

export default Login;