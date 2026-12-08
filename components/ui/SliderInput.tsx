import React from 'react';

interface SliderInputProps {
  label: string;
  value: number;
  onChange: (val: number) => void;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  helpText?: string;
}

export const SliderInput: React.FC<SliderInputProps> = ({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  unit = "",
  helpText
}) => {
  return (
    <div className="mb-6">
      <div className="flex justify-between items-end mb-2">
        <label className="text-sm font-medium text-slate-700 block">{label}</label>
        <div className="text-sm font-semibold text-slate-900 bg-slate-100 px-2 py-1 rounded">
          {value} <span className="text-slate-500 font-normal">{unit}</span>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
        />
      </div>
      {helpText && <p className="text-xs text-slate-500 mt-2">{helpText}</p>}
    </div>
  );
};
