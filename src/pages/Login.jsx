import { useState, useContext } from 'react';
import { loginRequest } from '../api';
import AuthContext from '../AuthContext';

export default function Login() {
  const { setAccessToken } = useContext(AuthContext);
  console.log(setAccessToken);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    const { data } = await loginRequest(email, password);

    if (data.accessToken) {
      setAccessToken(data.accessToken);
    }
  };

  return (
    <div>
      <h1>Login</h1>

      <form onSubmit={submit}>
        <input
          type="email"
          placeholder="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button>Login</button>
      </form>
    </div>
  );
}
