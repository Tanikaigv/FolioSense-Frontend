import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronDown, LogOut, UserRound } from 'lucide-react';
import { Auth } from '../auth/AuthContext';
import Brand from './Brand';

function Shell({ children }) {
  const { user, logout } = useContext(Auth);
  const [open, setOpen] = useState(false);
  const nav = useNavigate();
  return (
    <div className="app-shell">
      <header className="app-nav">
        <Brand />
        <div className="app-nav-right">
          <span className="nav-context">{user.role === 'admin' ? 'ADMIN WORKSPACE' : 'MEMBER SPACE'}</span>
          <div className="profile-wrap">
            <button
              className="profile-trigger"
              onClick={() => setOpen(!open)}
              aria-label="Open profile menu"
              aria-expanded={open}
            >
              <span className="avatar">{user.name?.[0]?.toUpperCase()}</span>
              <span className="profile-name">{user.name}</span>
              <ChevronDown size={15} />
            </button>
            {open && (
              <div className="profile-menu">
                <Link to="/my-profile" onClick={() => setOpen(false)}>
                  <UserRound size={17} /> Profile
                </Link>
                <button
                  onClick={async () => {
                    await logout();
                    nav('/');
                  }}
                >
                  <LogOut size={17} /> Log out
                </button>
              </div>
            )}
          </div>
        </div>
      </header>
      {children}
    </div>
  );
}

export default Shell;
