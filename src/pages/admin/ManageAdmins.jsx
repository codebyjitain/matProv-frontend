import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchAdmins, addAdmin, toggleAdmin, removeAdmin } from '../../features/admin/adminSlice'
import {
  Users, Plus, Trash2, X, Loader2,
  ShieldCheck, Shield, ToggleLeft, ToggleRight,
  AlertCircle, Eye, EyeOff,
  ArrowLeft
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { scrollToTop } from '../../services/scroll'

const roleConfig = {
  super_admin: {
    label: 'Super Admin',
    color: 'bg-red-50 text-red-600',
    border: 'border-red-100',
    icon: ShieldCheck,
    iconBg: 'bg-red-50',
    iconColor: 'text-red-600'
  },
  editor: {
    label: 'Editor',
    color: 'bg-blue-50 text-blue-600',
    border: 'border-blue-100',
    icon: Shield,
    iconBg: 'bg-blue-50',
    iconColor: 'text-blue-600'
  }
}

const ManageAdmins = () => {
  const dispatch = useDispatch()
  const { admins, loading } = useSelector(state => state.admin)
  const { admin: currentAdmin } = useSelector(state => state.auth)
  const navigate = useNavigate();

  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'editor' })
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [deleteId, setDeleteId] = useState(null)
  const [toggleId, setToggleId] = useState(null)

  useEffect(() => {
    dispatch(fetchAdmins())
  }, [])

  const resetForm = () => {
    setForm({ name: '', email: '', password: '', role: 'editor' })
    setShowForm(false)
    setShowPassword(false)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    await dispatch(addAdmin(form))
    resetForm()
    setSubmitting(false)
  }

  const handleToggle = async (id) => {
    setToggleId(id)
    await dispatch(toggleAdmin(id))
    setToggleId(null)
  }

  const handleDelete = async (id) => {
    setDeleteId(id)
    await dispatch(removeAdmin(id))
    setDeleteId(null)
  }

  const activeCount = admins.filter(a => a.isActive).length
  const superAdminCount = admins.filter(a => a.role === 'super_admin').length
  const editorCount = admins.filter(a => a.role === 'editor').length

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      <div className="bg-[#0d0d0d] px-8 py-8">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <Users size={20} className="text-[#c9a84c]" />
              <h1 className="text-xl font-bold text-white">Manage Admins</h1>
            </div>
            <p className="text-white/40 text-sm ml-8">Admin accounts add, activate ya deactivate karo</p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 bg-[#c9a84c] text-[#0d0d0d] px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#f0d080] transition-colors"
          >
            <Plus size={16} />
            Add Admin
          </button>
        </div>
      </div>

      <div className="px-5 md:px-10 lg:px-16 pt-6">
        <button onClick={()=> {
          navigate('/admin')
          scrollToTop()
        }} className="flex items-center gap-2 text-sm text-gray-400 hover:text-gray-700 transition-colors mb-2">
          <ArrowLeft size={15} />
          Back
        </button>
      </div>

      <div className="px-8 py-8 max-w-5xl">

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
            <div className="text-[11px] font-semibold text-red-600 uppercase tracking-widest mb-2">Total Admins</div>
            <div className="text-3xl font-bold text-red-600">{admins.length}</div>
          </div>
          <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
            <div className="text-[11px] font-semibold text-green-600 uppercase tracking-widest mb-2">Active</div>
            <div className="text-3xl font-bold text-green-600">{activeCount}</div>
          </div>
          <div className="bg-white border border-red-100 rounded-xl p-5 shadow-sm">
            <div className="text-[11px] font-semibold text-red-500 uppercase tracking-widest mb-2">Super Admins</div>
            <div className="text-3xl font-bold text-red-500">{superAdminCount}</div>
          </div>
          <div className="bg-white border border-blue-100 rounded-xl p-5 shadow-sm">
            <div className="text-[11px] font-semibold text-blue-600 uppercase tracking-widest mb-2">Editors</div>
            <div className="text-3xl font-bold text-blue-600">{editorCount}</div>
          </div>
        </div>

        {/* Admin Cards */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 size={24} className="animate-spin text-gray-300" />
          </div>
        ) : admins.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mb-4">
              <Users size={28} className="text-gray-300" />
            </div>
            <p className="text-gray-400 font-medium mb-1">Koi admin nahi mila</p>
            <p className="text-gray-300 text-sm">Add Admin button se pehla admin add karo</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {admins.map(admin => {
              const config = roleConfig[admin.role]
              const Icon = config?.icon || Shield
              const isSelf = admin._id === currentAdmin?.id
              const initials = admin.name?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()

              return (
                <div
                  key={admin._id}
                  className={`group bg-white border rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-200 ${
                    !admin.isActive ? 'opacity-60' : ''
                  } ${config?.border || 'border-gray-100'}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">

                      {/* Avatar */}
                      <div className={`w-11 h-11 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 ${config?.iconBg} ${config?.iconColor}`}>
                        {initials}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <div className="font-semibold text-gray-800 text-[15px]">
                            {admin.name}
                          </div>
                          {isSelf && (
                            <span className="text-[10px] font-semibold bg-[#c9a84c]/10 text-[#c9a84c] px-2 py-0.5 rounded-full">
                              You
                            </span>
                          )}
                        </div>
                        <div className="text-[12px] text-gray-400 mt-0.5">{admin.email}</div>
                      </div>
                    </div>

                    {/* Actions — sirf dusre admins pe, khud pe nahi */}
                    {!isSelf && (
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleToggle(admin._id)}
                          disabled={toggleId === admin._id}
                          title={admin.isActive ? 'Deactivate' : 'Activate'}
                          className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all disabled:opacity-50 ${
                            admin.isActive
                              ? 'text-green-500 hover:bg-green-50'
                              : 'text-gray-300 hover:bg-gray-50'
                          }`}
                        >
                          {toggleId === admin._id
                            ? <Loader2 size={15} className="animate-spin" />
                            : admin.isActive
                            ? <ToggleRight size={18} />
                            : <ToggleLeft size={18} />
                          }
                        </button>
                        <button
                          onClick={() => handleDelete(admin._id)}
                          disabled={deleteId === admin._id}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-300 hover:bg-red-50 hover:text-red-500 transition-all disabled:opacity-50"
                        >
                          {deleteId === admin._id
                            ? <Loader2 size={14} className="animate-spin" />
                            : <Trash2 size={14} />
                          }
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Footer */}
                  <div className="flex items-center gap-2 mt-4">
                    <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 ${config?.color}`}>
                      <Icon size={10} />
                      {config?.label}
                    </span>
                    <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                      admin.isActive
                        ? 'bg-green-50 text-green-600'
                        : 'bg-gray-100 text-gray-400'
                    }`}>
                      {admin.isActive ? 'Active' : 'Inactive'}
                    </span>
                    <span className="text-[11px] text-gray-300 ml-auto">
                      {new Date(admin.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center px-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-7">

            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Add New Admin</h2>
                <p className="text-gray-400 text-sm mt-0.5">Naya admin account create karo</p>
              </div>
              <button
                onClick={resetForm}
                className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-400 hover:bg-gray-200 transition-colors"
              >
                <X size={15} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Name */}
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1.5">Full Name</label>
                <input
                  type="text"
                  placeholder="e.g. Rahul Sharma"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] focus:border-transparent transition-all"
                  required
                />
              </div>

              {/* Email */}
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1.5">Email</label>
                <input
                  type="email"
                  placeholder="admin@college.edu"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] focus:border-transparent transition-all"
                  required
                />
              </div>

              {/* Password */}
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1.5">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={form.password}
                    onChange={e => setForm({ ...form, password: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] focus:border-transparent transition-all"
                    required
                    minLength={6}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3.5 text-gray-300 hover:text-gray-500 transition-colors"
                  >
                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
                <p className="text-[11px] text-gray-300 mt-1.5 flex items-center gap-1">
                  <AlertCircle size={10} />
                  Minimum 6 characters
                </p>
              </div>

              {/* Role */}
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1.5">Role</label>
                <div className="flex gap-2">
                  {Object.entries(roleConfig).map(([key, config]) => {
                    const Icon = config.icon
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setForm({ ...form, role: key })}
                        className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-all flex items-center justify-center gap-1.5 ${
                          form.role === key
                            ? 'bg-[#c9a84c] text-[#0d0d0d] border-[#c9a84c]'
                            : 'bg-white text-gray-400 border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <Icon size={14} />
                        {config.label}
                      </button>
                    )
                  })}
                </div>
                {form.role === 'super_admin' && (
                  <p className="text-[11px] text-red-400 mt-1.5 flex items-center gap-1">
                    <AlertCircle size={10} />
                    Super admin ke paas saare permissions honge — soch ke assign karo
                  </p>
                )}
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex-1 border border-gray-200 text-gray-500 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 bg-[#c9a84c] text-[#0d0d0d] py-2.5 rounded-xl text-sm font-semibold hover:bg-[#f0d080] transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {submitting
                    ? <><Loader2 size={14} className="animate-spin" /> Creating...</>
                    : <><Plus size={14} /> Create Admin</>
                  }
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  )
}

export default ManageAdmins