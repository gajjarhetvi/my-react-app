import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { login, selectIsLoggedIn, selectAuthStatus, selectAuthError } from '../features/auth/authSlice';

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const status = useSelector(selectAuthStatus);
  const error = useSelector(selectAuthError);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => { if (isLoggedIn) navigate('/'); }, [isLoggedIn, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login({ username, password }));
  };

  return (
    <form onSubmit={handleSubmit}
          class="p-4 bg-success-subtle text-success-emphasis w-50 
               shadow  mb-5 bg-body-tertiary rounded  mx-auto mt-5">
      <h1 className="text-xl font-bold text-sky-700  mx-auto p-2 text-center">Login</h1>
      {error && <p className="text-red-500 text-sm">{error}</p>}

      <div class="input-group mb-2  mx-auto p-2  mt-4">
        <input value={username} onChange={(e) => setUsername(e.target.value)}
              placeholder="Username" className="w-50 border border-sky-300 rounded-lg p-2 mx-auto" />
      </div>

      <div class="input-group mb-4 mx-auto p-2">
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
               placeholder="Password" className="w-50 border border-sky-300 rounded-lg mx-auto p-2" />
      </div>

      <div class="input-group mb-3 ">
        <button disabled={status === 'loading'}
                class="btn btn-success  mx-auto px-4 fs-5">
          {status === 'loading' ? 'Checking...' : 'Login'}
        </button>
      </div>
      
    </form>
  );
}