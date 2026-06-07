import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../lib/api";
import { Egg, CalendarWarning, CopyCheck, Plus } from "lucide-react";

type Item = {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit?: string;
  expiryDate?: string;
  status: string;
};

export default function Dashboard() {
  const [items, setItems] = useState<Item[]>([]);
  const [name, setName] = useState("");

  useEffect(() => {
    api.get("/pantry").then((res) => setItems(res.data.items ?? [])).catch(() => {});
  }, []);

  const addItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;
    await api.post("/pantry", { name });
    setName("");
    const res = await api.get("/pantry");
    setItems(res.data.items ?? []);
  };

  return (
    <div>
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-10 space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Pantry</h1>
            <p className="text-slate-600">Add, scan, and reduce waste.</p>
          </div>
          <form onSubmit={addItem} className="flex gap-2">
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Add item..." className="rounded-lg border px-3 py-2 w-64" />
            <button type="submit" className="bg-indigo-600 text-white px-3 py-2 rounded-lg flex items-center gap-2">
              <Plus className="h-4 w-4" /> Add
            </button>
          </form>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          <div className="bg-white border rounded-xl p-4">
            <div className="text-slate-500 text-sm">Items</div>
            <div className="text-2xl font-bold">{items.length}</div>
          </div>
          <div className="bg-white border rounded-xl p-4">
            <div className="text-slate-500 text-sm">Active scans</div>
            <div className="text-2xl font-bold">0</div>
          </div>
          <div className="bg-white border rounded-xl p-4">
            <div className="text-slate-500 text-sm">Waste risk</div>
            <div className="text-2xl font-bold">Low</div>
          </div>
        </div>

        <div className="bg-white border rounded-xl divide-y">
          {items.map((item) => (
            <div key={item.id} className="px-5 py-3 flex items-center justify-between">
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-slate-500 text-sm">{item.category} · {item.quantity} {item.unit ?? ""}</p>
              </div>
              <div className="text-sm text-slate-500">{item.expiryDate ? new Date(item.expiryDate).toLocaleDateString() : "No expiry"}</div>
            </div>
          ))}
          {items.length === 0 && <div className="px-5 py-6 text-center text-slate-500">No items yet.</div>}
        </div>
      </div>
    </div>
  );
}
