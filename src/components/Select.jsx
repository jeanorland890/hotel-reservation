import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

// options: [{ value, label }]
export default function Select({
  label,
  options = [],
  value,
  onChange,
  placeholder = "Choisir…",
  className = "w-64",
}) {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState({
    top: null,
    bottom: null,
    left: 0,
    width: 0,
    maxHeight: 224,
  });
  const ref = useRef(null);
  const menuRef = useRef(null);
  const current = options.find((o) => o.value === value);

  const updatePosition = useCallback(() => {
    if (!ref.current) return;
    const btn = ref.current.querySelector("button");
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const gap = 4;
    const desiredHeight = 224; // correspond à max-h-56 (14 * 16px)
    const spaceBelow = window.innerHeight - rect.bottom - gap - 8;
    const spaceAbove = rect.top - gap - 8;

    const openUpward = spaceBelow < Math.min(desiredHeight, 140) && spaceAbove > spaceBelow;

    if (openUpward) {
      setCoords({
        top: null,
        bottom: window.innerHeight - rect.top + gap,
        left: rect.left,
        width: rect.width,
        maxHeight: Math.max(96, Math.min(desiredHeight, spaceAbove)),
      });
    } else {
      setCoords({
        top: rect.bottom + gap,
        bottom: null,
        left: rect.left,
        width: rect.width,
        maxHeight: Math.max(96, Math.min(desiredHeight, spaceBelow)),
      });
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    updatePosition();

    const handleScroll = (e) => {
      if (menuRef.current?.contains(e.target)) return;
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
      const clickedMenu = menuRef.current?.contains(e.target);
      if (!clickedTrigger && !clickedMenu) {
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
        className="w-full flex items-center justify-between rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-left outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
      >
        <span className={current ? "text-slate-900" : "text-slate-400"}>
          {current?.label || placeholder}
        </span>
        <span className={`text-xs transition ${open ? "rotate-180" : ""}`}>
          ▼
        </span>
      </button>
      {open &&
        createPortal(
          <ul
            ref={menuRef}
            style={{
              position: "fixed",
              ...(coords.top !== null ? { top: `${coords.top}px` } : { bottom: `${coords.bottom}px` }),
              left: `${coords.left}px`,
              width: `${coords.width}px`,
              maxHeight: `${coords.maxHeight}px`,
            }}
            className="z-[60] overflow-auto rounded-lg border border-slate-200 bg-white shadow-lg py-1"
          >
            {options.map((o) => (
              <li
                key={o.value}
                onClick={() => {
                  onChange?.(o.value);
                  setOpen(false);
                }}
                className={`px-3 py-2 text-sm cursor-pointer hover:bg-indigo-50 ${
                  o.value === value
                    ? "bg-indigo-50 text-indigo-700 font-medium"
                    : ""
                }`}
              >
                {o.label}
              </li>
            ))}
          </ul>,
          document.body
        )}
    </div>
  );
}