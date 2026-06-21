import { useState } from "react";
import { useBundle } from "../context/BundleContext";
import QuantityStepper from "./QuantityStepper";
import ProductImage from "./ProductImage";

export default function ReviewPanel() {
  const { reviewItems, totals, productData, saveToLocalStorage } = useBundle();
  const [saved, setSaved] = useState(false);

  const grouped = {};
  for (const item of reviewItems) {
    if (!grouped[item.category]) grouped[item.category] = [];
    grouped[item.category].push(item);
  }

  const categoryOrder = ["Cameras", "Sensors", "Accessories", "Plan"];
  const shipping = productData.shipping;
  const financing = productData.financing;

  return (
    <div className="bg-[#EDF4FF] rounded-2xl border border-gray-200 lg:p-6 p-2 sticky top-6">
      <div className="grid lg:grid-cols-5 md:grid-cols-4 grid-cols-1 lg:gap-22 gap-1 w-full">
        <div className="w-full lg:col-span-3 md:col-span-4 lg:px-5 px-2">
          <h2 className="text-xl font-bold text-gray-900 mb-1">
            Your security system
          </h2>
          <p className="text-sm text-gray-500 mb-5">
            Review your personalized protection system designed to keep what
            matters most safe.
          </p>

          <hr className="border-gray-200 mb-4" />
          {categoryOrder.map((category) => {
            const items = grouped[category];
            if (!items || items.length === 0) return null;

            return (
              <div key={category} className="mb-4">
                <h3 className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-3">
                  {category === "Plan" ? "Home Monitoring Plan" : category}
                </h3>
                <div className="space-y-3">
                  {items.map((item) => (
                    <ReviewLineItem key={item.variantId} item={item} />
                  ))}
                </div>
              </div>
            );
          })}
          <div className="flex items-center justify-between py-3 border-t border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden">
                <img
                  src="/images/shipping.svg"
                  alt="Shipping"
                  className="w-10 h-10 object-contain"
                />
              </div>
              <span className="text-sm font-medium text-gray-800">
                {shipping.name}
              </span>
            </div>
            <div className="text-right">
              <div className="text-xs text-gray-400 line-through">
                ${shipping.comparePrice.toFixed(2)}
              </div>
              <div className="text-sm font-bold text-green-600">
                {shipping.priceLabel}
              </div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-2 col-span-4 w-full">
          <div className="flex lg:flex-row flex-col items-center gap-4  py-4 mt-2 w-full">
            <div className="flex-shrink-0 lg:block hidden">
              <img
                src="/images/satisfaction-badge.svg"
                alt="100% Satisfaction Guarantee"
                className="lg:w-32 lg:h-32 w-20 h-20 object-cover"
              />
            </div>
            <div className="lg:block hidden">
              <p className="text-sm font-bold text-gray-900">
                30-day hassle-free returns
              </p>
              <p className="text-xs text-gray-500 mt-3">
                If you&apos;re not totally in love with the product, we will
                refund you 100%.
              </p>
            </div>
          </div>
          <div className="lg:mt-4 lg:pt-4 border-t border-gray-100">
            <div className="flex lg:flex-row items-center justify-between mb-2">
              <div className="lg:hidden block">
                <img
                  src="/images/satisfaction-badge.svg"
                  alt="100% Satisfaction Guarantee"
                  className="lg:w-32 lg:h-32 w-20 h-20 object-contain"
                />
              </div>
              <div className="flex lg:flex-row flex-col lg:items-center items-end gap-3 justify-between w-full">
                <span className="text-xs font-medium text-white bg-primary px-3 py-1 rounded-sm">
                  {financing.text}
                </span>
                <div className="text-right">
                  <span className="text-sm text-gray-400 line-through mr-2">
                    ${totals.totalCompare.toFixed(2)}
                  </span>
                  <span className="text-2xl font-bold text-gray-900">
                    ${totals.totalPrice.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div>
            {totals.savings > 0 && (
              <p className="text-center lg:text-sm text-xs lg:font-semibold font-normal text-green-600 mt-2">
                Congrats! You&apos;re saving ${totals.savings.toFixed(2)} on
                your security bundle!
              </p>
            )}
          </div>
          <button
            onClick={() => alert("Checkout coming soon!")}
            className="w-full mt-4 bg-primary hover:bg-primary-dark text-white font-bold py-3.5 rounded-sm text-base transition-colors cursor-pointer"
          >
            Checkout
          </button>
          <button
            onClick={() => {
              saveToLocalStorage();
              setSaved(true);
              setTimeout(() => setSaved(false), 2000);
            }}
            className="w-full mt-3 text-center text-sm text-gray-500 underline hover:text-gray-700 cursor-pointer bg-transparent border-none"
          >
            {saved ? "✓ System saved!" : "Save my system for later"}
          </button>
        </div>
      </div>
    </div>
  );
}

function ReviewLineItem({ item }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden">
          <ProductImage
            src={item.image}
            alt={item.name}
            className="max-w-full max-h-full"
          />
        </div>
        <span className="lg:text-sm text-xs lg:font-medium font-normal text-gray-800 truncate">
          {item.name}
        </span>
      </div>
      <div className="flex items-center gap-3 flex-shrink-0">
        {!item.isPlan && (
          <QuantityStepper variantId={item.variantId} size="sm" />
        )}
        <div className="text-right min-w-[60px]">
          {item.comparePrice && item.comparePrice !== item.price && (
            <div className="text-xs text-gray-400 line-through">
              $
              {(item.isPlan
                ? item.comparePrice
                : item.comparePrice * item.quantity
              ).toFixed(2)}
            </div>
          )}
          <div
            className={`text-sm font-bold ${item.priceLabel === "FREE" ? "text-green-600" : "text-primary"}`}
          >
            {item.priceLabel === "FREE"
              ? "FREE"
              : `$${(item.isPlan ? item.price : item.price * item.quantity).toFixed(2)}`}
            {item.priceUnit || ""}
          </div>
        </div>
      </div>
    </div>
  );
}
