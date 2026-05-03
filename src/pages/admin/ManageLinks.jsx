import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchLinks,
  addLink,
  deleteLink,
  updateLink,
} from "../../features/link/linkSlice";
import { fetchBranches } from "../../features/branch/branchSlice";
import { fetchSubjects } from "../../features/subject/subjectSlice";
import {
  Link as LinkIcon,
  Plus,
  Trash2,
  X,
  Loader2,
  Video,
  Globe,
  BookMarked,
  ExternalLink,
  Pencil,
  ArrowLeft,
} from "lucide-react";
import {useNavigate} from 'react-router-dom'
import { scrollToTop } from "../../services/scroll";

const categories = ["youtube", "website", "docs"];

const categoryConfig = {
  youtube: {
    label: "YouTube",
    color: "bg-red-50 text-red-600",
    border: "border-red-100",
    icon: Video,
    iconColor: "text-red-600",
    iconBg: "bg-red-50",
  },
  website: {
    label: "Website",
    color: "bg-blue-50 text-blue-600",
    border: "border-blue-100",
    icon: Globe,
    iconColor: "text-blue-600",
    iconBg: "bg-blue-50",
  },
  docs: {
    label: "Docs",
    color: "bg-green-50 text-green-600",
    border: "border-green-100",
    icon: BookMarked,
    iconColor: "text-green-600",
    iconBg: "bg-green-50",
  },
};

