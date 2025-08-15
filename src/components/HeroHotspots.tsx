// import { useState, useEffect } from "react";
// import Image from "next/image";

// export default function HeroImageWithHotspots() {
//   const [active, setActive] = useState<number | null>(null);
//   const [isMobile, setIsMobile] = useState(false);

//   useEffect(() => {
//     function checkWidth() {
//       setIsMobile(window.innerWidth < 640); // Tailwind 'sm' breakpoint
//     }
//     checkWidth();
//     window.addEventListener("resize", checkWidth);
//     return () => window.removeEventListener("resize", checkWidth);
//   }, []);

//   const desktopHotspots = [
//     {
//       id: 1, top: "55%", left: "70%", title: "Cluster Insights",
//       rows: [["Alert Score", "High"], ["Anomalies", "4"]],
//       width: "120px", height: "120px",
//     },
//     {
//       id: 2, top: "55%", left: "35%", title: "Sentiment Drift",
//       rows: [["Metric", "Low"], ["Trend", "Negative"]],
//       width: "120px", height: "120px",
//     },
//     { id: 3, top: "45%", left: "50%", title: "Leadership Gap",
//       rows: [["Urgency", "Medium"], ["Impact", "6/10"]],
//       width: "120px", height: "120px",
//     },
//     { id: 4, top: "8%", left: "70%", title: "Risk Cluster",
//       rows: [["Severity", "Critical"], ["Tickets", "23"]],
//       width: "120px", height: "120px",
//     },
//   ];

//   // ↓↓↓ Adjust these for mobile as per your visual testing ↓↓↓
//   const mobileHotspots = [
//     {
//       id: 1, top: "45%", left: "60%", title: "Cluster Insights",
//       rows: [["Alert Score", "High"], ["Anomalies", "4"]],
//       width: "100px", height: "100px",
//     },
//     {
//       id: 2, top: "55%", left: "30%", title: "Sentiment Drift",
//       rows: [["Metric", "Low"], ["Trend", "Negative"]],
//       width: "100px", height: "100px",
//     },
//     {
//       id: 3, top: "15%", left: "30%", title: "Leadership Gap",
//       rows: [["Urgency", "Medium"], ["Impact", "6/10"]],
//       width: "100px", height: "100px",
//     },
//     {
//       id: 4, top: "5%", left: "65%", title: "Risk Cluster",
//       rows: [["Severity", "Critical"], ["Tickets", "23"]],
//       width: "100px", height: "100px",
//     },
//   ];

//   const hotspots = isMobile ? mobileHotspots : desktopHotspots;

//   return (
//     <div className="relative w-full h-full">
//       <Image
//         src="/hero6.png"
//         alt="Hero visualization"
//         fill
//         className="object-cover"
//         priority
//       />

//       <div className="absolute inset-0 z-10 overflow-hidden">
//         {hotspots.map((spot) => (
//           <div
//             key={spot.id}
//             className="absolute cursor-pointer"
//             style={{
//               top: spot.top,
//               left: spot.left,
//               width: spot.width,
//               height: spot.height,
//             }}
//             onMouseEnter={() => setActive(spot.id)}
//             onMouseLeave={() => setActive(null)}
//           >
//             {/* Optional debug box */}
//             <div className="border-2 border-dashed border-neutral-700 rounded-full w-full h-full"></div>

//             {active === spot.id && (
//               <div className="absolute z-40 mt-2 ml-4 bg-neutral-900 border border-2 border-neutral-800 text-white p-4 rounded-lg w-56 shadow-lg">
//                 <h4 className="font-semibold mb-2">{spot.title}</h4>
//                 {spot.rows.map((row, index) => (
//                   <div key={index} className="flex justify-between text-sm text-neutral-300 mb-1">
//                     <span>{row[0]}</span>
//                     <span>{row[1]}</span>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }





import { useState, useEffect } from "react";
import Image from "next/image";

