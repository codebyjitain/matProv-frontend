import { ChevronRight, Video, Globe, BookMarked, FileText, ScrollText, Link as LinkIcon } from "lucide-react";

export const semColors = {
  1: "bg-blue-50 text-blue-600 border-blue-100",
  2: "bg-purple-50 text-purple-600 border-purple-100",
  3: "bg-green-50 text-green-600 border-green-100",
  4: "bg-orange-50 text-orange-600 border-orange-100",
  5: "bg-pink-50 text-pink-600 border-pink-100",
  6: "bg-yellow-50 text-yellow-600 border-yellow-100",
  7: "bg-red-50 text-red-600 border-red-100",
  8: "bg-gray-50 text-gray-600 border-gray-200",
};

export const typeColors = {
  pdf: "bg-red-50 text-red-600",
  video: "bg-blue-50 text-blue-600",
  notes: "bg-green-50 text-green-600",
};

export const examColors = {
  mid: "bg-orange-50 text-orange-600",
  final: "bg-red-50 text-red-600",
};

export const categoryConfig = {
  youtube: { label: "YouTube", color: "bg-red-50 text-red-600", icon: Video },
  website: { label: "Website", color: "bg-blue-50 text-blue-600", icon: Globe },
  docs: { label: "Docs", color: "bg-green-50 text-green-600", icon: BookMarked },
};

export const contentTypes = [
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

export const branchColors = [
  { bg: "bg-purple-50", text: "text-purple-600", border: "border-purple-100", num: "text-purple-100" },
  { bg: "bg-blue-50",   text: "text-blue-600",   border: "border-blue-100",   num: "text-blue-100"   },
  { bg: "bg-green-50",  text: "text-green-600",  border: "border-green-100",  num: "text-green-100"  },
  { bg: "bg-orange-50", text: "text-orange-600", border: "border-orange-100", num: "text-orange-100" },
  { bg: "bg-pink-50",   text: "text-pink-600",   border: "border-pink-100",   num: "text-pink-100"   },
  { bg: "bg-teal-50",   text: "text-teal-600",   border: "border-teal-100",   num: "text-teal-100"   },
];

// ─── Shared UI Components ───────────────────────────────────────────────────

export const LoadingGrid = ({ count = 6 }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
    {[...Array(count)].map((_, i) => (
      <div key={i} className="bg-white border border-gray-100 rounded-2xl p-5 animate-pulse">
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

export const EmptyState = ({ icon: Icon, message, sub }) => (
  <div className="flex flex-col items-center justify-center py-20 text-center col-span-3">
    <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mb-4">
      <Icon size={28} className="text-gray-300" />
    </div>
    <p className="text-gray-400 font-medium mb-1">{message}</p>
    {sub && <p className="text-gray-300 text-sm">{sub}</p>}
  </div>
);

export const Breadcrumb = ({ steps, onStepClick }) => (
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

export const PageHeader = ({ breadcrumbSteps, onBreadcrumbClick, title, subtitle }) => (
  <div className="bg-[#0d0d0d] px-5 md:px-10 lg:px-16 py-8">
    <Breadcrumb steps={breadcrumbSteps} onStepClick={onBreadcrumbClick} />
    <h1 className="text-2xl md:text-3xl font-bold text-white mt-3 mb-1">{title}</h1>
    <p className="text-white/40 text-sm">{subtitle}</p>
  </div>
);

export const BackButton = ({ onClick }) => (
  <div className="px-5 md:px-10 lg:px-16 pt-6">
    <button
      onClick={onClick}
      className="flex items-center gap-2 text-sm text-gray-400 hover:text-gray-700 transition-colors mb-2"
    >
      {/* ArrowLeft imported where used */}
      ← Back
    </button>
  </div>
);