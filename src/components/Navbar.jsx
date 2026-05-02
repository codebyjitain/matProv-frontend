import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { logout } from '../features/auth/authSlice'
import {
  LogOut, LayoutDashboard,
  LogIn, Menu, X
} from 'lucide-react'

const Navbar = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const { admin } = useSelector(state => state.auth)
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = () => {
    dispatch(logout())
    navigate('/')
    setMenuOpen(false)
  }

  const isActive = (path) => location.pathname === path

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Explore', path: '/explore' }
  ]

  return (
    <>
      <nav className="w-full sticky top-0 z-50 bg-[#0d0d0d]/90 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.4)]">
        <div className="flex justify-between items-center px-5 md:px-10 lg:px-16 h-16">

          {/* Logo */}
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 text-xl font-bold group shrink-0"
          >
            <span className="tracking-wide text-white">
              mat
              <span className="text-[#c9a84c]">
                Prov
              </span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex gap-8 text-sm">
            {navLinks.map(({ label, path }) => (
              <Link
                key={path}
                to={path}
                className={`relative transition-colors ${isActive(path) ? 'text-white' : 'text-white/60 hover:text-white'}`}
              >
                {label}
                {isActive(path) && (
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-[#c9a84c] rounded-full" />
                )}
              </Link>
            ))}
          </div>

          {/* Desktop Right */}
          <div className="hidden md:flex items-center gap-3">
            {admin ? (
              <>
                <Link
                  to="/admin"
                  className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition"
                >
                  <LayoutDashboard size={15} />
                  Dashboard
                </Link>
                <div className="w-px h-5 bg-white/10" />
                <span className="text-sm text-white/50">
                  <span className="text-white font-medium">{admin.name}</span>
                </span>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg text-white/60 hover:bg-red-500/10 hover:text-red-400 transition"
                >
                  <LogOut size={15} />
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => navigate('/admin/login')}
                className="flex items-center gap-1.5 bg-linear-to-r from-[#c9a84c] to-[#f0d080] text-black px-4 py-2 rounded-lg text-sm font-semibold hover:scale-105 transition shadow-md"
              >
                <LogIn size={15} />
                Admin Login
              </button>
            )}
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg text-white/70 hover:bg-white/10 transition"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-white/10 bg-[#0d0d0d] px-5 py-4 flex flex-col gap-1">

            {navLinks.map(({ label, path }) => (
              <Link
                key={path}
                to={path}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center px-3 py-2.5 rounded-lg text-sm transition ${
                  isActive(path)
                    ? 'bg-white/10 text-white font-medium'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                {isActive(path) && (
                  <span className="w-1 h-1 rounded-full bg-[#c9a84c] mr-2" />
                )}
                {label}
              </Link>
            ))}

            <div className="w-full h-px bg-white/10 my-2" />

            {admin ? (
              <>
                <Link
                  to="/admin"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm text-white/60 hover:text-white hover:bg-white/5 transition"
                >
                  <LayoutDashboard size={15} />
                  Dashboard
                </Link>

                <div className="px-3 py-2 text-xs text-white/30">
                  Logged in as{' '}
                  <span className="text-[#c9a84c] font-medium">{admin.name}</span>
                  {' '}·{' '}
                  <span className="capitalize">{admin.role?.replace('_', ' ')}</span>
                </div>

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm text-red-400/70 hover:text-red-400 hover:bg-red-500/10 transition"
                >
                  <LogOut size={15} />
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => { navigate('/admin/login'); setMenuOpen(false) }}
                className="flex items-center justify-center gap-2 bg-linear-to-r from-[#c9a84c] to-[#f0d080] text-black px-4 py-2.5 rounded-lg text-sm font-semibold transition mt-1"
              >
                <LogIn size={15} />
                Admin Login
              </button>
            )}
          </div>
        )}
      </nav>
    </>
  )
}

export default Navbar