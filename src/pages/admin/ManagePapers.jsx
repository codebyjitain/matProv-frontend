import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPapers, uploadPaper, deletePaper } from '../../features/paper/paperSlice'
import { fetchBranches } from '../../features/branch/branchSlice'
import { fetchSubjects } from '../../features/subject/subjectSlice'
import {
  ScrollText, Plus, Trash2, X,
  Loader2, AlertCircle, UploadCloud, Calendar
} from 'lucide-react'

const examTypes = ['mid', 'final']

const examColors = {
  mid: 'bg-orange-50 text-orange-600',
  final: 'bg-red-50 text-red-600'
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

const currentYear = new Date().getFullYear()
const years = Array.from({ length: 10 }, (_, i) => currentYear - i)

const ManagePapers = () => {
  const dispatch = useDispatch()
  const { papers, loading } = useSelector(state => state.paper)
  const { branches } = useSelector(state => state.branch)
  const { subjects } = useSelector(state => state.subject)

  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', year: '', examType: '', branchId: '', subjectId: '', semester: '' })
  const [file, setFile] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [deleteId, setDeleteId] = useState(null)
  const [filterBranch, setFilterBranch] = useState('')
  const [filterSubject, setFilterSubject] = useState('')
  const [filterExamType, setFilterExamType] = useState('')
  const [filterYear, setFilterYear] = useState('')
  const [dragOver, setDragOver] = useState(false)

  useEffect(() => {
    dispatch(fetchPapers({}))
    dispatch(fetchBranches())
  }, [])

  useEffect(() => {
    if (form.branchId) dispatch(fetchSubjects({ branchId: form.branchId }))
  }, [form.branchId])

  useEffect(() => {
    if (filterBranch) dispatch(fetchSubjects({ branchId: filterBranch }))
  }, [filterBranch])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!file) return
    setSubmitting(true)

    const formData = new FormData()
    formData.append('title', form.title)
    formData.append('year', form.year)
    formData.append('examType', form.examType)
    formData.append('branchId', form.branchId)
    formData.append('subjectId', form.subjectId)
    formData.append('semester', form.semester)
    formData.append('file', file)

    await dispatch(uploadPaper(formData))
    setForm({ title: '', year: '', examType: '', branchId: '', subjectId: '', semester: '' })
    setFile(null)
    setShowForm(false)
    setSubmitting(false)
  }

  const handleDelete = async (id) => {
    setDeleteId(id)
    await dispatch(deletePaper(id))
    setDeleteId(null)
  }

  const handleFilter = () => {
    const params = {}
    if (filterBranch) params.branchId = filterBranch
    if (filterSubject) params.subjectId = filterSubject
    if (filterExamType) params.examType = filterExamType
    if (filterYear) params.year = filterYear
    dispatch(fetchPapers(params))
  }

  const resetFilter = () => {
    setFilterBranch('')
    setFilterSubject('')
    setFilterExamType('')
    setFilterYear('')
    dispatch(fetchPapers({}))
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
              <ScrollText size={20} className="text-[#c9a84c]" />
              <h1 className="text-xl font-bold text-white">Previous Papers</h1>
            </div>
            <p className="text-white/40 text-sm ml-8">Upload mid sem & final exam PYQs</p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 bg-[#c9a84c] text-[#0d0d0d] px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#f0d080] transition-colors"
          >
            <Plus size={16} />
            Upload Paper
          </button>
        </div>
      </div>

      <div className="px-8 py-8 max-w-5xl">

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
            <div className="text-[11px] font-semibold text-orange-600 uppercase tracking-widest mb-2">Total Papers</div>
            <div className="text-3xl font-bold text-orange-600">{papers.length}</div>
          </div>
          <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
            <div className="text-[11px] font-semibold text-orange-400 uppercase tracking-widest mb-2">Mid Sem</div>
            <div className="text-3xl font-bold text-orange-400">{papers.filter(p => p.examType === 'mid').length}</div>
          </div>
          <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
            <div className="text-[11px] font-semibold text-red-600 uppercase tracking-widest mb-2">Final Exam</div>
            <div className="text-3xl font-bold text-red-600">{papers.filter(p => p.examType === 'final').length}</div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm mb-6 flex flex-wrap items-end gap-3">
          <div className="flex-1 min-w-[120px]">
            <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider block mb-1.5">Branch</label>
            <select
              value={filterBranch}
              onChange={e => { setFilterBranch(e.target.value); setFilterSubject('') }}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] transition-all"
            >
              <option value="">All</option>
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
              <option value="">All</option>
              {filterSubjects.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
            </select>
          </div>
          <div className="flex-1 min-w-[110px]">
            <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider block mb-1.5">Exam Type</label>
            <select
              value={filterExamType}
              onChange={e => setFilterExamType(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] transition-all"
            >
              <option value="">All</option>
              {examTypes.map(t => <option key={t} value={t}>{t.toUpperCase()}</option>)}
            </select>
          </div>
          <div className="flex-1 min-w-[100px]">
            <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider block mb-1.5">Year</label>
            <select
              value={filterYear}
              onChange={e => setFilterYear(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] transition-all"
            >
              <option value="">All</option>
              {years.map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
          <div className="flex gap-2">
            <button onClick={handleFilter} className="bg-[#c9a84c] text-[#0d0d0d] px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#f0d080] transition-colors">Apply</button>
            <button onClick={resetFilter} className="border border-gray-200 text-gray-500 px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors">Reset</button>
          </div>
        </div>

        {/* Paper Cards */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 size={24} className="animate-spin text-gray-300" />
          </div>
        ) : papers.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mb-4">
              <ScrollText size={28} className="text-gray-300" />
            </div>
            <p className="text-gray-400 font-medium mb-1">Koi paper nahi mila</p>
            <p className="text-gray-300 text-sm">Upload Paper button se pehla PYQ add karo</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {papers.map((paper) => (
              <div
                key={paper._id}
                className="group bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:border-[#c9a84c] hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center shrink-0">
                      <ScrollText size={18} className="text-orange-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-800 text-sm group-hover:text-[#c9a84c] transition-colors line-clamp-1">
                        {paper.title}
                      </div>
                      <div className="text-[11px] text-gray-400 mt-0.5">
                        {paper.subjectId?.name || '—'}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDelete(paper._id)}
                    disabled={deleteId === paper._id}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-300 hover:bg-red-50 hover:text-red-500 transition-all disabled:opacity-50 shrink-0"
                  >
                    {deleteId === paper._id
                      ? <Loader2 size={14} className="animate-spin" />
                      : <Trash2 size={14} />
                    }
                  </button>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${examColors[paper.examType]}`}>
                    {paper.examType?.toUpperCase()}
                  </span>
                  <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${semColors[paper.semester]}`}>
                    Sem {paper.semester}
                  </span>
                  <span className="text-[11px] text-gray-400 bg-gray-50 px-2 py-0.5 rounded-full flex items-center gap-1">
                    <Calendar size={10} />
                    {paper.year}
                  </span>
                  <span className="text-[11px] text-gray-300 bg-gray-50 px-2 py-0.5 rounded-full">
                    {paper.branchId?.code || '—'}
                  </span>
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
                <h2 className="text-lg font-bold text-gray-900">Upload Previous Paper</h2>
                <p className="text-gray-400 text-sm mt-0.5">PYQ upload karo students ke liye</p>
              </div>
              <button
                onClick={() => { setShowForm(false); setForm({ title: '', year: '', examType: '', branchId: '', subjectId: '', semester: '' }); setFile(null) }}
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
                  placeholder="e.g. Data Structures Final Exam 2023"
                  value={form.title}
                  onChange={e => setForm({ ...form, title: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] focus:border-transparent transition-all"
                  required
                />
              </div>

              {/* Exam Type */}
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1.5">Exam Type</label>
                <div className="flex gap-2">
                  {examTypes.map(t => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setForm({ ...form, examType: t })}
                      className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-all ${
                        form.examType === t
                          ? 'bg-[#c9a84c] text-[#0d0d0d] border-[#c9a84c]'
                          : 'bg-white text-gray-400 border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {t === 'mid' ? 'Mid Semester' : 'Final Exam'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Year + Semester */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1.5">Year</label>
                  <select
                    value={form.year}
                    onChange={e => setForm({ ...form, year: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] transition-all"
                    required
                  >
                    <option value="">Select Year</option>
                    {years.map(y => <option key={y} value={y}>{y}</option>)}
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

              {/* Branch + Subject */}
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
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1.5">Subject</label>
                  <select
                    value={form.subjectId}
                    onChange={e => setForm({ ...form, subjectId: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] transition-all"
                    required
                  >
                    <option value="">Select</option>
                    {filteredSubjects.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
                  </select>
                  {form.branchId && filteredSubjects.length === 0 && (
                    <p className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                      <AlertCircle size={11} /> Pehle subject add karo
                    </p>
                  )}
                </div>
              </div>

              {/* File Upload */}
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1.5">File (PDF only)</label>
                <div
                  onDragOver={e => { e.preventDefault(); setDragOver(true) }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={handleDrop}
                  onClick={() => document.getElementById('paper-file-input').click()}
                  className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${
                    dragOver
                      ? 'border-[#c9a84c] bg-[#c9a84c]/5'
                      : file
                      ? 'border-green-300 bg-green-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    id="paper-file-input"
                    type="file"
                    accept=".pdf"
                    className="hidden"
                    onChange={e => setFile(e.target.files[0])}
                  />
                  {file ? (
                    <div className="flex items-center justify-center gap-2">
                      <ScrollText size={18} className="text-green-600" />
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
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => { setShowForm(false); setForm({ title: '', year: '', examType: '', branchId: '', subjectId: '', semester: '' }); setFile(null) }}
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
                    : <><UploadCloud size={14} /> Upload Paper</>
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

export default ManagePapers