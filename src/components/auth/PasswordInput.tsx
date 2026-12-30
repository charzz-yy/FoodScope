import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { evaluatePasswordStrength } from './validation';

interface PasswordInputProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  showStrength?: boolean;
  required?: boolean;
  autoComplete?: string;
  focusRingClass?: string;
}

export function PasswordInput({
  id,
  label,
  value,
  onChange,
  placeholder = 'Enter password',
  error,
  showStrength = false,
  required = false,
  autoComplete = 'new-password',
  focusRingClass = 'focus:border-leaf-600 focus:ring-leaf-600/20',
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);
  const strength = showStrength ? evaluatePasswordStrength(value) : null;

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-[13.5px] font-semibold text-[#233220]"
      >
        {label} {required && <span className="text-[#b91c1c]">*</span>}
      </label>
      <div className="relative">
        <input
          id={id}
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className={`w-full rounded-xl border bg-white px-3.5 py-2.5 pr-11 text-[14.5px] text-[#1f2e1b] outline-none transition-all focus:ring-3 ${
            error
              ? 'border-[#c2410c] focus:border-[#c2410c] focus:ring-[#c2410c]/15'
              : `border-[#c8d4b5] ${focusRingClass}`
          }`}
        />
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? `Hide ${label}` : `Show ${label}`}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-[#51644b] hover:bg-black/5 cursor-pointer"
        >
          {visible ? (
            <EyeOff className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Eye className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {showStrength && strength && (
        <div className="mt-2">
          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4, 5].map((segment) => (
              <span
                key={segment}
                className={`h-1.5 flex-1 rounded-full transition-colors ${
                  segment <= strength.score ? strength.colorClass : 'bg-[#e3e7da]'
                }`}
              />
            ))}
            {strength.label && (
              <span className="ml-1.5 text-[11.5px] font-semibold text-[#3f5139]">
                {strength.label}
              </span>
            )}
          </div>
          <p className="mt-1 text-[11.5px] text-[#55674f]">{strength.message}</p>
        </div>
      )}

      {error && <p className="mt-1 text-[12px] font-medium text-[#b91c1c]">{error}</p>}
    </div>
  );
}
