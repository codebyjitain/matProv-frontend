import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  fetchSubjectDetail,
  fetchSubjectMaterials,
  fetchSubjectPapers,
  fetchSubjectLinks,
  clearSubjectDetail
} from '../features/subjectDetail/subjectDetailSlice'
import {
  BookOpen, FileText, ScrollText,
  Link as LinkIcon, Download, ExternalLink,
  Loader2, ArrowLeft, Video, Globe, BookMarked
} from 'lucide-react'

const typeColors = {
  pdf: 'bg-red-50 text-red-600',
  video: 'bg-blue-50 text-blue-600',
  notes: 'bg-green-50 text-green-600'
}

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
  8: 'bg-gray-100 text-gray-600'
}

const categoryConfig = {
  youtube: { label: 'YouTube', color: 'bg-red-50 text-red-600', icon: Video },
  website: { label: 'Website', color: 'bg-blue-50 text-blue-600', icon: Globe },
  docs: { label: 'Docs', color: 'bg-green-50 text-green-600', icon: BookMarked }
}

const SectionHeader = ({ icon: Icon, title, count, color }) => (
  <div className="flex items-center justify-between mb-4">
    <div className="flex items-center gap-2">
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${color}`}>
        <Icon size={16} />
      </div>
      <h2 className="text-base font-bold text-gray-800">{title}</h2>
    </div>
    <span className="text-[11px] font-semibold text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full">
      {count} items
    </span>
  </div>
)

const LoadingCards = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
    {[...Array(2)].map((_, i) => (
      <div key={i} className="bg-white border border-gray-100 rounded-2xl p-5 animate-pulse">
        <div className="flex gap-3 mb-3">
          <div className="w-10 h-10 bg-gray-100 rounded-xl" />
          <div className="flex-1">
            <div className="h-4 bg-gray-100 rounded w-3/4 mb-2" />
            <div className="h-3 bg-gray-100 rounded w-1/2" />
          </div>
        </div>
        <div className="flex gap-2">
          <div className="h-5 bg-gray-100 rounded-full w-14" />
          <div className="h-5 bg-gray-100 rounded-full w-14" />
        </div>
      </div>
    ))}
  </div>
)

const EmptySection = ({ message }) => (
  <div className="bg-gray-50 border border-dashed border-gray-200 rounded-2xl py-8 text-center">
    <p className="text-gray-400 text-sm">{message}</p>
  </div>
)

export default function SubjectDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { subject, materials, papers, links, loading } = useSelector(state => state.subjectDetail)

  useEffect(() => {
    dispatch(fetchSubjectDetail(id))
    dispatch(fetchSubjectMaterials(id))
    dispatch(fetchSubjectPapers(id))
    dispatch(fetchSubjectLinks(id))
    return () => dispatch(clearSubjectDetail())
  }, [id])

  if (loading.subject) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 size={28} className="animate-spin text-gray-300" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      <div className="bg-[#0d0d0d] px-5 md:px-10 lg:px-16 py-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-white/40 hover:text-white text-sm mb-5 transition-colors"
        >
          <ArrowLeft size={15} />
          Back
        </button>

        <div className="flex items-start gap-4">
          <div className="w-14 h-14 bg-[#c9a84c]/10 border border-[#c9a84c]/20 rounded-2xl flex items-center justify-center shrink-0">
            <BookOpen size={24} className="text-[#c9a84c]" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">{subject?.name || '—'}</h1>
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${semColors[subject?.semester]}`}>
                Semester {subject?.semester}
              </span>
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-purple-50 text-purple-600">
                {subject?.branchId?.name || '—'}
              </span>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3 mt-7">
          {[
            { label: 'Materials', count: materials.length, color: 'text-green-400' },
            { label: 'Papers', count: papers.length, color: 'text-orange-400' },
            { label: 'Links', count: links.length, color: 'text-pink-400' }
          ].map(({ label, count, color }) => (
            <div key={label} className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-center">
              <div className={`text-2xl font-bold ${color}`}>{count}</div>
              <div className="text-[11px] text-white/40 mt-0.5">{label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="px-5 md:px-10 lg:px-16 py-8 flex flex-col gap-10 max-w-5xl">

        {/* Study Materials */}
        <div>
          <SectionHeader
            icon={FileText}
            title="Study Materials"
            count={materials.length}
            color="bg-green-50 text-green-600"
          />
          {loading.materials ? <LoadingCards /> : materials.length === 0
            ? <EmptySection message="Is subject ke liye koi material nahi hai abhi" />
            : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {materials.map(m => (
                  <div key={m._id} className="group bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:border-[#c9a84c] hover:shadow-md transition-all duration-200">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center shrink-0">
                        <FileText size={18} className="text-green-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-800 text-sm group-hover:text-[#c9a84c] transition-colors line-clamp-1">
                          {m.title}
                        </h3>
                        {m.description && (
                          <p className="text-[12px] text-gray-400 mt-0.5 line-clamp-1">{m.description}</p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex gap-2 flex-wrap">
                        <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${typeColors[m.type]}`}>
                          {m.type?.toUpperCase()}
                        </span>
                        {m.tags?.slice(0, 2).map(tag => (
                          <span key={tag} className="text-[11px] text-[#c9a84c] bg-[#c9a84c]/10 px-2 py-0.5 rounded-full">
                            #{tag}
                          </span>
                        ))}
                      </div>
                      <a
                        href={m.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 bg-[#0d0d0d] text-white text-[12px] font-medium px-3 py-1.5 rounded-lg hover:bg-[#c9a84c] hover:text-[#0d0d0d] transition-colors shrink-0"
                      >
                        <Download size={12} />
                        Download
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )
          }
        </div>

        {/* Previous Papers */}
        <div>
          <SectionHeader
            icon={ScrollText}
            title="Previous Year Papers"
            count={papers.length}
            color="bg-orange-50 text-orange-600"
          />
          {loading.papers ? <LoadingCards /> : papers.length === 0
            ? <EmptySection message="Is subject ke liye koi PYQ nahi hai abhi" />
            : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {papers.map(p => (
                  <div key={p._id} className="group bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:border-[#c9a84c] hover:shadow-md transition-all duration-200">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center shrink-0">
                        <ScrollText size={18} className="text-orange-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-800 text-sm group-hover:text-[#c9a84c] transition-colors line-clamp-1">
                          {p.title}
                        </h3>
                        <p className="text-[12px] text-gray-400 mt-0.5">{p.year}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex gap-2 flex-wrap">
                        <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${examColors[p.examType]}`}>
                          {p.examType === 'mid' ? 'Mid Sem' : 'Final'}
                        </span>
                        <span className="text-[11px] text-gray-400 bg-gray-50 px-2 py-0.5 rounded-full">
                          {p.year}
                        </span>
                      </div>
                      <a
                        href={p.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 bg-[#0d0d0d] text-white text-[12px] font-medium px-3 py-1.5 rounded-lg hover:bg-[#c9a84c] hover:text-[#0d0d0d] transition-colors shrink-0"
                      >
                        <Download size={12} />
                        Download
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )
          }
        </div>

        {/* Important Links */}
        <div>
          <SectionHeader
            icon={LinkIcon}
            title="Important Links"
            count={links.length}
            color="bg-pink-50 text-pink-600"
          />
          {loading.links ? <LoadingCards /> : links.length === 0
            ? <EmptySection message="Is subject ke liye koi link nahi hai abhi" />
            : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {links.map(l => {
                  const config = categoryConfig[l.category]
                  const Icon = config?.icon || LinkIcon
                  return (
                    <div key={l._id} className="group bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:border-[#c9a84c] hover:shadow-md transition-all duration-200">
                      <div className="flex items-start gap-3 mb-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          l.category === 'youtube' ? 'bg-red-50' : l.category === 'website' ? 'bg-blue-50' : 'bg-green-50'
                        }`}>
                          <Icon size={18} className={
                            l.category === 'youtube' ? 'text-red-600' : l.category === 'website' ? 'text-blue-600' : 'text-green-600'
                          } />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-gray-800 text-sm group-hover:text-[#c9a84c] transition-colors line-clamp-1">
                            {l.title}
                          </h3>
                          {l.description && (
                            <p className="text-[12px] text-gray-400 mt-0.5 line-clamp-1">{l.description}</p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${config?.color}`}>
                          {config?.label}
                        </span>
                        <a
                          href={l.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 bg-[#0d0d0d] text-white text-[12px] font-medium px-3 py-1.5 rounded-lg hover:bg-[#c9a84c] hover:text-[#0d0d0d] transition-colors shrink-0"
                        >
                          <ExternalLink size={12} />
                          Open
                        </a>
                      </div>
                    </div>
                  )
                })}
              </div>
            )
          }
        </div>

      </div>
    </div>
  )
}