"use client";

import Image from "next/image";
import { useStore } from "@/components/StoreProvider";

export default function FlyToCart() {
  const { flyingItem } = useStore();
  if (!flyingItem) return null;
  return (
    <div className="fly-to-cart-overlay" aria-hidden="true">
      <div className="fly-bag">
        <svg viewBox="0 0 64 64" className="fly-bag-svg" aria-hidden="true">
          <path
            d="M14 22h36l-4 30a4 4 0 0 1-4 3.5H22a4 4 0 0 1-4-3.5L14 22Z"
            fill="#6b1010"
          />
          <path
            d="M22 22V16a10 10 0 0 1 20 0v6"
            fill="none"
            stroke="#d4a017"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="24" cy="29" r="1.6" fill="#f4e4c1" />
          <circle cx="40" cy="29" r="1.6" fill="#f4e4c1" />
        </svg>
      </div>
      <Image
        src={flyingItem.image}
        alt=""
        width={90}
        height={90}
        className="fly-product-img"
      />
    </div>
  );
}