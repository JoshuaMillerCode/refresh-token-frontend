import { useState, useEffect } from 'react';
import { refreshRequest } from './api';
import { useNavigate } from 'react-router-dom';
import AuthContext from './AuthContext.js';

const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [accessToken, setAccessToken] = useState(null);

  useEffect(() => {
    const tryRefresh = async () => {
      try {
        const res = await refreshRequest();
        if (res.data.accessToken) {
          setAccessToken(res.data.accessToken);
        } else {
          navigate('/login');
        }
      } catch {
        console.log('Not logged in');
      }
    };

    tryRefresh();
  }, []);

  return (
    <AuthContext.Provider value={{ accessToken, setAccessToken }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
