import { useNavigate, useParams, useLocation } from "react-router-dom";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { scrollToTop } from "../../services/scroll";
import { contentTypes, PageHeader } from "./ExploreUtils";

export default function ContentType() {
  const navigate = useNavigate();
  const { branchId } = useParams();
  const { state } = useLocation();

  const subjectId = state?.subjectId; // API call mein ye use karo
  const branchName = state?.branchName ?? "Branch";
  const subjectName = state?.subjectName ?? "Subject";

  const handleTypeSelect = (typeKey) => {
    scrollToTop();
    navigate(`/explore/${branchId}/${subjectId}/${typeKey}`, {
      state: { branchName, subjectName },
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        breadcrumbSteps={["Branches", branchName, subjectName]}
        onBreadcrumbClick={(i) => {
          if (i === 0) navigate("/explore");
          if (i === 1) navigate(`/explore/${branchId}`, { state: { branchName } });
        }}
        title={subjectName}
        subtitle="Kya dekhna chahte ho?"
      />

      <div className="px-5 md:px-10 lg:px-16 pt-6">
        <button
          onClick={() => navigate(`/explore/${branchId}`, { state: { branchName } })}
          className="flex items-center gap-2 text-sm text-gray-400 hover:text-gray-700 transition-colors mb-4"
        >
          <ArrowLeft size={15} /> Back
        </button>
      </div>

      <div className="px-5 md:px-10 lg:px-16 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl">
          {contentTypes.map((type) => (
            <button
              key={type.key}
              onClick={() => handleTypeSelect(type.key)}
              className={`group bg-white border ${type.border} rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-[#c9a84c] transition-all duration-200 text-left`}
            >
              <div className={`w-12 h-12 rounded-xl ${type.iconBg} flex items-center justify-center mb-4`}>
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
      </div>
    </div>
  );
}