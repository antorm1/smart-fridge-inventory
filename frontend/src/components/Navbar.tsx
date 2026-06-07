import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  return (
    <div className="bg-white border-b">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link to="/dashboard" className="font-bold text-lg">
          SmartFridge
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link to="/dashboard" className={location.pathname === "/dashboard" ? "text-blue-700" : "text-slate-600"}>
            Dashboard
          </Link>
          <Link to="/shopping-list" className={location.pathname === "/shopping-list" ? "text-blue-700" : "text-slate-600"}>
            Shopping List
          </Link>
        </nav>
      </div>
    </div>
  );
}
