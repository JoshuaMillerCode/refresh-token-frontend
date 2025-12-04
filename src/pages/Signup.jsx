import { useState, useContext } from 'react';
import { signupRequest } from '../api';
import AuthContext from '../AuthContext';

export default function Signup() {
  const { setAccessToken } = useContext(AuthContext);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    const { data } = await signupRequest(email, password);
    console.log(data);

    if (data.accessToken) {
      setAccessToken(data.accessToken);
    }
  };

  return (
    <div>
      <h1>Signup</h1>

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

        <button>Signup</button>
      </form>
    </div>
  );
}
