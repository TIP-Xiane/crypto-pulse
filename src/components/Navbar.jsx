import { Link, NavLink } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-slate-800/80 backdrop-blur-sm text-slate-100 fixed w-full top-0 border-b border-slate-700 shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-display font-bold text-brand-200">CryptoPulse</h1>
          <span className="text-sm text-slate-300 hidden sm:inline">Insights · Live · Clean</span>
        </div>

        <div className="hidden sm:flex items-center space-x-6 text-sm">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "text-white font-semibold" : "text-slate-300 hover:text-white"
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/analysis"
            className={({ isActive }) =>
              isActive ? "text-white font-semibold" : "text-slate-300 hover:text-white"
            }
          >
            Analysis
          </NavLink>
          <NavLink
            to="/settings"
            className={({ isActive }) =>
              isActive ? "text-white font-semibold" : "text-slate-300 hover:text-white"
            }
          >
            Settings
          </NavLink>
        </div>

        <div className="sm:hidden">
          <button
            aria-controls="mobile-menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="p-2 rounded-md text-slate-200 hover:bg-slate-700/40"
          >
            <span className="sr-only">Open main menu</span>
            {open ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="sm:hidden border-t border-slate-100 bg-white/80 backdrop-blur-sm">
          <div className="px-4 pt-2 pb-4 space-y-1">
            <NavLink to="/" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-100">Home</NavLink>
            <NavLink to="/analysis" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-100">Analysis</NavLink>
            <NavLink to="/settings" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-100">Settings</NavLink>
          </div>
        </div>
      )}
    </nav>
  );
}

export { Navbar };
export default Navbar;