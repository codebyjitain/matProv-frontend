import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchMaterials, uploadMaterial, deleteMaterial } from '../../features/material/materialSlice'
import { fetchBranches } from '../../features/branch/branchSlice'
import { fetchSubjects } from '../../features/subject/subjectSlice'
import {
  FileText, Plus, Trash2, X,
  Loader2, AlertCircle, UploadCloud, Tag
} from 'lucide-react'

const types = ['pdf', 'video', 'notes']

const typeColors = {
  pdf: 'bg-red-50 text-red-600',
  video: 'bg-blue-50 text-blue-600',
  notes: 'bg-green-50 text-green-600'
}

const semColors = {
  1: 'bg-blue-50 text-blue-600',
  2: 'bg-purple-50 text-purple-600',
  3: 'bg-green-50 text-green-600',
  4: 'bg-orange-50 text-orange-600',
  5: 'bg-pink-50 text-pink-600',
  6: 'bg-yellow-50 text-yellow-600',
  7: 'bg-red-50 text-red-600',
  8: 'bg-gray-50 text-gray-600'
}

const ManageMaterials = () => {
  const dispatch = useDispatch()
  const { materials, loading } = useSelector(state => state.material)
  const { branches } = useSelector(state => state.branch)
  const { subjects } = useSelector(state => state.subject)

  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', description: '', type: '', branchId: '', subjectId: '', semester: '', tags: '' })
  const [file, setFile] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [deleteId, setDeleteId] = useState(null)
  const [filterBranch, setFilterBranch] = useState('')
  const [filterSubject, setFilterSubject] = useState('')
  const [filterType, setFilterType] = useState('')
  const [dragOver, setDragOver] = useState(false)

  useEffect(() => {
    dispatch(fetchMaterials({}))
    dispatch(fetchBranches())
  }, [])

  useEffect(() => {
    if (form.branchId) {
      dispatch(fetchSubjects({ branchId: form.branchId }))
    }
  }, [form.branchId])

  useEffect(() => {
    if (filterBranch) {
      dispatch(fetchSubjects({ branchId: filterBranch }))
    }
  }, [filterBranch])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!file) return
    setSubmitting(true)

    const formData = new FormData()
    formData.append('title', form.title)
    formData.append('description', form.description)
    formData.append('type', form.type)
    formData.append('branchId', form.branchId)
    formData.append('subjectId', form.subjectId)
    formData.append('semester', form.semester)
    formData.append('tags', JSON.stringify(form.tags.split(',').map(t => t.trim()).filter(Boolean)))
    formData.append('file', file)

    await dispatch(uploadMaterial(formData))
    setForm({ title: '', description: '', type: '', branchId: '', subjectId: '', semester: '', tags: '' })
    setFile(null)
    setShowForm(false)
    setSubmitting(false)
  }

  const handleDelete = async (id) => {
    setDeleteId(id)
    await dispatch(deleteMaterial(id))
    setDeleteId(null)
  }

  const handleFilter = () => {
    const params = {}
    if (filterBranch) params.branchId = filterBranch
    if (filterSubject) params.subjectId = filterSubject
    if (filterType) params.type = filterType
    dispatch(fetchMaterials(params))
  }

  const resetFilter = () => {
    setFilterBranch('')
    setFilterSubject('')
    setFilterType('')
    dispatch(fetchMaterials({}))
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    const dropped = e.dataTransfer.files[0]
    if (dropped) setFile(dropped)
  }

  const filteredSubjects = form.branchId
    ? subjects.filter(s => s.branchId?._id === form.branchId || s.branchId === form.branchId)
    : subjects

  const filterSubjects = filterBranch
    ? subjects.filter(s => s.branchId?._id === filterBranch || s.branchId === filterBranch)
    : subjects

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      <div className="bg-[#0d0d0d] px-8 py-8">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <FileText size={20} className="text-[#c9a84c]" />
              <h1 className="text-xl font-bold text-white">Study Materials</h1>
            </div>
            <p className="text-white/40 text-sm ml-8">Upload notes, books, PDFs for students</p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 bg-[#c9a84c] text-[#0d0d0d] px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#f0d080] transition-colors"
          >
            <Plus size={16} />
            Upload Material
          </button>
        </div>
      </div>

      <div className="px-8 py-8 max-w-5xl">

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
            <div className="text-[11px] font-semibold text-green-600 uppercase tracking-widest mb-2">Total</div>
            <div className="text-3xl font-bold text-green-600">{materials.length}</div>
          </div>
          {types.map(type => (
            <div key={type} className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
              <div className={`text-[11px] font-semibold uppercase tracking-widest mb-2 ${typeColors[type].split(' ')[1]}`}>
                {type}
              </div>
              <div className={`text-3xl font-bold ${typeColors[type].split(' ')[1]}`}>
                {materials.filter(m => m.type === type).length}
              </div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm mb-6 flex flex-wrap items-end gap-3">
          <div className="flex-1 min-w-[130px]">
            <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider block mb-1.5">Branch</label>
            <select
              value={filterBranch}
              onChange={e => { setFilterBranch(e.target.value); setFilterSubject('') }}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] transition-all"
            >
              <option value="">All Branches</option>
              {branches.map(b => <option key={b._id} value={b._id}>{b.code}</option>)}
            </select>
          </div>
          <div className="flex-1 min-w-[130px]">
            <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider block mb-1.5">Subject</label>
            <select
              value={filterSubject}
              onChange={e => setFilterSubject(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] transition-all"
            >
              <option value="">All Subjects</option>
              {filterSubjects.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
            </select>
          </div>
          <div className="flex-1 min-w-[110px]">
            <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider block mb-1.5">Type</label>
            <select
              value={filterType}
              onChange={e => setFilterType(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] transition-all"
            >
              <option value="">All Types</option>
              {types.map(t => <option key={t} value={t}>{t.toUpperCase()}</option>)}
            </select>
          </div>
          <div className="flex gap-2">
            <button onClick={handleFilter} className="bg-[#c9a84c] text-[#0d0d0d] px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#f0d080] transition-colors">Apply</button>
            <button onClick={resetFilter} className="border border-gray-200 text-gray-500 px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors">Reset</button>
          </div>
        </div>

        {/* Material Cards */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 size={24} className="animate-spin text-gray-300" />
          </div>
        ) : materials.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mb-4">
              <FileText size={28} className="text-gray-300" />
            </div>
            <p className="text-gray-400 font-medium mb-1">Koi material nahi mila</p>
            <p className="text-gray-300 text-sm">Upload Material button se pehla material add karo</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {materials.map((material) => (
              <div
                key={material._id}
                className="group bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:border-[#c9a84c] hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center shrink-0">
                      <FileText size={18} className="text-green-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-800 text-sm group-hover:text-[#c9a84c] transition-colors line-clamp-1">
                        {material.title}
                      </div>
                      <div className="text-[11px] text-gray-400 mt-0.5">
                        {material.subjectId?.name || '—'}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDelete(material._id)}
                    disabled={deleteId === material._id}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-300 hover:bg-red-50 hover:text-red-500 transition-all disabled:opacity-50 shrink-0"
                  >
                    {deleteId === material._id
                      ? <Loader2 size={14} className="animate-spin" />
                      : <Trash2 size={14} />
                    }
                  </button>
                </div>

                {material.description && (
                  <p className="text-[12px] text-gray-400 mb-3 line-clamp-2 leading-relaxed">
                    {material.description}
                  </p>
                )}

                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${typeColors[material.type]}`}>
                    {material.type?.toUpperCase()}
                  </span>
                  <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${semColors[material.semester]}`}>
                    Sem {material.semester}
                  </span>
                  <span className="text-[11px] text-gray-300 bg-gray-50 px-2 py-0.5 rounded-full">
                    {material.branchId?.code || '—'}
                  </span>
                  {material.tags?.slice(0, 2).map(tag => (
                    <span key={tag} className="text-[11px] text-[#c9a84c] bg-[#c9a84c]/10 px-2 py-0.5 rounded-full">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center px-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-7 max-h-[90vh] overflow-y-auto">

            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Upload Study Material</h2>
                <p className="text-gray-400 text-sm mt-0.5">Naya material upload karo students ke liye</p>
              </div>
              <button
                onClick={() => { setShowForm(false); setForm({ title: '', description: '', type: '', branchId: '', subjectId: '', semester: '', tags: '' }); setFile(null) }}
                className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-400 hover:bg-gray-200 transition-colors"
              >
                <X size={15} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Title */}
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1.5">Title</label>
                <input
                  type="text"
                  placeholder="e.g. Unit 1 - Arrays and Linked Lists"
                  value={form.title}
                  onChange={e => setForm({ ...form, title: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] focus:border-transparent transition-all"
                  required
                />
              </div>

              {/* Description */}
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1.5">Description <span className="text-gray-300 normal-case font-normal">(optional)</span></label>
                <textarea
                  placeholder="Short description about this material..."
                  value={form.description}
                  onChange={e => setForm({ ...form, description: e.target.value })}
                  rows={2}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] focus:border-transparent transition-all resize-none"
                />
              </div>

              {/* Type */}
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1.5">Type</label>
                <div className="flex gap-2">
                  {types.map(t => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setForm({ ...form, type: t })}
                      className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-all ${
                        form.type === t
                          ? 'bg-[#c9a84c] text-[#0d0d0d] border-[#c9a84c]'
                          : 'bg-white text-gray-400 border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {t.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              {/* Branch + Semester */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1.5">Branch</label>
                  <select
                    value={form.branchId}
                    onChange={e => setForm({ ...form, branchId: e.target.value, subjectId: '' })}
                    className="w-full border border-gray-200 rounded-xl px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] transition-all"
                    required
                  >
                    <option value="">Select</option>
                    {branches.map(b => <option key={b._id} value={b._id}>{b.code}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1.5">Semester</label>
                  <select
                    value={form.semester}
                    onChange={e => setForm({ ...form, semester: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] transition-all"
                    required
                  >
                    <option value="">Select</option>
                    {[1,2,3,4,5,6,7,8].map(s => <option key={s} value={s}>Sem {s}</option>)}
                  </select>
                </div>
              </div>

              {/* Subject */}
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1.5">Subject</label>
                <select
                  value={form.subjectId}
                  onChange={e => setForm({ ...form, subjectId: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] transition-all"
                  required
                >
                  <option value="">Select Subject</option>
                  {filteredSubjects.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
                </select>
                {form.branchId && filteredSubjects.length === 0 && (
                  <p className="text-[11px] text-red-400 mt-1.5 flex items-center gap-1">
                    <AlertCircle size={11} />
                    Is branch me koi subject nahi hai — pehle subject add karo
                  </p>
                )}
              </div>

              {/* Tags */}
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1.5">
                  Tags <span className="text-gray-300 normal-case font-normal">(comma separated)</span>
                </label>
                <div className="relative">
                  <Tag size={14} className="absolute left-3 top-3.5 text-gray-300" />
                  <input
                    type="text"
                    placeholder="e.g. arrays, sorting, recursion"
                    value={form.tags}
                    onChange={e => setForm({ ...form, tags: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl pl-8 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {/* File Upload */}
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1.5">File (PDF only)</label>
                <div
                  onDragOver={e => { e.preventDefault(); setDragOver(true) }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={handleDrop}
                  onClick={() => document.getElementById('file-input').click()}
                  className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${
                    dragOver
                      ? 'border-[#c9a84c] bg-[#c9a84c]/5'
                      : file
                      ? 'border-green-300 bg-green-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    id="file-input"
                    type="file"
                    accept=".pdf"
                    className="hidden"
                    onChange={e => setFile(e.target.files[0])}
                  />
                  {file ? (
                    <div className="flex items-center justify-center gap-2">
                      <FileText size={18} className="text-green-600" />
                      <span className="text-sm font-medium text-green-700 truncate max-w-[200px]">{file.name}</span>
                      <button
                        type="button"
                        onClick={e => { e.stopPropagation(); setFile(null) }}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ) : (
                    <div>
                      <UploadCloud size={24} className="text-gray-300 mx-auto mb-2" />
                      <p className="text-sm text-gray-400">Drag & drop ya <span className="text-[#c9a84c] font-medium">click to browse</span></p>
                      <p className="text-[11px] text-gray-300 mt-1">Only PDF files allowed</p>
                    </div>
                  )}
                </div>
                {!file && (
                  <p className="text-[11px] text-red-400 mt-1.5 flex items-center gap-1">
                    <AlertCircle size={11} />
                    File select karna zaroori hai
                  </p>
                )}
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => { setShowForm(false); setForm({ title: '', description: '', type: '', branchId: '', subjectId: '', semester: '', tags: '' }); setFile(null) }}
                  className="flex-1 border border-gray-200 text-gray-500 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting || !file}
                  className="flex-1 bg-[#c9a84c] text-[#0d0d0d] py-2.5 rounded-xl text-sm font-semibold hover:bg-[#f0d080] transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {submitting
                    ? <><Loader2 size={14} className="animate-spin" /> Uploading...</>
                    : <><UploadCloud size={14} /> Upload</>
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

export default ManageMaterials