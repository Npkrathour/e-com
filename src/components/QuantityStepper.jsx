import { useBundle } from "../context/BundleContext";

export default function QuantityStepper({ variantId, size = "md" }) {
  const { getQuantity, increment, decrement } = useBundle();
  const qty = getQuantity(variantId);

  const isSmall = size === "sm";
  const btnClass = isSmall ? "w-6 h-6 text-sm" : "w-7 h-7 text-base";
  const textClass = isSmall ? "w-6 text-sm" : "w-8 text-base";

  return (
    <div className="flex items-center gap-0.5">
      <button
        onClick={() => decrement(variantId)}
        disabled={qty === 0}
        className={`${btnClass} flex items-center justify-center rounded-md border transition-colors
          ${
            qty === 0
              ? "border-gray-200 text-gray-300 cursor-not-allowed bg-white"
              : "border-gray-300 text-gray-600 hover:bg-gray-100 bg-white cursor-pointer"
          }`}
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className={`${textClass} text-center font-medium text-gray-800`}>
        {qty}
      </span>
      <button
        onClick={() => increment(variantId)}
        className={`${btnClass} flex items-center justify-center rounded-md border border-gray-300 text-gray-600 hover:bg-gray-100 bg-white cursor-pointer transition-colors`}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
