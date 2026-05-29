import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { selectUser, logout } from '../features/auth/authSlice';

export default function Navbar() {
  const user = useSelector(selectUser);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <nav className="p-3 mb-3 bg-success text-white w-100 d-md-flex text-center">
      <span className="font-bold text-sky-700 fs-2">Guest Book</span>
      {user && (
        <button onClick={handleLogout} className="btn btn-light mx-auto p-2 px-3 fs-6 d-flex me-4">
          Logout ({user.username})
        </button>
      )}
    </nav>
  );
}
