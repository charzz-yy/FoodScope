interface FormFieldProps {
  id: string;
  label: string;
  type?: 'text' | 'email' | 'tel' | 'number';
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  required?: boolean;
  optionalTag?: boolean;
  autoComplete?: string;
  inputMode?: 'text' | 'numeric' | 'tel' | 'email';
  maxLength?: number;
  min?: number;
  helperText?: string;
  focusRingClass?: string;
}

export function FormField({
  id,
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  error,
  required = false,
  optionalTag = false,
  autoComplete,
  inputMode,
  maxLength,
  min,
  helperText,
  focusRingClass = 'focus:border-leaf-600 focus:ring-leaf-600/20',
}: FormFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-[13.5px] font-semibold text-[#233220]"
      >
        {label}{' '}
        {required && <span className="text-[#b91c1c]">*</span>}
        {optionalTag && (
          <span className="ml-1 text-[11.5px] font-normal text-[#607358]">(Optional)</span>
        )}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        maxLength={maxLength}
        min={min}
        className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-[14.5px] text-[#1f2e1b] outline-none transition-all focus:ring-3 ${
          error
            ? 'border-[#c2410c] focus:border-[#c2410c] focus:ring-[#c2410c]/15'
            : `border-[#c8d4b5] ${focusRingClass}`
        }`}
      />
      {helperText && !error && (
        <p className="mt-1 text-[11.5px] text-[#55674f]">{helperText}</p>
      )}
      {error && <p className="mt-1 text-[12px] font-medium text-[#b91c1c]">{error}</p>}
    </div>
  );
}
