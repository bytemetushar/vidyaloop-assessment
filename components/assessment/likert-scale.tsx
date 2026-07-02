'use client';

interface LikertScaleProps {
  value: number | null;
  onChange: (value: number) => void;
  disabled?: boolean;
  options?: string[];
}

const DEFAULT_OPTIONS = [
  'Strongly Disagree',
  'Disagree',
  'Neutral',
  'Agree',
  'Strongly Agree',
];

export function LikertScale({ value, onChange, disabled, options }: LikertScaleProps) {
  const LIKERT_OPTIONS = (options || DEFAULT_OPTIONS).map((label, index) => ({
    value: index + 1,
    label,
  }));

  return (
    <div className="flex flex-col gap-2" role="radiogroup" aria-label="Likert scale">
      {LIKERT_OPTIONS.map((option) => (
        <label
          key={option.value}
          className={`flex items-center gap-2.5 sm:gap-3 p-3 sm:p-3.5 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
            value === option.value
              ? 'border-blue-500 bg-blue-50 shadow-sm'
              : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
          } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          <div
            className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 flex items-center justify-center transition-all flex-shrink-0 ${
              value === option.value
                ? 'border-blue-600 bg-blue-600'
                : 'border-gray-300'
            }`}
          >
            {value === option.value && (
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full" />
            )}
          </div>
          <input
            type="radio"
            name="likert"
            value={option.value}
            checked={value === option.value}
            onChange={() => onChange(option.value)}
            disabled={disabled}
            className="sr-only"
          />
          <span className={`text-xs sm:text-sm font-medium ${
            value === option.value ? 'text-blue-700' : 'text-gray-700'
          }`}>
            {option.label}
          </span>
        </label>
      ))}
    </div>
  );
}
