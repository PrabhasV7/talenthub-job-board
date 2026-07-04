import { Link, NavLink } from "react-router-dom";
import { Search, UserCircle2 } from "lucide-react";

const Navbar = () => {
  const navLinkClass = ({ isActive }) =>
  `rounded-xl px-5 py-2.5 font-medium transition-all duration-200 ${
    isActive
      ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg"
      : "text-slate-700 hover:bg-white hover:shadow-sm hover:text-blue-600"
  }`;

  return (
    <header className="sticky top-0 z-50 bg-slate-50 py-4">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl bg-white px-6 py-4 shadow-lg">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 shadow-lg">
            <span className="text-xl font-extrabold tracking-tight text-white">
              TH
            </span>
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              TalentHub
            </h1>

            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
              Find Your Dream Job
            </p>
          </div>
        </Link>

        {/* Navigation */}
        <div className="hidden items-center gap-3 rounded-2xl bg-slate-100 p-2 md:flex">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>

          <NavLink to="/jobs" className={navLinkClass}>
            Jobs
          </NavLink>

          <NavLink to="/saved" className={navLinkClass}>
            Saved Jobs
          </NavLink>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3">
          <button className="rounded-xl bg-slate-100 p-3 transition hover:bg-blue-100 hover:text-blue-600">
            <Search size={20} />
          </button>

          <button className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 hover:shadow-md">
            <UserCircle2 size={24} />
          </button>
        </div>

      </nav>
    </header>
  );
};

export default Navbar;