import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { downloadPdf } from "../utils/download";
import {
  fetchExploreBranches,
  fetchExploreSubjects,
  fetchExploreMaterials,
  fetchExplorePapers,
  fetchExploreLinks,
} from "../features/explore/exploreSlice";
import {
  GitBranch,
  BookOpen,
  FileText,
  ScrollText,
  Link as LinkIcon,
  Download,
  ExternalLink,
  ChevronRight,
  ArrowLeft,
  Video,
  Globe,
  BookMarked,
} from "lucide-react";
import { scrollToTop } from "../services/scroll";

const semColors = {
  1: "bg-blue-50 text-blue-600 border-blue-100",
  2: "bg-purple-50 text-purple-600 border-purple-100",
  3: "bg-green-50 text-green-600 border-green-100",
  4: "bg-orange-50 text-orange-600 border-orange-100",
  5: "bg-pink-50 text-pink-600 border-pink-100",
  6: "bg-yellow-50 text-yellow-600 border-yellow-100",
  7: "bg-red-50 text-red-600 border-red-100",
  8: "bg-gray-50 text-gray-600 border-gray-200",
};

const typeColors = {
  pdf: "bg-red-50 text-red-600",
  video: "bg-blue-50 text-blue-600",
  notes: "bg-green-50 text-green-600",
};

const examColors = {
  mid: "bg-orange-50 text-orange-600",
  final: "bg-red-50 text-red-600",
};

const categoryConfig = {
  youtube: { label: "YouTube", color: "bg-red-50 text-red-600", icon: Video },
  website: { label: "Website", color: "bg-blue-50 text-blue-600", icon: Globe },
  docs: {
    label: "Docs",
    color: "bg-green-50 text-green-600",
    icon: BookMarked,
  },
};

const contentTypes = [
  {
    key: "materials",
    label: "Study Materials",
    desc: "Notes, PDFs, books",
    icon: FileText,
    iconBg: "bg-green-50",
    iconColor: "text-green-600",
    border: "border-green-100",
  },
  {
    key: "papers",
    label: "Previous Papers",
    desc: "Mid sem & final PYQs",
    icon: ScrollText,
    iconBg: "bg-orange-50",
    iconColor: "text-orange-600",
    border: "border-orange-100",
  },
  {
    key: "links",
    label: "Important Links",
    desc: "YouTube, docs, websites",
    icon: LinkIcon,
    iconBg: "bg-pink-50",
    iconColor: "text-pink-600",
    border: "border-pink-100",
  },
];

const LoadingGrid = ({ count = 6 }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
    {[...Array(count)].map((_, i) => (
      <div
        key={i}
        className="bg-white border border-gray-100 rounded-2xl p-5 animate-pulse"
      >
        <div className="flex gap-3 mb-3">
          <div className="w-11 h-11 bg-gray-100 rounded-xl" />
          <div className="flex-1">
            <div className="h-4 bg-gray-100 rounded w-3/4 mb-2" />
            <div className="h-3 bg-gray-100 rounded w-1/2" />
          </div>
        </div>
        <div className="h-3 bg-gray-100 rounded w-full" />
      </div>
    ))}
  </div>
);

const EmptyState = ({ icon: Icon, message, sub }) => (
  <div className="flex flex-col items-center justify-center py-20 text-center col-span-3">
    <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mb-4">
      <Icon size={28} className="text-gray-300" />
    </div>
    <p className="text-gray-400 font-medium mb-1">{message}</p>
    {sub && <p className="text-gray-300 text-sm">{sub}</p>}
  </div>
);

// Breadcrumb
const Breadcrumb = ({ steps, onStepClick }) => (
  <div className="flex items-center gap-1.5 flex-wrap">
    {steps.map((step, i) => (
      <div key={i} className="flex items-center gap-1.5">
        {i > 0 && <ChevronRight size={13} className="text-white/20" />}
        <button
          onClick={() => onStepClick(i)}
          className={`text-sm transition-colors ${
            i === steps.length - 1
              ? "text-[#c9a84c] font-medium"
              : "text-white/40 hover:text-white/70"
          }`}
        >
          {step}
        </button>
      </div>
    ))}
  </div>
);

