import { Outlet } from "react-router-dom";
import AdminNavbar from "../components/AdminNavbar";
import Footer from "../components/Footer";

const AdminLayout = () => {
  return (
    <div className="flex">
      {/* future me sidebar add karega */}
      <div className="flex-1">
        <AdminNavbar />
        <Outlet />
        <Footer/>
      </div>
    </div>
  );
};

export default AdminLayout;