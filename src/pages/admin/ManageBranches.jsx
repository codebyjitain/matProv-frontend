import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchBranches, addBranch, updateBranch, deleteBranch } from '../../features/branch/branchSlice'
import { GitBranch, Plus, Trash2, X, Loader2, AlertCircle, Pencil, ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { scrollToTop } from '../../services/scroll'

const defaultForm = { name: '', code: '' }

const ManageBranches = () => {
  const dispatch = useDispatch()
  const { branches, loading } = useSelector(state => state.branch)
  const navigate = useNavigate();

  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(defaultForm)
  const [editingId, setEditingId] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [deleteId, setDeleteId] = useState(null)

  useEffect(() => {
    dispatch(fetchBranches())
  }, [])

  const openAddForm = () => {
    setEditingId(null)
    setForm(defaultForm)
    setShowForm(true)
  }

  const openEditForm = (branch) => {
    setEditingId(branch._id)
    setForm({ name: branch.name, code: branch.code })
    setShowForm(true)
  }

  const closeForm = () => {
    setShowForm(false)
    setEditingId(null)
    setForm(defaultForm)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)

    if (editingId) {
      await dispatch(updateBranch({ id: editingId, data: form }))
    } else {
      await dispatch(addBranch(form))
    }

    closeForm()
    setSubmitting(false)
  }

  const handleDelete = async (id) => {
    setDeleteId(id)
    await dispatch(deleteBranch(id))
    setDeleteId(null)
  }

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      <div className="bg-[#0d0d0d] px-8 py-8">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <GitBranch size={20} className="text-[#c9a84c]" />
              <h1 className="text-xl font-bold text-white">Manage Branches</h1>
            </div>
            <p className="text-white/40 text-sm ml-8">Add, edit or remove college branches</p>
          </div>
          <button
            onClick={openAddForm}
            className="flex items-center gap-2 bg-[#c9a84c] text-[#0d0d0d] px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#f0d080] transition-colors"
          >
            <Plus size={16} />
            Add Branch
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

      <div className="px-8 py-8 max-w-4xl">

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
            <div className="text-[11px] font-semibold text-purple-600 uppercase tracking-widest mb-2">Total Branches</div>
            <div className="text-3xl font-bold text-purple-600">{branches.length}</div>
          </div>
          <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
            <div className="text-[11px] font-semibold text-blue-600 uppercase tracking-widest mb-2">Active</div>
            <div className="text-3xl font-bold text-blue-600">{branches.length}</div>
          </div>
          <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
            <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest mb-2">Last Added</div>
            <div className="text-sm font-semibold text-gray-600 mt-2">
              {branches.length > 0 ? branches[branches.length - 1]?.name : '—'}
            </div>
          </div>
        </div>

        {/* Branch Cards */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 size={24} className="animate-spin text-gray-300" />
          </div>
        ) : branches.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mb-4">
              <GitBranch size={28} className="text-gray-300" />
            </div>
            <p className="text-gray-400 font-medium mb-1">Koi branch nahi hai abhi</p>
            <p className="text-gray-300 text-sm">Add Branch button se pehli branch add karo</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {branches.map((branch, index) => (
              <div
                key={branch._id}
                className="group bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:border-[#c9a84c] hover:shadow-md transition-all duration-200 flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center font-bold text-purple-600 text-sm shrink-0">
                    {branch.code}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800 text-[15px] group-hover:text-[#c9a84c] transition-colors">
                      {branch.name}
                    </div>
                    <div className="text-xs text-gray-400 mt-0.5">
                      Code: <span className="font-medium text-gray-500">{branch.code}</span>
                      <span className="mx-2">·</span>
                      <span className="text-gray-300">#{index + 1}</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => openEditForm(branch)}
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-300 hover:bg-blue-50 hover:text-blue-500 transition-all"
                  >
                    <Pencil size={14} />
                  </button>
                  <button
                    onClick={() => handleDelete(branch._id)}
                    disabled={deleteId === branch._id}
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-300 hover:bg-red-50 hover:text-red-500 transition-all disabled:opacity-50"
                  >
                    {deleteId === branch._id
                      ? <Loader2 size={15} className="animate-spin" />
                      : <Trash2 size={15} />
                    }
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal — Add & Edit dono ke liye */}
      {showForm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center px-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-7">

            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  {editingId ? 'Edit Branch' : 'Add New Branch'}
                </h2>
                <p className="text-gray-400 text-sm mt-0.5">
                  {editingId ? 'Branch ki details update karo' : 'Nayi branch add karo platform pe'}
                </p>
              </div>
              <button
                onClick={closeForm}
                className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-400 hover:bg-gray-200 transition-colors"
              >
                <X size={15} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1.5">
                  Branch Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Computer Science Engineering"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] focus:border-transparent transition-all"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1.5">
                  Branch Code
                </label>
                <input
                  type="text"
                  placeholder="e.g. CSE"
                  value={form.code}
                  onChange={e => setForm({ ...form, code: e.target.value.toUpperCase() })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] focus:border-transparent transition-all"
                  required
                />
                <p className="text-[11px] text-gray-400 mt-1.5 flex items-center gap-1">
                  <AlertCircle size={11} />
                  Short form likho — CSE, ECE, ME, CE wagera
                </p>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeForm}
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
                    ? <><Loader2 size={14} className="animate-spin" /> {editingId ? 'Updating...' : 'Adding...'}</>
                    : editingId
                    ? <><Pencil size={14} /> Update Branch</>
                    : <><Plus size={14} /> Add Branch</>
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

export default ManageBranches