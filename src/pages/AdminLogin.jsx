import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { loginAdmin } from '../features/auth/authSlice'
import { useNavigate, Link } from 'react-router-dom'
import { LogIn } from 'lucide-react'

const AdminLogin = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error } = useSelector(state => state.auth)
  const [form, setForm] = useState({ email: '', password: '' })

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    const res = await dispatch(loginAdmin(form))
    
    if (res) {
      navigate('/admin')
    }
  }

  useEffect(() => {
    if(localStorage.getItem('admin')) {
      navigate('/admin')
    }
  }, [])

  return (
    <div className="min-h-screen bg-[#0d0d0d] flex items-center justify-center px-4">
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <span className="tracking-wide text-white text-4xl">
              mat
              <span className="text-[#c9a84c]">
                Prov
              </span>
            </span>
        </div>

        {/* Card */}
        <div className="bg-white/3 border border-white/10 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-white mb-1">Welcome back</h2>
          <p className="text-white/40 text-sm mb-7">Admin panel mein login karo</p>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm px-4 py-3 rounded-lg mb-5">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-xs font-medium text-white/50 block mb-1.5 uppercase tracking-wider">
                Email
              </label>
              <input
                type="email"
                placeholder="you@college.edu"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-white/20 focus:outline-none focus:border-[#c9a84c] focus:ring-1 focus:ring-[#c9a84c] transition-colors"
                required
              />
            </div>

            <div>
              <label className="text-xs font-medium text-white/50 block mb-1.5 uppercase tracking-wider">
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-white/20 focus:outline-none focus:border-[#c9a84c] focus:ring-1 focus:ring-[#c9a84c] transition-colors"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#c9a84c] text-[#0d0d0d] py-2.5 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-[#f0d080] transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-2"
            >
              <LogIn size={16} />
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>
        </div>

        <p className="text-center text-sm text-white/20 mt-5">
          <Link to="/" className="hover:text-white/50 transition-colors">
            ← Back to home
          </Link>
        </p>

      </div>
    </div>
  )
}

export default AdminLogin