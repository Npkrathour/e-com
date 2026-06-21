import { useState } from "react";
import { useBundle } from "../context/BundleContext";
import QuantityStepper from "./QuantityStepper";
import ProductImage from "./ProductImage";

export default function ProductCard({ product }) {
  const { getQuantity, getTotalProductQuantity, quantities } = useBundle();
  const hasVariants = product.variants && product.variants.length > 0;

  const getInitialVariantIdx = () => {
    if (!hasVariants) return 0;
    const idx = product.variants.findIndex((v) => (quantities[v.id] || 0) > 0);
    return idx >= 0 ? idx : 0;
  };
  const [selectedVariantIdx, setSelectedVariantIdx] =
    useState(getInitialVariantIdx);

  const activeVariantId = hasVariants
    ? product.variants[selectedVariantIdx].id
    : product.id;

  const totalQty = getTotalProductQuantity(product);
  const isSelected = totalQty > 0;

  return (
    <div
      className={`relative rounded-xl border-2 bg-white p-4 flex flex-col transition-all
        ${isSelected ? "border-primary shadow-sm" : "border-gray-200"}`}
    >
      {product.badge && (
        <span className="absolute top-3 left-3 bg-green-600 text-white text-[11px] font-semibold px-2 py-0.5 rounded-md z-10">
          {product.badge}
        </span>
      )}

      <div className="flex items-center justify-center h-28 mb-3">
        <ProductImage
          src={product.image}
          alt={product.name}
          className="max-h-full max-w-full"
        />
      </div>

      <h3 className="font-semibold text-sm text-gray-900 leading-tight">
        {product.name}
      </h3>

      <p className="text-xs text-gray-500 mt-1 leading-relaxed line-clamp-2">
        {product.description}{" "}
        <a
          href={product.learnMoreUrl}
          className="text-primary font-medium underline"
        >
          Learn More
        </a>
      </p>

      {hasVariants && (
        <div className="flex gap-2 mt-3">
          {product.variants.map((variant, idx) => {
            const isActive = idx === selectedVariantIdx;
            const variantQty = getQuantity(variant.id);
            return (
              <button
                key={variant.id}
                onClick={() => setSelectedVariantIdx(idx)}
                className={`flex items-center gap-1 px-2 py-1 rounded-full text-[11px] font-medium border transition-all cursor-pointer
                  ${
                    isActive
                      ? "border-primary bg-primary-light text-primary"
                      : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
                  }
                  ${variantQty > 0 && !isActive ? "border-primary/40" : ""}
                `}
              >
                <span
                  className="w-3 h-3 rounded-full inline-block border"
                  style={{
                    backgroundColor: variant.swatch,
                    borderColor: variant.border,
                  }}
                />
                {variant.color}
              </button>
            );
          })}
        </div>
      )}

      <div className="flex items-center justify-between mt-auto pt-3">
        <QuantityStepper variantId={activeVariantId} />
        <div className="text-right">
          {product.comparePrice && (
            <span className="text-xs text-red-500 line-through mr-1">
              ${product.comparePrice.toFixed(2)}
            </span>
          )}
          <span
            className={`text-sm font-bold ${product.priceLabel === "FREE" ? "text-green-600" : "text-gray-900"}`}
          >
            {product.priceLabel === "FREE"
              ? "FREE"
              : `$${product.price.toFixed(2)}`}
            {product.priceUnit || ""}
          </span>
        </div>
      </div>
    </div>
  );
}
