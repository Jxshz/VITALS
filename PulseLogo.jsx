import { useState } from "react";
import { VITALS_LOGO } from "../../constants/dashboard";

export default function PulseLogo({ className = "w-16 h-16" }) {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div className={`relative ${className}`}>
        <div className="absolute inset-x-4 top-0 bottom-0 bg-red-500 rounded-md" />
        <div className="absolute inset-y-4 left-0 right-0 bg-red-500 rounded-md" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-red-700 rounded-full" />
      </div>
    );
  }

  return <img src={VITALS_LOGO} alt="VITALS" className={`${className} object-contain`} onError={() => setErrored(true)} />;
}