export default function HeroImageWithHotspots() {
  const [activeId, setActiveId] = useState<number | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    function checkWidth() {
      setIsMobile(window.innerWidth < 640);
    }
    checkWidth();
    window.addEventListener("resize", checkWidth);
    return () => window.removeEventListener("resize", checkWidth);
  }, []);

  const desktopHotspots = [
    { id: 1, top: "62%", left: "66%", title: "Risk Cluster", label:"Compliance",
      rows: [["Severity", "Medium"], ["Signals", "16"]],
      width: "60px", height: "60px",
    },
    { id: 2, top: "45%", left: "18%", title: "McKinsey 7S Framework", label:"Strategy Misalignment",
      rows: [["Metric", "Low"], ["Trend", "Neutral"]],
      width: "60px", height: "60px",
    },
    { id: 3, top: "58%", left: "50%", title: "Collaboration Gap", label:"Knowledge Silos",
      rows: [["Time to Find Information", "High"], ["Low Content", "42%"]],
      width: "60px", height: "60px",
    },
    { id: 4, top: "32%", left: "38%", title: "Risk Cluster", label:"Compliance",
      rows: [["Severity", "Critical"], ["Signals", "23"]],
      width: "60px", height: "60px",
    },
    { id: 5, top: "32%", left: "58%", title: "Product", label:"Customer Expericence",
      rows: [["FCR", "65%"], ["ER", "23%"]],
      width: "60px", height: "60px",
    },
    { id: 6, top: "38%", left: "74%", title: "Vulnerabilities", label:"Security",
      rows: [["Vulnerable Assets", "32%"], ["False Positive %", "18%"]],
      width: "60px", height: "60px",
    },
  ];

  // ↓↓↓ Adjust these for mobile as per your visual testing ↓↓↓
  // const mobileHotspots = [
  //   { id: 1, top: "62%", left: "66%", title: "Cluster Insights", label:"Label",
  //     rows: [["Alert Score", "High"], ["Anomalies", "4"]],
  //     width: "50px", height: "50px",
  //   },
  //   { id: 2, top: "45%", left: "18%", title: "Sentiment Drift", label:"Label",
  //     rows: [["Metric", "Low"], ["Trend", "Positive"]],
  //     width: "50px", height: "50px",
  //   },
  //   { id: 3, top: "56%", left: "48%", title: "Leadership Gap", label:"Label",
  //     rows: [["Urgency", "Medium"], ["Impact", "6/10"]],
  //     width: "50px", height: "50px",
  //   },
  //   { id: 4, top: "28%", left: "32%", title: "Risk Cluster", label:"Label",
  //     rows: [["Severity", "Critical"], ["Tickets", "23"]],
  //     width: "50px", height: "50px",
  //   },
  //   { id: 5, top: "32%", left: "58%", title: "Risk Factor", label:"Label",
  //     rows: [["Severity", "Critical"], ["Tickets", "23"]],
  //     width: "50px", height: "50px",
  //   },
  //   // { id: 6, top: "36%", left: "76%", title: "Cluster Factor", label:"Label",
  //   //   rows: [["Severity", "Critical"], ["Tickets", "23"]],
  //   //   width: "50px", height: "50px",
  //   // },
  // ];

  const mobileHotspots = [
  {
    id: 1,
    top: "62%",
    left: "66%",
    title: "Risk Cluster",
    label: "Compliance",
    rows: [["Severity", "Medium"], ["Signals", "16"]],
    width: "50px",
    height: "50px",
  },
  {
    id: 2,
    top: "45%",
    left: "18%",
    title: "McKinsey 7S Framework",
    label: "Strategy Misalignment",
    rows: [["Metric", "Low"], ["Trend", "Neutral"]],
    width: "50px",
    height: "50px",
  },
  {
    id: 3,
    top: "56%",
    left: "48%",
    title: "Collaboration Gap",
    label: "Knowledge Silos",
    rows: [["Time to Find Information", "High"], ["Low Content", "42%"]],
    width: "50px",
    height: "50px",
  },
  {
    id: 4,
    top: "28%",
    left: "32%",
    title: "Risk Cluster",
    label: "Compliance",
    rows: [["Severity", "Critical"], ["Signals", "23"]],
    width: "50px",
    height: "50px",
  },
  {
    id: 5,
    top: "32%",
    left: "58%",
    title: "Product",
    label: "Customer Expericence",
    rows: [["FCR", "65%"], ["ER", "23%"]],
    width: "50px",
    height: "50px",
  },
  // optional 6th hotspot for mobile if you want it included:
  // {
  //   id: 6,
  //   top: "...", 
  //   left: "...",
  //   title: "Vulnerabilities",
  //   label: "Security",
  //   rows: [["Vulnerable Assets", "32%"], ["False Positive %", "18%"]],
  //   width: "50px",
  //   height: "50px",
  // },
];

  const hotspots = isMobile ? mobileHotspots : desktopHotspots;

  return (
    <div className="relative w-full h-full">
      <Image
        src="/hero.png"
        alt="Hero visualization"
        fill
        className="object-cover"
        priority
      />

      <div className="absolute inset-0 z-10">
        {hotspots.map((spot) => (
          <div
  key={spot.id}
  className="absolute cursor-pointer flex flex-col items-center"
  style={{
    top: spot.top,
    left: spot.left,
    width: spot.width,
    height: spot.height,
  }}
  onMouseEnter={() => setActiveId(spot.id)}
  onMouseLeave={() => setActiveId(null)}
  onMouseMove={(e) => {
    setCursorPos({ x: e.clientX, y: e.clientY });
  }}
  onClick={(e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCursorPos({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
    setActiveId(activeId === spot.id ? null : spot.id);
  }}
>
  {/* the circle */}
  {/* <div className="border-2 border-dashed border-neutral-100 rounded-full w-full h-full"></div> */}

  {/* label immediately below the circle */}
  <span className="flex flex-row justify-center items-center gap-1 mt-4 font-medium text-sm text-neutral-200">
    <span className="relative flex size-3 mb-1">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75"></span>
        <span className="relative inline-flex size-3 rounded-full bg-red-500"></span>
    </span>
    {spot.label}
  </span>

  {/* tooltip, same as before */}
  {activeId === spot.id && (
    <div
      className="fixed z-50 bg-neutral-900 text-white p-4 rounded-lg w-32 sm:w-52 shadow-lg"
      style={{
        top: cursorPos.y + 10,
        left: cursorPos.x + 10,
      }}
    >
      <h4 className="text-sm font-semibold text-white mb-2">{spot.title}</h4>
      <hr className="mt-1 mb-3 text-neutral-700"/>

      {spot.rows.map((row, index) => (
        <div
          key={index}
          className={
            isMobile
              ? "flex flex-col text-sm text-neutral-400 mb-2"
              : "flex justify-between text-sm text-neutral-400 mb-1"
          }
        >
          <span className="font-semibold text-white">{row[0]}</span>
          <span className={isMobile ? "text-neutral-400 mt-1" : ""}>
            {row[1]}
          </span>
        </div>
      ))}
    </div>
  )}
</div>

        ))}
      </div>
    </div>
  );
}
