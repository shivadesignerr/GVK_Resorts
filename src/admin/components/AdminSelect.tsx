import React, { useState, useEffect, useRef, useMemo } from 'react';
import { ChevronDown, Check } from 'lucide-react';

interface ParsedOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface AdminSelectProps {
  value: string;
  onChange: (event: { target: { value: string } }) => void;
  children: React.ReactNode;
  'aria-label'?: string;
  disabled?: boolean;
  wrapperClassName?: string;
  className?: string;
}

function nodeToText(node: React.ReactNode): string {
  if (node === null || node === undefined || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(nodeToText).join('');
  if (React.isValidElement(node)) {
    return nodeToText((node.props as { children?: React.ReactNode }).children);
  }
  return '';
}

function collectOptions(children: React.ReactNode): ParsedOption[] {
  const result: ParsedOption[] = [];
  React.Children.forEach(children, (child) => {
    if (!React.isValidElement(child)) return;
    if (child.type === React.Fragment) {
      result.push(...collectOptions((child.props as { children?: React.ReactNode }).children));
      return;
    }
    if (child.type === 'option') {
      const props = child.props as {
        value?: string | number;
        disabled?: boolean;
        children?: React.ReactNode;
      };
      const label = nodeToText(props.children).trim();
      const val = props.value !== undefined ? String(props.value) : label;
      result.push({ value: val, label, disabled: Boolean(props.disabled) });
    }
  });
  return result;
}

export default function AdminSelect({
  value,
  onChange,
  children,
  'aria-label': ariaLabel,
  disabled = false,
  wrapperClassName = '',
  className = '',
}: AdminSelectProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const [coords, setCoords] = useState<{ top: number; left: number; width: number }>({
    top: 0,
    left: 0,
    width: 200,
  });

  const options = useMemo(() => collectOptions(children), [children]);
  const selectedOption = options.find((o) => o.value === String(value)) || options[0];

  const updatePosition = () => {
    const el = triggerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const menuWidth = Math.max(rect.width, 190);
    const estHeight = Math.min(260, options.length * 36 + 16);
    const spaceBelow = window.innerHeight - rect.bottom;
    const top =
      spaceBelow >= estHeight || rect.top < estHeight
        ? Math.min(window.innerHeight - estHeight - 8, rect.bottom + 6)
        : Math.max(8, rect.top - estHeight - 6);
    const left = Math.max(8, Math.min(rect.left, window.innerWidth - menuWidth - 8));
    setCoords({ top, left, width: menuWidth });
  };

  useEffect(() => {
    if (!open) return;
    updatePosition();

    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (menuRef.current?.contains(target) || triggerRef.current?.contains(target)) {
        return;
      }
      setOpen(false);
    };

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    const handleReposition = () => updatePosition();

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    window.addEventListener('resize', handleReposition);
    window.addEventListener('scroll', handleReposition, true);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
      window.removeEventListener('resize', handleReposition);
      window.removeEventListener('scroll', handleReposition, true);
    };
  }, [open, options.length]);

  return (
    <div className={`relative w-full ${wrapperClassName}`}>
      <button
        ref={triggerRef}
        type="button"
        role="combobox"
        aria-label={ariaLabel}
        aria-expanded={open}
        aria-haspopup="listbox"
        disabled={disabled}
        data-value={value}
        onClick={() => !disabled && setOpen((v) => !v)}
        className={`w-full h-10 flex items-center justify-between gap-2 border rounded-lg px-3 text-[13px] text-[#20242B] bg-[#FFFFFF] text-left transition outline-none cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
          open
            ? 'border-[#253775] ring-4 ring-[#253775]/10'
            : 'border-[#E5E5E5] hover:border-[#253775]/60'
        } ${className}`}
      >
        <span className="truncate leading-none">{selectedOption?.label ?? value}</span>
        <ChevronDown
          className={`size-4 text-[#737373] shrink-0 transition-transform duration-150 ${
            open ? 'rotate-180 text-[#253775]' : ''
          }`}
        />
      </button>

      {open && (
        <div
          ref={menuRef}
          role="listbox"
          aria-label={ariaLabel}
          style={{ top: coords.top, left: coords.left, minWidth: coords.width }}
          className="fixed z-[85] max-h-[260px] overflow-y-auto bg-[#FFFFFF] border border-[#E5E5E5] rounded-xl shadow-xl p-1.5"
        >
          {options.map((opt) => {
            const active = opt.value === String(value);
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={active}
                disabled={opt.disabled}
                onClick={() => {
                  onChange({ target: { value: opt.value } });
                  setOpen(false);
                }}
                className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-[13px] text-left transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                  active
                    ? 'bg-[#253775]/8 text-[#253775] font-semibold'
                    : 'text-[#20242B] hover:bg-[#F5F5F5]'
                }`}
              >
                <span className="truncate">{opt.label}</span>
                {active && <Check className="size-3.5 text-[#253775] shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
