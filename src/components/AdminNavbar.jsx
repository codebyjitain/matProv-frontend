import { LayoutDashboard } from "lucide-react";
import { useSelector } from "react-redux";


const AdminNavbar = () => {
  const { admin } = useSelector((state) => state.auth);
  

  return (
    <div>
      <div className="bg-[#0d0d0d] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between">
          <div className="flex items-center gap-3 mb-1">
            <LayoutDashboard size={20} className="text-[#c9a84c]" />
            <h1 className="text-xl sm:text-2xl font-bold text-white">
              Admin Dashboard
            </h1>
          </div>
          <div className="flex md:flex-row flex-col gap-5">
            <div>
              <p className="text-white/50 text-lg ml-8">
                Welcome back{" "}
                <span className="text-[#c9a84c] capitalize">{admin?.name}</span>
              </p>
              <p className="text-white/50 text-sm ml-8">
                {admin?.role === "super_admin" ? "Super Admin" : "Admin"}
              </p>
            </div>
            {/* <button
              onClick={() => navigate("/logout")}
              className="bg-linear-to-r from-[#c9a84c] to-[#f0d080] text-black px-4 py-2 rounded-md text-sm font-semibold hover:scale-105 transition shadow-md  items-center gap-1"
            >
              <LogOut size={14} />
            </button> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminNavbar;
