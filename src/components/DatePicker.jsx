import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Calendar from "./Calendar";

const fmt = (v) => (v ? v.split("-").reverse().join("/") : "");

export default function DatePicker({
  label,
  value,
  onChange,
  min,
  placeholder = "jj/mm/aaaa",
  className = "",
}) {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState({
    top: null,
    bottom: null,
    left: 0,
    maxHeight: null,
  });
  const ref = useRef(null);
  const pickerRef = useRef(null);

  const updatePosition = useCallback(() => {
    if (!ref.current) return;
    const btn = ref.current.querySelector("button");
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const gap = 4;
    const margin = 8;
    const spaceBelow = window.innerHeight - rect.bottom - gap - margin;
    const spaceAbove = rect.top - gap - margin;
    const measuredHeight = pickerRef.current?.offsetHeight || 310;

    const openUpward =
      spaceBelow < Math.min(measuredHeight, 240) && spaceAbove > spaceBelow;

    if (openUpward) {
      const bottomVal = window.innerHeight - rect.top + gap;
      const maxH = spaceAbove < measuredHeight ? Math.max(140, spaceAbove) : null;
      setCoords({
        top: null,
        bottom: bottomVal,
        left: Math.max(margin, Math.min(rect.left, window.innerWidth - 300)),
        maxHeight: maxH,
      });
    } else {
      const topVal = rect.bottom + gap;
      const maxH = spaceBelow < measuredHeight ? Math.max(140, spaceBelow) : null;
      setCoords({
        top: topVal,
        bottom: null,
        left: Math.max(margin, Math.min(rect.left, window.innerWidth - 300)),
        maxHeight: maxH,
      });
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    updatePosition();

    const handleScroll = (e) => {
      if (pickerRef.current?.contains(e.target)) return;
      updatePosition();
    };

    window.addEventListener("scroll", handleScroll, true);
    window.addEventListener("resize", updatePosition);
    return () => {
      window.removeEventListener("scroll", handleScroll, true);
      window.removeEventListener("resize", updatePosition);
    };
  }, [open, updatePosition]);

  useEffect(() => {
    if (!open) return;
    const close = (e) => {
      const clickedTrigger = ref.current?.contains(e.target);
      const clickedPicker = pickerRef.current?.contains(e.target);
      if (!clickedTrigger && !clickedPicker) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);

  const handleToggle = () => {
    if (!open) {
      updatePosition();
    }
    setOpen((prev) => !prev);
  };

  return (
    <div className={`relative ${className}`} ref={ref}>
      {label && (
        <label className="block text-sm font-medium text-slate-700 mb-1">
          {label}
        </label>
      )}
      <button
        type="button"
        onClick={handleToggle}
        onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-left outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
      >
        <span className={value ? "text-slate-900" : "text-slate-400"}>
          {fmt(value) || placeholder}
        </span>
      </button>
      {open &&
        createPortal(
          <div
            ref={pickerRef}
            style={{
              position: "fixed",
              ...(coords.top !== null
                ? { top: `${coords.top}px` }
                : { bottom: `${coords.bottom}px` }),
              left: `${coords.left}px`,
              ...(coords.maxHeight ? { maxHeight: `${coords.maxHeight}px`, overflowY: "auto" } : {}),
            }}
            className="z-[60] shadow-lg rounded-lg"
          >
            <Calendar
              value={value}
              min={min}
              onChange={(v) => {
                onChange?.(v);
                setOpen(false);
              }}
            />
          </div>,
          document.body
        )}
    </div>
  );
}