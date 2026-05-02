import { useSelector } from 'react-redux'
import { Link, useLocation } from 'react-router-dom'
import {
  BookOpen, Mail, Phone,
  LayoutDashboard, GitBranch, FileText,
  ScrollText, Link as LinkIcon, Users,
  Heart,
  ChevronRight
} from 'lucide-react'
import { scrollToTop } from '../services/scroll'

const Footer = () => {
  const { admin } = useSelector(state => state.auth)
  const location = useLocation()
  const WEBNAME = import.meta.env.VITE_WEBNAME || 'matProv'

  // Admin pages pe admin footer dikhe
  const isAdminPage = location.pathname.startsWith('/admin')

  if (isAdminPage && admin) return <AdminFooter webName={WEBNAME} admin={admin} />
  return <PublicFooter webName={WEBNAME} />
}

// Public Footer
const PublicFooter = ({ webName }) => (
  <footer className="bg-[#0d0d0d] border-t border-white/10 mt-auto">
    <div className="px-5 md:px-10 lg:px-16 py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">

        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            
            <span className="text-white font-bold text-lg tracking-tight">
              {webName}
            </span>
          </div>
          <p className="text-white/40 text-sm leading-relaxed">
            College students ke liye ek centralized study platform — notes, PYQs, aur important links sab ek jagah.
          </p>
          <div className="flex items-center gap-1.5 mt-4 text-white/30 text-xs">
            <Heart size={11} className="text-[#c9a84c]" />
            Made for students, by students
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-widest">
            Quick Links
          </h3>
          <ul className="flex flex-col gap-3">
            {[
              { label: 'Home', path: '/' },
              { label: 'Explore Resources', path: '/explore' },
            ].map(({ label, path }) => (
              <li key={label}>
                <Link
                onClick={()=> scrollToTop()}
                  to={path}
                  className="text-white/40 text-sm hover:text-[#c9a84c] transition-colors flex items-center gap-1.5"
                >
                  <ChevronRight size={12} />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-widest">
            Contact
          </h3>
          <ul className="flex flex-col gap-3">
            <li className="flex items-center gap-2 text-white/40 text-sm">
              <Mail size={14} className="text-[#c9a84c] shrink-0" />
              jitain6d@gmail.com
            </li>
            <li className="flex items-center gap-2 text-white/40 text-sm">
              <Phone size={14} className="text-[#c9a84c] shrink-0" />
              +91 86858 87246
            </li>
            {/* <li className="flex items-center gap-2 text-white/40 text-sm">
              <Github size={14} className="text-[#c9a84c] shrink-0" />
              github.com/campusshelf
            </li> */}
          </ul>

          <div className="mt-6">
            <Link
              to="/admin/login"
              className="inline-flex items-center gap-2 border border-white/10 text-white/40 text-xs px-4 py-2 rounded-lg hover:border-[#c9a84c] hover:text-[#c9a84c] transition-colors"
            >
              <LayoutDashboard size={12} />
              Admin Login
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-white/20 text-xs">
          © {new Date().getFullYear()} {webName}. All rights reserved.
        </p>
        <p className="text-white/20 text-xs">
          Built with React + Node.js
        </p>
      </div>
    </div>
  </footer>
)

// Admin Footer
const AdminFooter = ({ webName, admin }) => (
  <footer className="bg-[#0d0d0d] border-t border-white/10 mt-auto">
    <div className="px-5 md:px-10 lg:px-16 py-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">

        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-white font-bold tracking-tight">
              {webName} <span className="text-[#c9a84c] text-xs font-medium">Admin</span>
            </span>
          </div>
          <p className="text-white/30 text-xs leading-relaxed">
            Admin panel — platform ka saara content yahan se manage hota hai.
          </p>
          <div className="mt-3 inline-flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
            <span className="text-white/40 text-xs">
              Logged in as <span className="text-white font-medium">{admin?.name}</span>
            </span>
          </div>
        </div>

        {/* Admin Quick Links */}
        <div>
          <h3 className="text-white/50 font-semibold text-xs mb-4 uppercase tracking-widest">
            Manage
          </h3>
          <ul className="grid grid-cols-2 gap-2">
            {[
              { label: 'Dashboard', path: '/admin', icon: LayoutDashboard },
              { label: 'Branches', path: '/admin/branches', icon: GitBranch },
              { label: 'Subjects', path: '/admin/subjects', icon: BookOpen },
              { label: 'Materials', path: '/admin/materials', icon: FileText },
              { label: 'Papers', path: '/admin/papers', icon: ScrollText },
              { label: 'Links', path: '/admin/links', icon: LinkIcon },
              ...(admin?.role === 'super_admin'
                ? [{ label: 'Admins', path: '/admin/admins', icon: Users }]
                : [])
            ].map(({ label, path, icon: Icon }) => (
              <li key={label}>
                <Link
                onClick={()=> scrollToTop()}
                  to={path}
                  className="flex items-center gap-1.5 text-white/30 text-xs hover:text-[#c9a84c] transition-colors py-1"
                >
                  <Icon size={11} />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Role Info */}
        <div>
          <h3 className="text-white/50 font-semibold text-xs mb-4 uppercase tracking-widest">
            Your Access
          </h3>
          <div className="flex flex-col gap-2">
            {[
              { label: 'Upload Materials', allowed: true },
              { label: 'Upload Papers', allowed: true },
              { label: 'Add Links', allowed: true },
              { label: 'Manage Subjects', allowed: true },
              { label: 'Manage Branches', allowed: true },
              { label: 'Manage Admins', allowed: admin?.role === 'super_admin' }
            ].map(({ label, allowed }) => (
              <div key={label} className="flex items-center gap-2">
                <div className={`w-1.5 h-1.5 rounded-full ${allowed ? 'bg-green-500' : 'bg-red-500/50'}`} />
                <span className={`text-xs ${allowed ? 'text-white/40' : 'text-white/20'}`}>
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10 pt-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-white/20 text-xs">
          © {new Date().getFullYear()} {webName} Admin Panel
        </p>
        <Link
          to="/"
          onClick={()=> scrollToTop()}
          className="text-white/20 text-xs hover:text-white/40 transition-colors flex items-center gap-1"
        >
          ← Back to public site
        </Link>
      </div>
    </div>
  </footer>
)

export default Footer