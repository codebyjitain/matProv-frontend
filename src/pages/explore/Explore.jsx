import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fetchExploreBranches } from "../../features/explore/exploreSlice";
import { GitBranch, ChevronRight } from "lucide-react";
import { scrollToTop } from "../../services/scroll";
import {
  branchColors,
  LoadingGrid,
  EmptyState,
  PageHeader,
} from "./ExploreUtils";

export default function Explore() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { branches, loading } = useSelector((state) => state.explore);

  useEffect(() => {
    dispatch(fetchExploreBranches());
  }, []);

  const handleBranchSelect = (branch) => {
    scrollToTop();
    navigate(`/explore/${branch._id}`, {
      state: {
        branchName: branch.name,
        branchCode: branch.code,
        branchId: branch._id, // ← ye bhi add karo
      },
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        breadcrumbSteps={["Branches"]}
        onBreadcrumbClick={() => {}}
        title="Explore Resources"
        subtitle="Apni branch select karo"
      />

      <div className="px-5 md:px-10 lg:px-16 py-6">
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
              const c = branchColors[i % branchColors.length];
              return (
                <button
                  key={branch._id}
                  onClick={() => handleBranchSelect(branch)}
                  className={`group bg-white border ${c.border} rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-[#c9a84c] transition-all duration-200 text-left relative overflow-hidden`}
                >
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
      </div>
    </div>
  );
}
