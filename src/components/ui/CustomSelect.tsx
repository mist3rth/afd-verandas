"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";

export type SelectOption = {
  value: string;
  label: string;
};

export function CustomSelect({
  id,
  name,
  options,
  defaultValue = "",
  value: controlledValue,
  onChange,
  placeholder = "Sélectionner une option",
  ariaInvalid,
  ariaDescribedBy,
  className = "",
}: {
  id: string;
  name: string;
  options: readonly SelectOption[];
  defaultValue?: string;
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  ariaInvalid?: boolean;
  ariaDescribedBy?: string;
  className?: string;
}) {
  const listboxId = useId();
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listboxRef = useRef<HTMLDivElement>(null);
  const shouldScrollRef = useRef(false);

  const [internalValue, setInternalValue] = useState(defaultValue);
  const isControlled = controlledValue !== undefined;
  const value = isControlled ? controlledValue : internalValue;
  const [open, setOpen] = useState(false);
  const [placement, setPlacement] = useState<"bottom" | "top">("bottom");
  const [maxHeight, setMaxHeight] = useState(256);
  const [highlightedIndex, setHighlightedIndex] = useState(() => {
    const idx = options.findIndex((opt) => opt.value === value);
    return idx >= 0 ? idx : 0;
  });

  const selectedOption = options.find((opt) => opt.value === value);

  const computeDropdownPosition = useCallback(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;

    const rect = trigger.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom - 16;
    const spaceAbove = rect.top - 88;
    const openUpward = spaceBelow < 270 && spaceAbove > spaceBelow;
    const available = openUpward ? spaceAbove : spaceBelow;

    setPlacement(openUpward ? "top" : "bottom");
    setMaxHeight(Math.max(140, Math.min(256, Math.floor(available))));
  }, []);

  useEffect(() => {
    if (!open) return;

    const onMouseDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    const onResize = () => computeDropdownPosition();

    document.addEventListener("mousedown", onMouseDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open, computeDropdownPosition]);

  useEffect(() => {
    if (!open || !shouldScrollRef.current) return;
    shouldScrollRef.current = false;
    const optionEl = listboxRef.current?.querySelector<HTMLElement>(
      `[data-option-index="${highlightedIndex}"]`
    );
    optionEl?.scrollIntoView({ block: "nearest" });
  }, [open, highlightedIndex]);

  const selectOption = (opt: SelectOption, idx: number) => {
    if (!isControlled) {
      setInternalValue(opt.value);
    }
    onChange?.(opt.value);
    setHighlightedIndex(idx);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const openMenu = () => {
    const idx = options.findIndex((opt) => opt.value === value);
    computeDropdownPosition();
    shouldScrollRef.current = true;
    setHighlightedIndex(idx >= 0 ? idx : 0);
    setOpen(true);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (options.length === 0) return;

    switch (e.key) {
      case "ArrowDown": {
        e.preventDefault();
        if (!open) {
          openMenu();
        } else {
          shouldScrollRef.current = true;
          setHighlightedIndex((prev) =>
            Math.min(prev + 1, options.length - 1)
          );
        }
        break;
      }
      case "ArrowUp": {
        e.preventDefault();
        if (!open) {
          openMenu();
        } else {
          shouldScrollRef.current = true;
          setHighlightedIndex((prev) => Math.max(prev - 1, 0));
        }
        break;
      }
      case "Home": {
        if (open) {
          e.preventDefault();
          shouldScrollRef.current = true;
          setHighlightedIndex(0);
        }
        break;
      }
      case "End": {
        if (open) {
          e.preventDefault();
          shouldScrollRef.current = true;
          setHighlightedIndex(options.length - 1);
        }
        break;
      }
      case "Enter":
      case " ": {
        e.preventDefault();
        if (!open) {
          openMenu();
        } else {
          const target = options[highlightedIndex];
          if (target) {
            selectOption(target, highlightedIndex);
          }
        }
        break;
      }
      case "Escape": {
        if (open) {
          e.preventDefault();
          setOpen(false);
          triggerRef.current?.focus();
        }
        break;
      }
      case "Tab": {
        if (open) setOpen(false);
        break;
      }
    }
  };

  return (
    <div
      ref={containerRef}
      onKeyDown={handleKeyDown}
      className={`relative min-w-0 max-w-full ${className}`}
    >
      <input type="hidden" name={name} value={value} />

      <button
        ref={triggerRef}
        type="button"
        id={id}
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={listboxId}
        aria-activedescendant={
          open ? `${listboxId}-option-${highlightedIndex}` : undefined
        }
        aria-invalid={ariaInvalid}
        aria-describedby={ariaDescribedBy}
        onClick={() => (open ? setOpen(false) : openMenu())}
        className="flex h-11 w-full min-w-0 cursor-pointer items-center justify-between gap-3 rounded-lg border border-border bg-card pl-3.5 pr-4 py-2 text-left text-base text-ink transition-colors hover:border-ink/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <span
          className={`min-w-0 flex-1 truncate ${
            selectedOption ? "text-ink" : "text-muted"
          }`}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-muted transition-transform duration-200 ${
            open ? "rotate-180 text-brand" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={listboxRef}
            id={listboxId}
            role="listbox"
            data-lenis-prevent
            style={{ maxHeight }}
            initial={
              prefersReducedMotion
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: placement === "top" ? 6 : -6, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: placement === "top" ? 4 : -4, scale: 0.98 }
            }
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute left-0 right-0 z-30 overflow-y-auto rounded-xl border border-border bg-card p-1.5 shadow-lg shadow-ink/10 ${
              placement === "top" ? "bottom-full mb-2" : "top-full mt-2"
            }`}
          >
            {options.map((opt, idx) => {
              const isSelected = opt.value === value;
              const isHighlighted = idx === highlightedIndex;

              return (
                <button
                  key={opt.value}
                  id={`${listboxId}-option-${idx}`}
                  data-option-index={idx}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setHighlightedIndex(idx)}
                  onClick={() => selectOption(opt, idx)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                    isSelected
                      ? "bg-brand/10 font-semibold text-brand"
                      : isHighlighted
                        ? "bg-surface-alt text-ink"
                        : "text-ink hover:bg-surface-alt"
                  }`}
                >
                  <span className="min-w-0 flex-1 truncate">{opt.label}</span>
                  {isSelected ? (
                    <Check
                      className="h-4 w-4 shrink-0 text-brand"
                      aria-hidden="true"
                    />
                  ) : null}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
