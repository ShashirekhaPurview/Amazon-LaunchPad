import React, { useEffect, useState } from "react";
import { Megaphone, Cctv } from "lucide-react";

/* vertical traffic light */
const VerticalSignal = () => (
  <div className="bg-gray-900 rounded-xl px-1.5 py-2 shadow flex flex-col items-center space-y-1">
    <div className="w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse" />
    <div className="w-2.5 h-2.5 bg-yellow-500 rounded-full animate-pulse" style={{ animationDelay: "300ms" }} />
    <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: "600ms" }} />
  </div>
);

const Round = ({ children }) => (
  <div className="w-10 h-10 rounded-full bg-white shadow border border-gray-200 flex items-center justify-center">
    {children}
  </div>
);

/**
 * Props
 * - targetRef: ref to the DOM node of the **last QueuePad** (we track its height)
 * - roadWidthPx: vertical road thickness. 20 matches your main road (h-5).
 * - gapPx: gap from road edge to the icon/button.
 */
const EntryGateVertical = ({ targetRef, roadWidthPx = 20, gapPx = 6 }) => {
  const [height, setHeight] = useState(180);

  useEffect(() => {
    if (!targetRef?.current) return;
    const ro = new ResizeObserver(([entry]) => {
      const h = entry.contentRect.height || 360;
      // ~half the height of the queue pad, clamped
      setHeight(Math.max(140, Math.min(520, Math.round(h / 2))));
    });
    ro.observe(targetRef.current);
    return () => ro.disconnect();
  }, [targetRef]);

  const iconW = 40; // diameter of round buttons
  const totalWidth = roadWidthPx + 2 * (gapPx + iconW / 2); // enough space so icons never clip

  // road edges to align icons FLUSH outside the road
  const leftEdge  = `calc(50% - ${roadWidthPx / 2}px)`;
  const rightEdge = `calc(50% + ${roadWidthPx / 2}px)`;

  return (
    <div className="relative" style={{ width: totalWidth, height }}>
      {/* VERTICAL ROAD: same style as main road */}
      <div
        className="absolute inset-y-0 left-1/2 -translate-x-1/2 bg-gray-400 rounded-sm"
        style={{
          width: roadWidthPx,
          borderLeft: "4px dashed #4b5563",
          borderRight: "4px dashed #4b5563",
        }}
      />

      {/* LEFT attachments (outside, flush) */}
      <div
        className="absolute top-[38%] -translate-y-1/2 -translate-x-full"
        style={{ left: `calc(${leftEdge} - ${gapPx}px)` }}
      >
        <VerticalSignal />
      </div>

      <div
        className="absolute top-[75%] -translate-y-1/2 -translate-x-full"
        style={{ left: `calc(${leftEdge} - ${gapPx}px)` }}
      >
        <Round><Cctv size={16} className="text-gray-800" /></Round>
      </div>

      {/* RIGHT attachment (outside, flush) */}
      <div
        className="absolute top-1/2 -translate-y-1/2"
        style={{ left: `calc(${rightEdge} + ${gapPx}px)` }}
      >
        <Round><Megaphone size={16} className="text-gray-800" /></Round>
      </div>
    </div>
  );
};

export default EntryGateVertical;
