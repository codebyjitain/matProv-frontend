import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchSubjects,
  addSubject,
  updateSubject,
  deleteSubject,
} from "../../features/subject/subjectSlice";
import { fetchBranches } from "../../features/branch/branchSlice";
import {
  BookOpen,
  Plus,
  Trash2,
  X,
  Loader2,
  AlertCircle,
  Pencil,
  ArrowLeft,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { scrollToTop } from "../../services/scroll";

const defaultForm = { name: "", branchId: "", semester: "" };

const semColors = {
  1: "bg-blue-50 text-blue-600",
  2: "bg-purple-50 text-purple-600",
  3: "bg-green-50 text-green-600",
  4: "bg-orange-50 text-orange-600",
  5: "bg-pink-50 text-pink-600",
  6: "bg-yellow-50 text-yellow-600",
  7: "bg-red-50 text-red-600",
  8: "bg-gray-50 text-gray-600",
};

const ManageSubjects = () => {
  const dispatch = useDispatch();
  const { subjects, loading } = useSelector((state) => state.subject);
  const { branches } = useSelector((state) => state.branch);
  const navigate = useNavigate();

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(defaultForm);
  const [editingId, setEditingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [filterBranch, setFilterBranch] = useState("");
  const [filterSem, setFilterSem] = useState("");

  useEffect(() => {
    dispatch(fetchSubjects({}));
    dispatch(fetchBranches());
  }, []);

  const openAddForm = () => {
    setEditingId(null);
    setForm(defaultForm);
    setShowForm(true);
  };

  const openEditForm = (subject) => {
    setEditingId(subject._id);
    setForm({
      name: subject.name,
      branchId: subject.branchId?._id || subject.branchId,
      semester: subject.semester,
    });
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(defaultForm);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    if (editingId) {
      await dispatch(updateSubject({ id: editingId, data: form }));
    } else {
      await dispatch(addSubject(form));
    }
    closeForm();
    setSubmitting(false);
  };

  const handleDelete = async (id) => {
    setDeleteId(id);
    await dispatch(deleteSubject(id));
    setDeleteId(null);
  };

  const handleFilter = () => {
    const params = {};
    if (filterBranch) params.branchId = filterBranch;
    if (filterSem) params.semester = filterSem;
    dispatch(fetchSubjects(params));
  };

  const resetFilter = () => {
    setFilterBranch("");
    setFilterSem("");
    dispatch(fetchSubjects({}));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#0d0d0d] px-8 py-8">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <BookOpen size={20} className="text-[#c9a84c]" />
              <h1 className="text-xl font-bold text-white">Manage Subjects</h1>
            </div>
            <p className="text-white/40 text-sm ml-8">
              Add, edit or remove subjects semester wise
            </p>
          </div>
          <button
            onClick={openAddForm}
            className="flex items-center gap-2 bg-[#c9a84c] text-[#0d0d0d] px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#f0d080] transition-colors"
          >
            <Plus size={16} />
            Add Subject
          </button>
        </div>
      </div>
      <div className="px-5 md:px-10 lg:px-16 pt-6">
        <button
          onClick={() => {
            navigate("/admin");
            scrollToTop();
          }}
          className="flex items-center gap-2 text-sm text-gray-400 hover:text-gray-700 transition-colors mb-2"
        >
          <ArrowLeft size={15} />
          Back
        </button>
      </div>

      <div className="px-8 py-8 max-w-5xl">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
            <div className="text-[11px] font-semibold text-blue-600 uppercase tracking-widest mb-2">
              Total Subjects
            </div>
            <div className="text-3xl font-bold text-blue-600">
              {subjects.length}
            </div>
          </div>
          <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
            <div className="text-[11px] font-semibold text-purple-600 uppercase tracking-widest mb-2">
              Branches
            </div>
            <div className="text-3xl font-bold text-purple-600">
              {branches.length}
            </div>
          </div>
          <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
            <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest mb-2">
              Last Added
            </div>
            <div className="text-sm font-semibold text-gray-600 mt-2 truncate">
              {subjects.length > 0 ? subjects[subjects.length - 1]?.name : "—"}
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm mb-6 flex flex-wrap items-end gap-3">
          <div className="flex-1 min-w-[140px]">
            <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider block mb-1.5">
              Branch
            </label>
            <select
              value={filterBranch}
              onChange={(e) => setFilterBranch(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] transition-all"
            >
              <option value="">All Branches</option>
              {branches.map((b) => (
                <option key={b._id} value={b._id}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>
          <div className="flex-1 min-w-[120px]">
            <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider block mb-1.5">
              Semester
            </label>
            <select
              value={filterSem}
              onChange={(e) => setFilterSem(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] transition-all"
            >
              <option value="">All Semesters</option>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                <option key={s} value={s}>
                  Semester {s}
                </option>
              ))}
            </select>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleFilter}
              className="bg-[#c9a84c] text-[#0d0d0d] px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#f0d080] transition-colors"
            >
              Apply
            </button>
            <button
              onClick={resetFilter}
              className="border border-gray-200 text-gray-500 px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Subject Cards */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 size={24} className="animate-spin text-gray-300" />
          </div>
        ) : subjects.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mb-4">
              <BookOpen size={28} className="text-gray-300" />
            </div>
            <p className="text-gray-400 font-medium mb-1">
              Koi subject nahi mila
            </p>
            <p className="text-gray-300 text-sm">
              Add Subject button se pehla subject add karo
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {subjects.map((subject, index) => (
              <div
                key={subject._id}
                className="group bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:border-[#c9a84c] hover:shadow-md transition-all duration-200 flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                    <BookOpen size={20} className="text-blue-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800 text-[15px] group-hover:text-[#c9a84c] transition-colors">
                      {subject.name}
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${semColors[subject.semester]}`}
                      >
                        Sem {subject.semester}
                      </span>
                      <span className="text-[11px] text-gray-400">
                        {subject.branchId?.name || "—"}
                      </span>
                      <span className="text-gray-200">·</span>
                      <span className="text-[11px] text-gray-300">
                        #{index + 1}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => openEditForm(subject)}
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-300 hover:bg-blue-50 hover:text-blue-500 transition-all"
                  >
                    <Pencil size={14} />
                  </button>
                  <button
                    onClick={() => handleDelete(subject._id)}
                    disabled={deleteId === subject._id}
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-300 hover:bg-red-50 hover:text-red-500 transition-all disabled:opacity-50"
                  >
                    {deleteId === subject._id ? (
                      <Loader2 size={15} className="animate-spin" />
                    ) : (
                      <Trash2 size={15} />
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center px-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-7">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  {editingId ? "Edit Subject" : "Add New Subject"}
                </h2>
                <p className="text-gray-400 text-sm mt-0.5">
                  {editingId
                    ? "Subject ki details update karo"
                    : "Naya subject add karo"}
                </p>
              </div>
              <button
                onClick={closeForm}
                className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-400 hover:bg-gray-200 transition-colors"
              >
                <X size={15} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1.5">
                  Subject Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Data Structures & Algorithms"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] focus:border-transparent transition-all"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1.5">
                  Branch
                </label>
                <select
                  value={form.branchId}
                  onChange={(e) =>
                    setForm({ ...form, branchId: e.target.value })
                  }
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] focus:border-transparent transition-all"
                  required
                >
                  <option value="">Select Branch</option>
                  {branches.map((b) => (
                    <option key={b._id} value={b._id}>
                      {b.name} ({b.code})
                    </option>
                  ))}
                </select>
                {branches.length === 0 && (
                  <p className="text-[11px] text-red-400 mt-1.5 flex items-center gap-1">
                    <AlertCircle size={11} />
                    Pehle koi branch add karo
                  </p>
                )}
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1.5">
                  Semester
                </label>
                <select
                  value={form.semester}
                  onChange={(e) =>
                    setForm({ ...form, semester: e.target.value })
                  }
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] focus:border-transparent transition-all"
                  required
                >
                  <option value="">Select Semester</option>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                    <option key={s} value={s}>
                      Semester {s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeForm}
                  className="flex-1 border border-gray-200 text-gray-500 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting || branches.length === 0}
                  className="flex-1 bg-[#c9a84c] text-[#0d0d0d] py-2.5 rounded-xl text-sm font-semibold hover:bg-[#f0d080] transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={14} className="animate-spin" />{" "}
                      {editingId ? "Updating..." : "Adding..."}
                    </>
                  ) : editingId ? (
                    <>
                      <Pencil size={14} /> Update Subject
                    </>
                  ) : (
                    <>
                      <Plus size={14} /> Add Subject
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageSubjects;
