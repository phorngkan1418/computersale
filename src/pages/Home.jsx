import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Loader2,
  Cpu,
  XCircle,
  Wrench,
  ShieldCheck,
  Zap,
  Link as LinkIcon,
} from "lucide-react";

function Home() {
  const [items, setItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [cart, setcart] = useState([]);
  useEffect(() => {
    fetch("http://localhost:3000/Items")
      .then((res) => res.json())
      .then((data) => {
        setItems(data);
        setLoading(false);
      }, [])
      .catch((err) => {
        console.error("Fetch error:", err);
        setLoading(false);
      });
  }, []);

  const filteredItems = items.filter((item) => {
    const term = searchTerm.toLowerCase().trim();
    return (
      item.name.toLowerCase().includes(term) ||
      item.category.toLowerCase().includes(term) ||
      item.price.toString().includes(term)
    );
  });
  const AddtoCart = (item) => {
    setcart([...cart, item]);
  };
  console.log(cart);
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans pb-20 selection:bg-blue-100 selection:text-blue-700">
      <main className="max-w-7xl mx-auto px-6 pt-24">
        {/* ===== Hero Section ===== */}
        <div className="text-center mb-16 space-y-4">
          <Link to={"/"}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-sm font-bold tracking-wide uppercase">
              NextGen Systems
            </span>
          </Link>
          <h2 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tight leading-[1.1]">
            Build your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              ultimate
            </span>{" "}
            legacy.
          </h2>
          <p className="max-w-2xl mx-auto text-slate-500 text-lg leading-relaxed">
            Immerse yourself in a hassle-free hardware journey. Effortlessly
            access the world's most powerful components and custom-tuned rigs.
          </p>

          {/* Search Bar Container */}
          <div className="relative max-w-2xl mx-auto mt-10 group">
            <Search
              className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors"
              size={22}
            />
            <input
              type="text"
              placeholder="Search by name, specs, or category..."
              className="w-full pl-14 pr-6 py-5 bg-white border border-slate-200 rounded-3xl shadow-xl shadow-slate-200/50 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-lg"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* ===== Content Area ===== */}
        {loading ? (
          <div className="flex flex-col justify-center items-center h-96 text-slate-400">
            <Loader2 className="animate-spin mb-6 text-blue-500" size={48} />
            <p className="font-bold text-lg animate-pulse">
              Synchronizing Inventory...
            </p>
          </div>
        ) : filteredItems.length === 0 ? (
          /* ===== Empty State ===== */
          <div className="max-w-3xl mx-auto animate-in fade-in zoom-in duration-500">
            <div className="text-center py-16 bg-white rounded-[2.5rem] border-2 border-dashed border-slate-200 mb-10 shadow-sm">
              <XCircle className="mx-auto text-slate-200 mb-6" size={80} />
              <h3 className="text-2xl font-bold text-slate-800">
                No matches in current vault
              </h3>
              <p className="text-slate-500 mt-2 italic">
                " {searchTerm} " didn't yield any results.
              </p>
            </div>

            <div className="bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-950 rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[80px] rounded-full -mr-20 -mt-20"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-5 mb-6">
                  <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20">
                    <Wrench className="text-blue-400" size={32} />
                  </div>
                  <h3 className="text-3xl font-bold">Bespoke Engineering</h3>
                </div>
                <p className="text-blue-100/80 mb-8 text-xl leading-relaxed max-w-xl">
                  Can't find the exact specs? Our engineers can build a
                  <span className="font-bold text-white">
                    {" "}
                    custom powerhouse{" "}
                  </span>
                  tailored to your workflow.
                </p>
                <div className="flex flex-col sm:flex-row items-center gap-6">
                  <Link
                    to="/custom"
                    className="group w-full sm:w-auto bg-white text-slate-900 px-10 py-4 rounded-2xl font-black hover:bg-blue-50 transition-all text-center shadow-lg flex items-center justify-center gap-3"
                  >
                    Start Custom Build
                    <LinkIcon
                      size={20}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </Link>
                  <div className="flex items-center gap-2 text-blue-300 text-sm font-medium">
                    <span className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                    </span>
                    Experts online: ~2h response
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* ===== Product Grid ===== */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {filteredItems.map((item) => (
              <div key={item.id}
                className="group bg-white rounded-[1rem] border border-slate-100 p-4 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] transition-all duration-500 flex flex-col hover:-translate-y-2">
                <div className="relative  w-full h-full object-cover  bg-slate-50 mb-6">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover " />
                  <div className="absolute top-0 left-0 flex gap-2">
                    <span className="bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-b-md text-[11px] font-black uppercase tracking-widest text-blue-600 shadow-sm">
                      {item.category}
                    </span>
                  </div>
                </div>

                <div className="px-2 flex-grow">
                  <h3 className="text-xl font-bold text-slate-800 leading-tight mb-2 group-hover:text-blue-600 transition-colors">
                    {item.name}
                  </h3>
                  <div className="flex items-center gap-2 text-slate-400 text-sm mb-4">
                    <span className="truncate font-medium">{item.specs}</span>
                  </div>
                </div>

                <div className="mt-auto px-2 pb-2 border-t border-slate-50 pt-5 flex items-end justify-between">
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase font-black tracking-[0.2em] mb-1">Investment </p>
                    <span className="text-2xl font-black text-slate-900">${item.price.toLocaleString()}</span>
                  </div>
                  <button onClick={()=>{AddtoCart(item); }} 
                    className="p-3 bg-slate-900 text-white rounded-xl hover:bg-blue-600 transition-colors shadow-lg"><h1>ADD</h1>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default Home;
