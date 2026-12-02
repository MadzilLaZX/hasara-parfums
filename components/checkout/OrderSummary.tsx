"use client";

import { useEffect } from "react";
import Image from "next/image";
import { Trash, Minus, Plus, TestTube } from "@phosphor-icons/react";
import { useCart } from "@/context/CartContext";

export interface OrderTotals {
  subtotal: number;
  total: number;
}

interface Props {
  onTotalsChange: (totals: OrderTotals) => void;
}

export default function OrderSummary({ onTotalsChange }: Props) {
  const { items, removeItem, updateQuantity, total: subtotal } = useCart();

  useEffect(() => {
    onTotalsChange({ subtotal, total: subtotal });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subtotal]);

  return (
    <div className="bg-[#0f0f0f] border border-champagne-gold/15 rounded-2xl overflow-hidden">
      <div className="px-6 py-5 border-b border-champagne-gold/15">
        <p className="font-serif text-champagne-white text-xl font-light tracking-wide">Order Summary</p>
      </div>

      <div
        className="px-6 py-4 space-y-4 max-h-[420px] overflow-y-auto"
        data-lenis-prevent
        onWheel={(e) => e.stopPropagation()}
        onTouchMove={(e) => e.stopPropagation()}
      >
        {items.length === 0 ? (
          <p className="font-sans text-champagne-white/30 text-sm py-6 text-center">Your bag is empty.</p>
        ) : (
          items.map((item, i) => {
            const isBundle = item.slug.startsWith("tester-bundle-");
            const bundleParts = isBundle ? item.name.split("::") : null;
            const displayName = bundleParts ? "Tester Bundle" : item.name;

            return (
              <div key={`${item.slug}-${item.ml}-${i}`} className="flex gap-4">
                <div className="relative w-14 h-18 flex-shrink-0 overflow-hidden bg-stone-900 rounded-lg">
                  <Image src={item.image} alt={displayName} fill className="object-cover" sizes="56px" />
                  {isBundle && (
                    <div className="absolute inset-0 bg-matte-black/40 flex items-center justify-center">
                      <TestTube size={16} className="text-champagne-gold" />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-serif text-champagne-white text-sm font-light leading-snug truncate">{displayName}</p>
                  <p className="font-sans text-champagne-white/40 text-xs tracking-wider mt-0.5">
                    {isBundle ? "4×1ml Bundle" : `${item.ml}ml`}
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    {!isBundle ? (
                      <div className="flex items-center gap-0 border border-champagne-gold/20 rounded-full w-fit overflow-hidden">
                        <button
                          onClick={() => updateQuantity(item.slug, item.ml, item.quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center text-champagne-gold hover:bg-champagne-gold/10 transition-colors cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={11} />
                        </button>
                        <span className="w-7 text-center font-sans text-champagne-white text-xs">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.slug, item.ml, item.quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center text-champagne-gold hover:bg-champagne-gold/10 transition-colors cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus size={11} />
                        </button>
                      </div>
                    ) : (
                      <span />
                    )}
                    <p className="font-sans text-champagne-gold text-sm">৳{(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                </div>
                <button
                  onClick={() => removeItem(item.slug, item.ml)}
                  className="text-champagne-white/20 hover:text-red-400 transition-colors cursor-pointer self-start"
                  aria-label="Remove item"
                >
                  <Trash size={14} />
                </button>
              </div>
            );
          })
        )}
      </div>

      {items.length > 0 && (
        <div className="px-6 py-5 border-t border-champagne-gold/15 space-y-1.5 text-sm font-sans">
          <div className="flex justify-between text-champagne-gold font-medium">
            <span className="font-serif text-base">Total</span>
            <span className="font-sans text-xl">৳{subtotal.toLocaleString()}</span>
          </div>
        </div>
      )}
    </div>
  );
}
