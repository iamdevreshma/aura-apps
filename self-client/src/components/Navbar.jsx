import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logoutUser } from '../features/auth/authSlice';

export default function Navbar() {

  const { user } = useSelector((state) => state.auth); // ✅ Redux user
  const dispatch = useDispatch();

  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    dispatch(logoutUser());      // ✅ real logout
    navigate('/login');          // ✅ redirect
    setMenuOpen(false);
  };

  return (
    <nav
      className="sticky top-0 z-50 border-b border-white/[0.07] backdrop-blur-2xl"
      style={{ background: 'rgba(6,4,15,0.85)' }}
    >
      <div className="max-w-6xl mx-auto px-5 flex items-center justify-between h-16">

        {/* Logo */}
        <button
          onClick={() => navigate(user ? '/dashboard' : '/login')}
          className="font-['Syne'] text-xl font-extrabold tracking-tight"
          style={{
            background: 'linear-gradient(135deg,#a855f7,#ec4899)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          ✦ Aura
        </button>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-2">
          {!user ? (
            <>
              <NavLink active={isActive('/login')} onClick={() => navigate('/login')}>
                Login
              </NavLink>
              <NavLink active={isActive('/register')} onClick={() => navigate('/register')}>
                Register
              </NavLink>
            </>
          ) : (
            <>
              <NavLink active={isActive('/dashboard')} onClick={() => navigate('/dashboard')}>
                Dashboard
              </NavLink>

              <div className="flex items-center gap-3 ml-3 pl-3 border-l border-white/10">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                  style={{ background: 'linear-gradient(135deg,#a855f7,#ec4899)' }}
                >
                  {user?.name?.[0]?.toUpperCase()}
                </div>

                <span className="text-sm text-white/60">
                  {user?.name}
                </span>

                <button
                  onClick={handleLogout}
                  className="text-xs cursor-pointer px-3 py-1.5 rounded-lg text-white/50 hover:text-white/90 hover:bg-white/[0.07] transition-all border border-white/10"
                >
                  Logout
                </button>
              </div>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5 rounded-xl border border-white/10 hover:bg-white/[0.06]"
        >
          <span className={`block h-0.5 w-5 bg-white/60 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block h-0.5 w-5 bg-white/60 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block h-0.5 w-5 bg-white/60 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-white/[0.07] px-5 py-4 flex flex-col gap-2"
          style={{ background: 'rgba(6,4,15,0.95)' }}>

          {!user ? (
            <>
              <MobileLink onClick={() => { navigate('/login'); setMenuOpen(false); }}>
                Login
              </MobileLink>

              <MobileLink onClick={() => { navigate('/register'); setMenuOpen(false); }}>
                Register
              </MobileLink>
            </>
          ) : (
            <>
              <div className="flex items-center gap-3 pb-3 border-b border-white/[0.07]">
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white"
                  style={{ background: 'linear-gradient(135deg,#a855f7,#ec4899)' }}>
                  {user?.name?.[0]?.toUpperCase()}
                </div>

                <div>
                  <p className="text-sm text-white">{user?.name}</p>
                  <p className="text-xs text-white/40">{user?.email}</p>
                </div>
              </div>

              <MobileLink onClick={() => { navigate('/dashboard'); setMenuOpen(false); }}>
                Dashboard
              </MobileLink>

              <MobileLink onClick={handleLogout} danger>
                Logout
              </MobileLink>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

/* Desktop Link */
const NavLink = ({ children, onClick, active }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-xl text-sm ${
      active
        ? 'text-purple-400 bg-purple-500/15 border border-purple-500/30'
        : 'text-white/50 hover:text-white hover:bg-white/[0.06]'
    }`}
  >
    {children}
  </button>
);

/* Mobile Link */
const MobileLink = ({ children, onClick, danger }) => (
  <button
    onClick={onClick}
    className={`w-full text-left px-4 py-2 rounded-xl text-sm ${
      danger
        ? 'text-pink-400 hover:bg-pink-500/10'
        : 'text-white/70 hover:text-white hover:bg-white/[0.06]'
    }`}
  >
    {children}
  </button>
);