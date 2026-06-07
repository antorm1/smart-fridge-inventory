import { Link } from "react-router-dom";
import { Egg, CalendarDays, ShoppingList, Lightbulb } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white">
      <div className="max-w-5xl mx-auto px-6 py-20">
        <h1 className="text-4xl font-bold text-slate-900">Smart Fridge Inventory & Waste Reducer</h1>
        <p className="text-slate-600 mt-3 text-lg">Scan your fridge, cut food waste, and save money with expiration-aware recipes.</p>
        <div className="mt-8 flex items-center gap-3">
          <Link to="/register" className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium">Get started</Link>
          <Link to="/login" className="text-indigo-700 underline">Sign in</Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-14">
          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <Egg className="h-8 w-8 text-indigo-600 mb-3" />
            <h3 className="text-lg font-semibold">Inventory scanning</h3>
            <p className="text-slate-600">Detect items, quantities, and locations automatically.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <CalendarDays className="h-8 w-8 text-amber-600 mb-3" />
            <h3 className="text-lg font-semibold">Expiration tracking</h3>
            <p className="text-slate-600">Get alerts and recipes before food spoils.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <Lightbulb className="h-8 w-8 text-emerald-600 mb-3" />
            <h3 className="text-lg font-semibold">Waste reduction</h3>
            <p className="text-slate-600">Smart suggestions to use what you already have.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
