import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import {
  fetchExploreMaterials,
  fetchExplorePapers,
  fetchExploreLinks,
} from "../../features/explore/exploreSlice";
import { downloadPdf } from "../../utils/download";
import {
  FileText,
  ScrollText,
  Link as LinkIcon,
  Download,
  ExternalLink,
  ArrowLeft,
} from "lucide-react";
import {
  contentTypes,
  typeColors,
  examColors,
  categoryConfig,
  LoadingGrid,
  EmptyState,
  PageHeader,
} from "./ExploreUtils";

export default function Content() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { branchId, subjectId, type } = useParams();
  const { state } = useLocation();

  const branchName = state?.branchName ?? "Branch";
  const subjectName = state?.subjectName ?? "Subject";
  const typeLabel = contentTypes.find((t) => t.key === type)?.label ?? type;

  const { materials, papers, links, loading } = useSelector((s) => s.explore);

  useEffect(() => {
    const params = { subjectId };
    if (type === "materials") dispatch(fetchExploreMaterials(params));
    if (type === "papers") dispatch(fetchExplorePapers(params));
    if (type === "links") dispatch(fetchExploreLinks(params));
  }, [type, subjectId]);

  const handleDownload = (fileUrl, title) => downloadPdf(fileUrl, title);

  const goBack = () =>
    navigate(`/explore/${branchId}/${subjectId}`, {
      state: { branchName, subjectName },
    });

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        breadcrumbSteps={["Branches", branchName, subjectName, typeLabel]}
        onBreadcrumbClick={(i) => {
          if (i === 0) navigate("/explore");
          if (i === 1)
            navigate(`/explore/${branchId}`, { state: { branchName } });
          if (i === 2)
            navigate(`/explore/${branchId}/${subjectId}`, {
              state: { branchName, subjectName },
            });
        }}
        title={typeLabel}
        subtitle={`${subjectName} ke resources`}
      />

      <div className="px-5 md:px-10 lg:px-16 pt-6">
        <button
          onClick={goBack}
          className="flex items-center gap-2 text-sm text-gray-400 hover:text-gray-700 transition-colors mb-4"
        >
          <ArrowLeft size={15} /> Back
        </button>
      </div>

      <div className="px-5 md:px-10 lg:px-16 pb-6">
        {/* ── Materials ── */}
        {type === "materials" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {loading.materials ? (
              <LoadingGrid count={4} />
            ) : materials.length === 0 ? (
              <EmptyState
                icon={FileText}
                message="Koi material nahi mila"
                sub="Admin ne abhi kuch upload nahi kiya"
              />
            ) : (
              materials.map((m) => (
                <div
                  key={m._id}
                  className="group bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:border-[#c9a84c] hover:shadow-md transition-all duration-200"
                >
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center shrink-0">
                      <FileText size={18} className="text-green-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-800 text-sm line-clamp-1">
                        {m.title}
                      </h3>
                      {m.description && (
                        <p className="text-[12px] text-gray-400 mt-0.5 line-clamp-1">
                          {m.description}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex gap-2 flex-wrap">
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${typeColors[m.type]}`}
                      >
                        {m.type?.toUpperCase()}
                      </span>
                      {m.tags?.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] text-[#c9a84c] bg-[#c9a84c]/10 px-2 py-0.5 rounded-full"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <button
                      onClick={() => handleDownload(m.fileUrl, m.title)}
                      className="flex items-center gap-1.5 bg-[#0d0d0d] text-white text-[12px] font-medium px-3 py-1.5 rounded-lg hover:bg-[#c9a84c] hover:text-[#0d0d0d] transition-colors shrink-0"
                    >
                      <Download size={12} /> Download
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* ── Papers ── */}
        {type === "papers" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {loading.papers ? (
              <LoadingGrid count={4} />
            ) : papers.length === 0 ? (
              <EmptyState
                icon={ScrollText}
                message="Koi paper nahi mila"
                sub="Admin ne abhi koi PYQ upload nahi kiya"
              />
            ) : (
              papers.map((p) => (
                <div
                  key={p._id}
                  className="group bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:border-[#c9a84c] hover:shadow-md transition-all duration-200"
                >
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center shrink-0">
                      <ScrollText size={18} className="text-orange-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-800 text-sm line-clamp-1">
                        {p.title}
                      </h3>
                      <p className="text-[12px] text-gray-400 mt-0.5">
                        {p.subjectId?.name}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex gap-2 flex-wrap">
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${examColors[p.examType]}`}
                      >
                        {p.examType === "mid" ? "Mid Sem" : "Final"}
                      </span>
                      <span className="text-[11px] text-gray-400 bg-gray-50 px-2 py-0.5 rounded-full">
                        {p.year}
                      </span>
                    </div>
                    <button
                      onClick={() => handleDownload(p.fileUrl, p.title)}
                      className="flex items-center gap-1.5 bg-[#0d0d0d] text-white text-[12px] font-medium px-3 py-1.5 rounded-lg hover:bg-[#c9a84c] hover:text-[#0d0d0d] transition-colors shrink-0"
                    >
                      <Download size={12} /> Download
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* ── Links ── */}
        {type === "links" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {loading.links ? (
              <LoadingGrid count={4} />
            ) : links.length === 0 ? (
              <EmptyState
                icon={LinkIcon}
                message="Koi link nahi mila"
                sub="Admin ne abhi koi link add nahi kiya"
              />
            ) : (
              links.map((l) => {
                const config = categoryConfig[l.category];
                const Icon = config?.icon || LinkIcon;
                return (
                  <div
                    key={l._id}
                    className="group bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:border-[#c9a84c] hover:shadow-md transition-all duration-200"
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          l.category === "youtube"
                            ? "bg-red-50"
                            : l.category === "website"
                              ? "bg-blue-50"
                              : "bg-green-50"
                        }`}
                      >
                        <Icon
                          size={18}
                          className={
                            l.category === "youtube"
                              ? "text-red-600"
                              : l.category === "website"
                                ? "text-blue-600"
                                : "text-green-600"
                          }
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-800 text-sm line-clamp-1">
                          {l.title}
                        </h3>
                        {l.description && (
                          <p className="text-[12px] text-gray-400 mt-0.5 line-clamp-1">
                            {l.description}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${config?.color}`}
                      >
                        {config?.label}
                      </span>
                      <a
                        href={l.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 bg-[#0d0d0d] text-white text-[12px] font-medium px-3 py-1.5 rounded-lg hover:bg-[#c9a84c] hover:text-[#0d0d0d] transition-colors shrink-0"
                      >
                        <ExternalLink size={12} /> Open
                      </a>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>
    </div>
  );
}
