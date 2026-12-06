
import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../redux/authSlice';

export default function Navbar() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleLogout() {
    dispatch(logout());
    navigate('/login', { replace: true });
  }

  return (
    <header
      style={{
        backgroundColor: '#1e3a8a',
        color: 'white',
        padding: '14px 20px'
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}
      >
        <h1 style={{ fontSize: '1.2rem' }}>
          Polytech Portal -- MERN S7
        </h1>

        <nav style={{ display: 'flex', gap: '8px' }}>

          {/* Accueil */}
          {/* end évite que Accueil reste actif sur /articles */}
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Accueil
          </NavLink>

          {/* Liste des articles */}
          <NavLink
            to="/articles"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Articles (API)
          </NavLink>

          {/* Ajouter un article */}
          <NavLink
            to="/nouveau"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            + Publier
          </NavLink>

          {user ? (
            <button type="button" className="btn-primary" onClick={handleLogout}>
              Déconnexion ({user.name})
            </button>
          ) : (
            <NavLink to="/login" className="nav-link">
              Connexion
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}
