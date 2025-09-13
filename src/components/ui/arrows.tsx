import React from "react";

function Arrow({ className, label }: { className?: string; label?: string }) {
  return (
    <div className={`absolute ${className} pointer-events-none`}>
      <svg
        width="70"
        height="50"
        viewBox="0 0 160 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="overflow-visible"
      >
        <path
          d="M0,40 C50,0 110,80 160,40"
          stroke="white"
          strokeWidth="3"
          strokeDasharray="4 4"
          fill="transparent"
          markerEnd="url(#arrowhead)"
        />
        <defs>
          <marker
            id="arrowhead"
            markerWidth="8"
            markerHeight="8"
            refX="6"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L0,6 L6,3 Z" fill="white" />
          </marker>
        </defs>
      </svg>

      {label && (
        <div className="absolute -top-5 left-1/2 -translate-x-1/2 text-xs text-neutral-500 font-medium">
          {label}
        </div>
      )}
    </div>
  );
}

export default Arrow;