const ManageLinks = () => {
  const dispatch = useDispatch();
  const { links, loading } = useSelector((state) => state.link);
  const { branches } = useSelector((state) => state.branch);
  const { subjects } = useSelector((state) => state.subject);
  const navigate = useNavigate()

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    title: "",
    url: "",
    description: "",
    category: "",
    branchId: "",
    subjectId: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [filterCategory, setFilterCategory] = useState("");
  const [filterBranch, setFilterBranch] = useState("");
  const [filterSubject, setFilterSubject] = useState("");

  useEffect(() => {
    dispatch(fetchLinks({}));
    dispatch(fetchBranches());
  }, []);

  useEffect(() => {
    if (form.branchId) dispatch(fetchSubjects({ branchId: form.branchId }));
  }, [form.branchId]);

  useEffect(() => {
    if (filterBranch) dispatch(fetchSubjects({ branchId: filterBranch }));
  }, [filterBranch]);

  const resetForm = () => {
    setForm({
      title: "",
      url: "",
      description: "",
      category: "",
      branchId: "",
      subjectId: "",
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const payload = {
      title: form.title,
      url: form.url,
      description: form.description,
      category: form.category,
      branchId: form.branchId || null,
      subjectId: form.subjectId || null,
    };

    if (editingId) {
      await dispatch(updateLink({ id: editingId, data: payload }));
    } else {
      await dispatch(addLink(payload));
    }

    resetForm();
    setEditingId(null);
    setSubmitting(false);
  };

  const handleDelete = async (id) => {
    setDeleteId(id);
    await dispatch(deleteLink(id));
    setDeleteId(null);
  };

  const handleFilter = () => {
    const params = {};
    if (filterCategory) params.category = filterCategory;
    if (filterBranch) params.branchId = filterBranch;
    if (filterSubject) params.subjectId = filterSubject;
    dispatch(fetchLinks(params));
  };

  const resetFilter = () => {
    setFilterCategory("");
    setFilterBranch("");
    setFilterSubject("");
    dispatch(fetchLinks({}));
  };

  const filteredSubjects = form.branchId
    ? subjects.filter(
        (s) =>
          s.branchId?._id === form.branchId || s.branchId === form.branchId,
      )
    : subjects;

  const filterSubjects = filterBranch
    ? subjects.filter(
        (s) => s.branchId?._id === filterBranch || s.branchId === filterBranch,
      )
    : subjects;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#0d0d0d] px-8 py-8">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <LinkIcon size={20} className="text-[#c9a84c]" />
              <h1 className="text-xl font-bold text-white">Important Links</h1>
            </div>
            <p className="text-white/40 text-sm ml-8">
              YouTube, docs, websites — students ke liye curate karo
            </p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 bg-[#c9a84c] text-[#0d0d0d] px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#f0d080] transition-colors"
          >
            <Plus size={16} />
            Add Link
          </button>
        </div>
      </div>
      <div className="px-5 md:px-10 lg:px-16 pt-6">
        <button onClick={()=> {
          navigate('/admin')
          scrollToTop()
        }} className="flex items-center gap-2 text-sm text-gray-400 hover:text-gray-700 transition-colors mb-2">
          <ArrowLeft size={15} />
          Back
        </button>
      </div>
      <div className="px-8 py-8 max-w-5xl">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
            <div className="text-[11px] font-semibold text-pink-600 uppercase tracking-widest mb-2">
              Total Links
            </div>
            <div className="text-3xl font-bold text-pink-600">
              {links.length}
            </div>
          </div>
          {categories.map((cat) => {
            const config = categoryConfig[cat];
            return (
              <div
                key={cat}
                className={`bg-white border rounded-xl p-5 shadow-sm ${config.border}`}
              >
                <div
                  className={`text-[11px] font-semibold uppercase tracking-widest mb-2 ${config.color.split(" ")[1]}`}
                >
                  {config.label}
                </div>
                <div
                  className={`text-3xl font-bold ${config.color.split(" ")[1]}`}
                >
                  {links.filter((l) => l.category === cat).length}
                </div>
              </div>
            );
          })}
        </div>

        {/* Filters */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm mb-6 flex flex-wrap items-end gap-3">
          <div className="flex-1 min-w-30">
            <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider block mb-1.5">
              Category
            </label>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] transition-all"
            >
              <option value="">All</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {categoryConfig[c].label}
                </option>
              ))}
            </select>
          </div>
          <div className="flex-1 min-w-30">
            <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider block mb-1.5">
              Branch
            </label>
            <select
              value={filterBranch}
              onChange={(e) => {
                setFilterBranch(e.target.value);
                setFilterSubject("");
              }}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] transition-all"
            >
              <option value="">All</option>
              {branches.map((b) => (
                <option key={b._id} value={b._id}>
                  {b.code}
                </option>
              ))}
            </select>
          </div>
          <div className="flex-1 min-w-[130px]">
            <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider block mb-1.5">
              Subject
            </label>
            <select
              value={filterSubject}
              onChange={(e) => setFilterSubject(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] transition-all"
            >
              <option value="">All</option>
              {filterSubjects.map((s) => (
                <option key={s._id} value={s._id}>
                  {s.name}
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

        {/* Link Cards */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 size={24} className="animate-spin text-gray-300" />
          </div>
        ) : links.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mb-4">
              <LinkIcon size={28} className="text-gray-300" />
            </div>
            <p className="text-gray-400 font-medium mb-1">Koi link nahi mila</p>
            <p className="text-gray-300 text-sm">
              Add Link button se pehla link add karo
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {links.map((link) => {
              const config = categoryConfig[link.category];
              const Icon = config?.icon || LinkIcon;
              return (
                <div
                  key={link._id}
                  className={`group bg-white border rounded-2xl p-5 shadow-sm hover:border-[#c9a84c] hover:shadow-md transition-all duration-200 ${config?.border || "border-gray-100"}`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${config?.iconBg || "bg-gray-50"}`}
                      >
                        <Icon
                          size={18}
                          className={config?.iconColor || "text-gray-400"}
                        />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-800 text-sm group-hover:text-[#c9a84c] transition-colors line-clamp-1">
                          {link.title}
                        </div>
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="text-[11px] text-blue-400 hover:underline flex items-center gap-0.5 mt-0.5"
                        >
                          {link.url.length > 35
                            ? link.url.slice(0, 35) + "..."
                            : link.url}
                          <ExternalLink size={9} />
                        </a>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => {
                          setEditingId(link._id);
                          setForm({
                            title: link.title,
                            url: link.url,
                            description: link.description || "",
                            category: link.category,
                            branchId: link.branchId?._id || "",
                            subjectId: link.subjectId?._id || "",
                          });
                          setShowForm(true);
                        }}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-300 hover:bg-blue-50 hover:text-blue-500 transition-all"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        onClick={() => handleDelete(link._id)}
                        disabled={deleteId === link._id}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-300 hover:bg-red-50 hover:text-red-500 transition-all disabled:opacity-50 shrink-0"
                      >
                        {deleteId === link._id ? (
                          <Loader2 size={14} className="animate-spin" />
                        ) : (
                          <Trash2 size={14} />
                        )}
                      </button>
                    </div>
                  </div>

                  {link.description && (
                    <p className="text-[12px] text-gray-400 mb-3 line-clamp-2 leading-relaxed">
                      {link.description}
                    </p>
                  )}

                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${config?.color}`}
                    >
                      {config?.label}
                    </span>
                    {link.branchId && (
                      <span className="text-[11px] text-gray-400 bg-gray-50 px-2 py-0.5 rounded-full">
                        {link.branchId?.code || link.branchId?.name || "—"}{" "}
                        {/* ← fix */}
                      </span>
                    )}
                    {link.subjectId && (
                      <span className="text-[11px] text-gray-400 bg-gray-50 px-2 py-0.5 rounded-full">
                        {link.subjectId?.name || "—"} {/* ← fix */}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center px-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-7 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  {editingId ? "Edit Link" : "Add Important Link"}
                </h2>
                <p className="text-gray-400 text-sm mt-0.5">
                  Students ke liye useful link add karo
                </p>
              </div>
              <button
                onClick={resetForm}
                className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-400 hover:bg-gray-200 transition-colors"
              >
                <X size={15} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Title */}
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1.5">
                  Title
                </label>
                <input
                  type="text"
                  placeholder="e.g. Data Structures Full Course - Abdul Bari"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] focus:border-transparent transition-all"
                  required
                />
              </div>

              {/* URL */}
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1.5">
                  URL
                </label>
                <input
                  type="url"
                  placeholder="https://youtube.com/..."
                  value={form.url}
                  onChange={(e) => setForm({ ...form, url: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] focus:border-transparent transition-all"
                  required
                />
              </div>

              {/* Description */}
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1.5">
                  Description{" "}
                  <span className="text-gray-300 normal-case font-normal">
                    (optional)
                  </span>
                </label>
                <textarea
                  placeholder="Is link ke baare mein kuch batao..."
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  rows={2}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] focus:border-transparent transition-all resize-none"
                />
              </div>

              {/* Category */}
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1.5">
                  Category
                </label>
                <div className="flex gap-2">
                  {categories.map((cat) => {
                    const config = categoryConfig[cat];
                    const Icon = config.icon;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setForm({ ...form, category: cat })}
                        className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-all flex items-center justify-center gap-1.5 ${
                          form.category === cat
                            ? "bg-[#c9a84c] text-[#0d0d0d] border-[#c9a84c]"
                            : "bg-white text-gray-400 border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <Icon size={14} />
                        {config.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Branch + Subject — optional */}
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1.5">
                  Branch{" "}
                  <span className="text-gray-300 normal-case font-normal">
                    (optional)
                  </span>
                </label>
                <select
                  value={form.branchId}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      branchId: e.target.value,
                      subjectId: "",
                    })
                  }
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] transition-all"
                >
                  <option value="">General (Sabke liye)</option>
                  {branches.map((b) => (
                    <option key={b._id} value={b._id}>
                      {b.name} ({b.code})
                    </option>
                  ))}
                </select>
              </div>

              {form.branchId && (
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1.5">
                    Subject{" "}
                    <span className="text-gray-300 normal-case font-normal">
                      (optional)
                    </span>
                  </label>
                  <select
                    value={form.subjectId}
                    onChange={(e) =>
                      setForm({ ...form, subjectId: e.target.value })
                    }
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] transition-all"
                  >
                    <option value="">Koi specific subject nahi</option>
                    {filteredSubjects.map((s) => (
                      <option key={s._id} value={s._id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex-1 border border-gray-200 text-gray-500 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 bg-[#c9a84c] text-[#0d0d0d] py-2.5 rounded-xl text-sm font-semibold hover:bg-[#f0d080] transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={14} className="animate-spin" /> Adding...
                    </>
                  ) : (
                    <>
                      <Plus size={14} /> Add Link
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

export default ManageLinks;
