import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./app/store";

import PublicLayout from "./layouts/PublicLayout";
import AdminLayout from "./layouts/AdminLayout";

import Home from "./pages/Home";
import AdminLogin from "./pages/AdminLogin";

import Dashboard from "./pages/admin/Dashboard";
import ManageSubjects from "./pages/admin/ManageSubjects";
import ManageMaterials from "./pages/admin/ManageMaterials";
import AdminRoute from "./components/AdminRoute";
import ManageBranches from "./pages/admin/ManageBranches";
import ManagePapers from "./pages/admin/ManagePapers";
import ManageLinks from "./pages/admin/ManageLinks";
import ManageAdmins from "./pages/admin/ManageAdmins";
import Explore from "./pages/Explore";
import SubjectDetail from "./pages/subjectDetails";

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/admin/login" element={<AdminLogin />} />
          {/* PUBLIC ROUTES */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<Explore />}/>
            <Route path="/subject/:id" element={<SubjectDetail />} />
          </Route>

          {/* ADMIN ROUTES */}
          <Route
            element={
              <AdminRoute>
                <AdminLayout />
              </AdminRoute>
            }
          >
            <Route path="/admin" element={<Dashboard />} />

            <Route path="/admin/subjects" element={<ManageSubjects />} />
            <Route path="/admin/materials" element={<ManageMaterials />} />
            <Route path="/admin/branches" element={<ManageBranches />} />
            <Route path="/admin/papers" element={<ManagePapers />} />
            <Route path="/admin/links" element={<ManageLinks />} />
            <Route path="/admin/admins" element={<ManageAdmins />} />
          </Route>
          
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