export default function Explore() {
  const dispatch = useDispatch();
  const { branches, subjects, materials, papers, links, loading } = useSelector(
    (state) => state.explore,
  );

  // Step: 'branches' | 'subjects' | 'contentType' | 'content'
  const [step, setStep] = useState("branches");
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [selectedType, setSelectedType] = useState(null);

  useEffect(() => {
    dispatch(fetchExploreBranches());
  }, []);

  const handleDownload = (fileUrl, title) => {
    downloadPdf(fileUrl, title);
  };

  const handleBranchSelect = (branch) => {
    scrollToTop();
    setSelectedBranch(branch);
    setSelectedSubject(null);
    setSelectedType(null);
    setStep("subjects");
    dispatch(fetchExploreSubjects({ branchId: branch._id }));
  };

  const handleSubjectSelect = (subject) => {
    scrollToTop();
    setSelectedSubject(subject);
    setSelectedType(null);
    setStep("contentType");
  };

  const handleTypeSelect = (type) => {
    scrollToTop();
    setSelectedType(type);
    setStep("content");
    const params = { subjectId: selectedSubject._id };
    if (type === "materials") dispatch(fetchExploreMaterials(params));
    if (type === "papers") dispatch(fetchExplorePapers(params));
    if (type === "links") dispatch(fetchExploreLinks(params));
  };

  const goToStep = (stepIndex) => {
    if (stepIndex === 0) {
      setStep("branches");
      setSelectedBranch(null);
      setSelectedSubject(null);
      setSelectedType(null);
    }
    if (stepIndex === 1) {
      setStep("subjects");
      setSelectedSubject(null);
      setSelectedType(null);
    }
    if (stepIndex === 2) {
      setStep("contentType");
      setSelectedType(null);
    }
  };

  // Breadcrumb steps
  const breadcrumbSteps = ["Branches"];
  if (selectedBranch) breadcrumbSteps.push(selectedBranch.name);
  if (selectedSubject) breadcrumbSteps.push(selectedSubject.name);
  if (selectedType)
    breadcrumbSteps.push(
      contentTypes.find((t) => t.key === selectedType)?.label,
    );

  // Group subjects by semester
  const subjectsBySemester = subjects.reduce((acc, s) => {
    const sem = s.semester;
    if (!acc[sem]) acc[sem] = [];
    acc[sem].push(s);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#0d0d0d] px-5 md:px-10 lg:px-16 py-8">
        <Breadcrumb steps={breadcrumbSteps} onStepClick={goToStep} />
        <h1 className="text-2xl md:text-3xl font-bold text-white mt-3 mb-1">
          {step === "branches" && "Explore Resources"}
          {step === "subjects" && selectedBranch?.name}
          {step === "contentType" && selectedSubject?.name}
          {step === "content" &&
            contentTypes.find((t) => t.key === selectedType)?.label}
        </h1>
        <p className="text-white/40 text-sm">
          {step === "branches" && "Apni branch select karo"}
          {step === "subjects" &&
            `${selectedBranch?.code} — semester wise subjects`}
          {step === "contentType" && "Kya dekhna chahte ho?"}
          {step === "content" && `${selectedSubject?.name} ke resources`}
        </p>
      </div>

      {/* Back button — step 2 onwards */}
      {step !== "branches" && (
        <div className="px-5 md:px-10 lg:px-16 pt-6">
          <button
            onClick={() => {
              if (step === "subjects") goToStep(0);
              if (step === "contentType") goToStep(1);
              if (step === "content") goToStep(2);
            }}
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-gray-700 transition-colors mb-2"
          >
            <ArrowLeft size={15} />
            Back
          </button>
        </div>
      )}

      <div className="px-5 md:px-10 lg:px-16 py-6">
        {/* Step 1 — Branches */}
        {step === "branches" && (
          <>
            {loading.branches ? (
              <LoadingGrid count={4} />
            ) : branches.length === 0 ? (
              <div className="grid grid-cols-1">
                <EmptyState
                  icon={GitBranch}
                  message="Koi branch nahi mili"
                  sub="Admin se contact karo"
                />
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {branches.map((branch, i) => {
                  const colors = [
                    {
                      bg: "bg-purple-50",
                      text: "text-purple-600",
                      border: "border-purple-100",
                      num: "text-purple-100",
                    },
                    {
                      bg: "bg-blue-50",
                      text: "text-blue-600",
                      border: "border-blue-100",
                      num: "text-blue-100",
                    },
                    {
                      bg: "bg-green-50",
                      text: "text-green-600",
                      border: "border-green-100",
                      num: "text-green-100",
                    },
                    {
                      bg: "bg-orange-50",
                      text: "text-orange-600",
                      border: "border-orange-100",
                      num: "text-orange-100",
                    },
                    {
                      bg: "bg-pink-50",
                      text: "text-pink-600",
                      border: "border-pink-100",
                      num: "text-pink-100",
                    },
                    {
                      bg: "bg-teal-50",
                      text: "text-teal-600",
                      border: "border-teal-100",
                      num: "text-teal-100",
                    },
                  ];
                  const c = colors[i % colors.length];
                  return (
                    <button
                      key={branch._id}
                      onClick={() => handleBranchSelect(branch)}
                      className={`group bg-white border ${c.border} rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-[#c9a84c] transition-all duration-200 text-left relative overflow-hidden`}
                    >
                      {/* Big code watermark */}
                      <div
                        className={`absolute right-4 top-2 text-6xl font-black ${c.num} select-none`}
                      >
                        {branch.code}
                      </div>
                      <div
                        className={`w-12 h-12 rounded-xl ${c.bg} flex items-center justify-center mb-4`}
                      >
                        <GitBranch size={22} className={c.text} />
                      </div>
                      <h3 className="font-bold text-gray-800 text-base group-hover:text-[#c9a84c] transition-colors mb-1">
                        {branch.name}
                      </h3>
                      <p className={`text-xs font-semibold ${c.text}`}>
                        {branch.code}
                      </p>
                      <div className="flex items-center gap-1 mt-4 text-xs text-gray-300 group-hover:text-[#c9a84c] transition-colors font-medium">
                        Explore subjects <ChevronRight size={13} />
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </>
        )}

        {/* Step 2 — Subjects grouped by semester */}
        {step === "subjects" && (
          <>
            {loading.subjects ? (
              <LoadingGrid count={6} />
            ) : subjects.length === 0 ? (
              <EmptyState
                icon={BookOpen}
                message="Is branch mein koi subject nahi"
                sub="Admin se request karo"
              />
            ) : (
              <div className="flex flex-col gap-8">
                {Object.keys(subjectsBySemester)
                  .sort((a, b) => a - b)
                  .map((sem) => (
                    <div key={sem}>
                      {/* Semester Header */}
                      <div className="flex items-center gap-3 mb-4">
                        <span
                          className={`text-xs font-bold px-3 py-1.5 rounded-full border ${semColors[sem]}`}
                        >
                          Semester {sem}
                        </span>
                        <div className="flex-1 h-px bg-gray-200" />
                        <span className="text-xs text-gray-300">
                          {subjectsBySemester[sem].length} subjects
                        </span>
                      </div>

                      {/* Subject Cards */}
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                        {subjectsBySemester[sem].map((subject) => (
                          <button
                            key={subject._id}
                            onClick={() => handleSubjectSelect(subject)}
                            className="group bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:border-[#c9a84c] hover:shadow-md transition-all duration-200 text-left"
                          >
                            <div className="flex items-center gap-3 mb-3">
                              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                                <BookOpen size={18} className="text-blue-600" />
                              </div>
                              <h3 className="font-semibold text-gray-800 text-sm group-hover:text-[#c9a84c] transition-colors line-clamp-2 leading-snug">
                                {subject.name}
                              </h3>
                            </div>
                            <div className="flex items-center justify-between">
                              <span
                                className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${semColors[subject.semester]}`}
                              >
                                Sem {subject.semester}
                              </span>
                              <span className="text-[11px] text-gray-300 group-hover:text-[#c9a84c] transition-colors font-medium flex items-center gap-0.5">
                                Select <ChevronRight size={12} />
                              </span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </>
        )}

        {/* Step 3 — Content Type Selection */}
        {step === "contentType" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl">
            {contentTypes.map((type) => (
              <button
                key={type.key}
                onClick={() => handleTypeSelect(type.key)}
                className={`group bg-white border ${type.border} rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-[#c9a84c] transition-all duration-200 text-left`}
              >
                <div
                  className={`w-12 h-12 rounded-xl ${type.iconBg} flex items-center justify-center mb-4`}
                >
                  <type.icon size={22} className={type.iconColor} />
                </div>
                <h3 className="font-bold text-gray-800 text-base group-hover:text-[#c9a84c] transition-colors mb-1">
                  {type.label}
                </h3>
                <p className="text-xs text-gray-400">{type.desc}</p>
                <div className="flex items-center gap-1 mt-4 text-xs text-gray-300 group-hover:text-[#c9a84c] transition-colors font-medium">
                  View all <ChevronRight size={13} />
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Step 4 — Content */}
        {step === "content" && (
          <div>
            {/* Materials */}
            {selectedType === "materials" && (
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
                          <Download size={12} />
                          Download
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* Papers */}
            {selectedType === "papers" && (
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
                          <Download size={12} />
                          Download
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* Links */}
            {selectedType === "links" && (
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
                            <ExternalLink size={12} />
                            Open
                          </a>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
