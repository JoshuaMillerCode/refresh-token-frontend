import { useContext, useState } from 'react';
import AuthContext from '../AuthContext';
import { profileRequest, refreshRequest } from '../api';

export default function Profile() {
  const { accessToken, setAccessToken } = useContext(AuthContext);
  const [message, setMessage] = useState('');

  const loadProfile = async () => {
    try {
      let res = await profileRequest(accessToken);
      setMessage(res.data.msg);
    } catch (err) {
      if (!err.data) {
        const { data } = await refreshRequest();
        if (data.accessToken) {
          setAccessToken(data.accessToken);
          const res = await profileRequest(data.accessToken);
          setMessage(res.data.msg);
        }
      }
    }
  };

  return (
    <div style={{ width: '100vw' }}>
      <h1>Profile</h1>

      <button onClick={loadProfile}>Load Profile</button>

      <p>{message}</p>
      <p>Token: {accessToken}</p>
    </div>
  );
}
