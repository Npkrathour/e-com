import {
  createContext,
  useContext,
  useReducer,
  useCallback,
  useMemo,
} from "react";
import productData from "../data/products.json";

const BundleContext = createContext();

function buildInitialQuantities() {
  const saved = localStorage.getItem("bundle-config");
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {
      // fall through to defaults
    }
  }
  return { ...productData.initialSelections };
}

function bundleReducer(state, action) {
  switch (action.type) {
    case "SET_QUANTITY": {
      const { variantId, quantity } = action.payload;
      const next = { ...state };
      if (quantity <= 0) {
        delete next[variantId];
      } else {
        next[variantId] = quantity;
      }
      return next;
    }
    case "INCREMENT": {
      const { variantId } = action.payload;
      return { ...state, [variantId]: (state[variantId] || 0) + 1 };
    }
    case "DECREMENT": {
      const { variantId } = action.payload;
      const current = state[variantId] || 0;
      if (current <= 1) {
        const next = { ...state };
        delete next[variantId];
        return next;
      }
      return { ...state, [variantId]: current - 1 };
    }
    case "RESTORE": {
      return action.payload;
    }
    default:
      return state;
  }
}

function buildProductLookup() {
  const lookup = {};
  for (const step of productData.steps) {
    for (const product of step.products) {
      if (product.variants && product.variants.length > 0) {
        for (const variant of product.variants) {
          lookup[variant.id] = { product, variant, step };
        }
      } else {
        lookup[product.id] = { product, variant: null, step };
      }
    }
  }
  return lookup;
}

const productLookup = buildProductLookup();

export function BundleProvider({ children }) {
  const [quantities, dispatch] = useReducer(
    bundleReducer,
    null,
    buildInitialQuantities,
  );

  const increment = useCallback((variantId) => {
    dispatch({ type: "INCREMENT", payload: { variantId } });
  }, []);

  const decrement = useCallback((variantId) => {
    dispatch({ type: "DECREMENT", payload: { variantId } });
  }, []);

  const setQuantity = useCallback((variantId, quantity) => {
    dispatch({ type: "SET_QUANTITY", payload: { variantId, quantity } });
  }, []);

  const getQuantity = useCallback(
    (variantId) => {
      return quantities[variantId] || 0;
    },
    [quantities],
  );

  const getTotalProductQuantity = useCallback(
    (product) => {
      if (product.variants && product.variants.length > 0) {
        return product.variants.reduce(
          (sum, v) => sum + (quantities[v.id] || 0),
          0,
        );
      }
      return quantities[product.id] || 0;
    },
    [quantities],
  );

  const getStepSelectedCount = useCallback(
    (stepId) => {
      const step = productData.steps.find((s) => s.id === stepId);
      if (!step) return 0;
      let count = 0;
      for (const product of step.products) {
        if (product.variants && product.variants.length > 0) {
          const hasAny = product.variants.some(
            (v) => (quantities[v.id] || 0) > 0,
          );
          if (hasAny) count++;
        } else {
          if (quantities[product.id] > 0) count++;
        }
      }
      return count;
    },
    [quantities],
  );

  const saveToLocalStorage = useCallback(() => {
    localStorage.setItem("bundle-config", JSON.stringify(quantities));
  }, [quantities]);

  const reviewItems = useMemo(() => {
    const items = [];
    for (const [variantId, qty] of Object.entries(quantities)) {
      if (qty <= 0) continue;
      const info = productLookup[variantId];
      if (!info) continue;
      const { product, variant } = info;
      const displayName = variant ? `${product.name}` : product.name;
      const variantLabel = variant ? variant.color : null;
      items.push({
        variantId,
        productId: product.id,
        name: displayName,
        variantLabel,
        image: product.image,
        quantity: qty,
        price: product.price,
        comparePrice: product.comparePrice,
        priceLabel: product.priceLabel,
        priceUnit: product.priceUnit,
        category: product.category,
        isPlan: product.isPlan || false,
      });
    }
    return items;
  }, [quantities]);

  const totals = useMemo(() => {
    let totalCompare = 0;
    let totalPrice = 0;
    for (const item of reviewItems) {
      if (item.isPlan) {
        totalCompare += item.comparePrice || item.price;
        totalPrice += item.price;
      } else {
        const cp = item.comparePrice || item.price;
        totalCompare += cp * item.quantity;
        totalPrice += item.price * item.quantity;
      }
    }
    const savings = totalCompare - totalPrice;
    return { totalCompare, totalPrice, savings };
  }, [reviewItems]);

  const value = {
    quantities,
    productData,
    productLookup,
    increment,
    decrement,
    setQuantity,
    getQuantity,
    getTotalProductQuantity,
    getStepSelectedCount,
    saveToLocalStorage,
    reviewItems,
    totals,
  };

  return (
    <BundleContext.Provider value={value}>{children}</BundleContext.Provider>
  );
}

export function useBundle() {
  const context = useContext(BundleContext);
  if (!context) throw new Error("useBundle must be used within BundleProvider");
  return context;
}
