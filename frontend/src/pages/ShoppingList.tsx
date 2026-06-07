import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../lib/api";

export default function ShoppingList() {
  const [items, setItems] = useState<{ name: string; note?: string }[]>([]);
  useEffect(() => {
    api.get("/pantry").then((res) => setItems((res.data.items ?? []).map((item: any) => ({ name: item.name, note: item.category }))));
  }, []);

  return (
    <div>
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold">Shopping List</h1>
        <p className="text-slate-600 mt-1">Low-stock and expiring items.</p>
        <div className="mt-6 bg-white border rounded-xl divide-y">
          {items.map((item) => (
            <div key={item.name} className="px-5 py-3 flex items-center justify-between">
              <p className="font-medium">{item.name}</p>
              <span className="text-sm text-slate-500">{item.note}</span>
            </div>
          ))}
          {items.length === 0 && <div className="px-5 py-6 text-center text-slate-500">Nothing here yet.</div>}
        </div>
      </div>
    </div>
  );
}
