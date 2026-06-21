import { useState } from "react";
import { BundleProvider, useBundle } from "./context/BundleContext";
import StepAccordion from "./components/StepAccordion";
import ReviewPanel from "./components/ReviewPanel";

function BundleBuilder() {
  const { productData } = useBundle();
  const [openStep, setOpenStep] = useState(0);

  const handleToggle = (idx) => {
    setOpenStep(openStep === idx ? -1 : idx);
  };

  const handleNext = (idx) => {
    if (idx < productData.steps.length - 1) {
      setOpenStep(idx + 1);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-center mb-6 lg:hidden">
          Let's get started!
        </h1>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left Column - Builder */}
          <div className="flex-1 min-w-0">
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
              {productData.steps.map((step, idx) => (
                <StepAccordion
                  key={step.id}
                  step={step}
                  isOpen={openStep === idx}
                  onToggle={() => handleToggle(idx)}
                  onNext={() => handleNext(idx)}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="w-full bg-[#EDF4FF] mt-4">
          <ReviewPanel />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BundleProvider>
      <BundleBuilder />
    </BundleProvider>
  );
}
