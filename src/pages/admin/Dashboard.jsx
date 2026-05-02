import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { fetchStats } from "../../features/stats/statsSlice";
import {
  GitBranch,
  BookOpen,
  FileText,
  ScrollText,
  Link as LinkIcon,
  Users,
  
  TrendingUp,
  Loader2,
  
} from "lucide-react";


/* ✅ SAME DATA (unchanged) */
const allCards = [
  {
    title: "Manage Branches",
    desc: "Add or remove college branches",
    icon: GitBranch,
    path: "/admin/branches",
    iconBg: "bg-purple-50",
    iconColor: "text-purple-600",
    statKey: "branches",
  },
  {
    title: "Manage Subjects",
    desc: "Add or remove subjects semester wise",
    icon: BookOpen,
    path: "/admin/subjects",
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
    statKey: "subjects",
  },
  {
    title: "Study Materials",
    desc: "Upload notes, books, PDFs",
    icon: FileText,
    path: "/admin/materials",
    iconBg: "bg-green-50",
    iconColor: "text-green-600",
    statKey: "materials",
  },
  {
    title: "Previous Papers",
    desc: "Upload mid sem & final PYQs",
    icon: ScrollText,
    path: "/admin/papers",
    iconBg: "bg-orange-50",
    iconColor: "text-orange-600",
    statKey: "papers",
  },
  {
    title: "Important Links",
    desc: "Add YouTube, docs, website links",
    icon: LinkIcon,
    path: "/admin/links",
    iconBg: "bg-pink-50",
    iconColor: "text-pink-600",
    statKey: "links",
  },
  {
    title: "Manage Admins",
    desc: "Add or deactivate admin accounts",
    icon: Users,
    path: "/admin/admins",
    iconBg: "bg-red-50",
    iconColor: "text-red-600",
    statKey: "admins",
    superAdminOnly: true,
  },
];

const statCards = [
  {
    label: "Branches",
    key: "branches",
    color: "text-purple-600",
    bg: "bg-purple-50",
    border: "border-purple-100",
    icon: GitBranch,
  },
  {
    label: "Subjects",
    key: "subjects",
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-100",
    icon: BookOpen,
  },
  {
    label: "Study Materials",
    key: "materials",
    color: "text-green-600",
    bg: "bg-green-50",
    border: "border-green-100",
    icon: FileText,
  },
  {
    label: "Previous Papers",
    key: "papers",
    color: "text-orange-600",
    bg: "bg-orange-50",
    border: "border-orange-100",
    icon: ScrollText,
  },
  {
    label: "Important Links",
    key: "links",
    color: "text-pink-600",
    bg: "bg-pink-50",
    border: "border-pink-100",
    icon: LinkIcon,
  },
  {
    label: "Admins",
    key: "admins",
    color: "text-red-600",
    bg: "bg-red-50",
    border: "border-red-100",
    icon: Users,
  },
];

const Dashboard = () => {
  const dispatch = useDispatch();
  const { admin } = useSelector((state) => state.auth);
  const { data: stats, loading } = useSelector((state) => state.stats);
  

  useEffect(() => {
    dispatch(fetchStats());
  }, [dispatch]);

  const visibleCards = allCards.filter((card) =>
    card.superAdminOnly ? admin?.role === "super_admin" : true,
  );

  return (
    <div className="min-h-screen bg-[#f8f9fb]">
      

      {/* Main */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="flex items-center gap-3 mb-5">
          <TrendingUp size={15} className="text-gray-400" />
          <span className="text-xs text-gray-400 uppercase">Overview</span>
          <div className="flex-1 h-px bg-gray-200" />
          {loading && <Loader2 className="animate-spin" size={14} />}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
          {statCards.map(({ key, label, icon: Icon, color, bg, border }) => (
            <div
              key={key}
              className={`bg-white border ${border} rounded-xl p-4`}
            >
              <div
                className={`w-9 h-9 ${bg} rounded flex items-center justify-center mb-2`}
              >
                <Icon size={16} className={color} />
              </div>

              <div className={`text-xl font-bold ${color}`}>
                {loading ? "..." : (stats?.[key] ?? 0)}
              </div>

              <div className="text-xs text-gray-400">{label}</div>
            </div>
          ))}
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleCards.map((card) => (
            <Link
              key={card.title}
              to={card.path}
              className="group bg-white border rounded-xl p-5 hover:shadow-lg hover:border-[#c9a84c] transition"
            >
              <div className="flex justify-between mb-4">
                <div
                  className={`w-11 h-11 ${card.iconBg} rounded flex items-center justify-center`}
                >
                  <card.icon size={20} className={card.iconColor} />
                </div>

                <div className="text-right">
                  <div className={`font-bold ${card.iconColor}`}>
                    {loading ? "..." : (stats?.[card.statKey] ?? 0)}
                  </div>
                  <div className="text-[10px] text-gray-400">total</div>
                </div>
              </div>

              <h3 className="font-semibold text-gray-800 group-hover:text-[#c9a84c]">
                {card.title}
              </h3>

              <p className="text-sm text-gray-400 mt-1">{card.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
