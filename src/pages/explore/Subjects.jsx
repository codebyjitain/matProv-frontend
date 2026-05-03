import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { fetchExploreSubjects } from "../../features/explore/exploreSlice";
import { BookOpen, ArrowLeft, ChevronRight } from "lucide-react";
import { scrollToTop } from "../../services/scroll";
import { semColors, LoadingGrid, EmptyState, PageHeader } from "./ExploreUtils";

export default function Subjects() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { branchId } = useParams();
  const { state } = useLocation();

  // branch name/code passed via navigate state (fallback to branchId)
  const branchName = state?.branchName ?? branchId;
  const branchCode = state?.branchCode ?? "";

  const { subjects, loading } = useSelector((s) => s.explore);

  useEffect(() => {
    dispatch(fetchExploreSubjects({ branchId }));
  }, [branchId]);

  const subjectsBySemester = subjects.reduce((acc, s) => {
    const sem = s.semester;
    if (!acc[sem]) acc[sem] = [];
    acc[sem].push(s);
    return acc;
  }, {});

  const handleSubjectSelect = (subject) => {
    scrollToTop();
    navigate(`/explore/${branchId}/${subject._id}`, {
      state: {
        branchName,
        branchCode,
        subjectName: subject.name,
        subjectId: subject._id, // ← ye missing tha
      },
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        breadcrumbSteps={["Branches", branchName]}
        onBreadcrumbClick={(i) => {
          if (i === 0) navigate("/explore");
        }}
        title={branchName}
        subtitle={`${branchCode} — semester wise subjects`}
      />

      <div className="px-5 md:px-10 lg:px-16 pt-6">
        <button
          onClick={() => navigate("/explore")}
          className="flex items-center gap-2 text-sm text-gray-400 hover:text-gray-700 transition-colors mb-4"
        >
          <ArrowLeft size={15} /> Back
        </button>
      </div>

      <div className="px-5 md:px-10 lg:px-16 pb-6">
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
      </div>
    </div>
  );
}
