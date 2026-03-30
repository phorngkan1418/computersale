import React from "react";
import { ShoppingCart, Cpu } from "lucide-react";

const ProductCard = ({ item, onAddToCart }) => {
  return (
    <div className="group bg-white rounded-[2rem] border border-gray-100 p-4 hover:shadow-2xl hover:shadow-blue-900/5 transition-all duration-500 flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-gray-50 mb-5">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-3 left-3">
          <span className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-blue-600 shadow-sm">
            {item.category}
          </span>
        </div>
      </div>

      <div className="px-2 flex-grow">
        <h3 className="font-bold text-lg text-gray-900 leading-tight mb-2 group-hover:text-blue-600 transition-colors">
          {item.name}
        </h3>
        <div className="flex items-start gap-2 text-gray-500 mb-6">
          <Cpu size={16} className="mt-1 flex-shrink-0" />
          <p className="text-xs leading-relaxed line-clamp-2">{item.specs}</p>
        </div>
      </div>

      <div className="mt-auto flex items-center justify-between bg-gray-50 p-3 rounded-2xl">
        <span className="text-xl font-black text-gray-900">${item.price}</span>
        <button
          onClick={() => onAddToCart(item)}
          className="bg-blue-600 text-white p-3 rounded-xl hover:bg-slate-900 transition-all active:scale-90 shadow-md"
        >
          <ShoppingCart size={20} />
        </button>
      </div>
    </div>
  );
};

export default ProductCard;