import { useDispatch } from 'react-redux'
import { downloadMaterial } from '../features/material/materialSlice'
import { FileText, Download, Calendar, BookOpen } from 'lucide-react'

const typeColors = {
  notes: 'bg-green-100 text-green-700',
  pyq: 'bg-red-100 text-red-700',
  book: 'bg-blue-100 text-blue-700',
  syllabus: 'bg-purple-100 text-purple-700'
}

const MaterialCard = ({ material }) => {
  const dispatch = useDispatch()

  const handleDownload = async () => {
    const res = await dispatch(downloadMaterial(material._id))
    window.open(res.payload.fileUrl, '_blank')
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md transition">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="bg-gray-100 p-2 rounded-lg">
            <FileText size={20} className="text-gray-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-800 text-sm">{material.title}</h3>
            <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
              <BookOpen size={11} />
              {material.subject?.name}
            </p>
          </div>
        </div>
        <span className={`text-xs px-2 py-1 rounded-full font-medium ${typeColors[material.type]}`}>
          {material.type.toUpperCase()}
        </span>
      </div>

      <div className="flex items-center justify-between mt-4">
        <div className="flex items-center gap-3 text-xs text-gray-400">
          {material.year && (
            <span className="flex items-center gap-1">
              <Calendar size={11} /> {material.year}
            </span>
          )}
          <span className="flex items-center gap-1">
            <Download size={11} /> {material.downloadCount} downloads
          </span>
        </div>
        <button
          onClick={handleDownload}
          className="flex items-center gap-1 bg-gray-900 text-white text-xs px-3 py-1.5 rounded-lg hover:bg-yellow-500 hover:text-gray-900 transition font-medium"
        >
          <Download size={13} /> Download
        </button>
      </div>
    </div>
  )
}

export default MaterialCard