import type { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = ({ label, error, className = '', ...props }: InputProps) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium mb-2 text-editorial-light">
          {label}
        </label>
      )}
      <input
        className={`w-full px-4 py-3 bg-editorial-charcoal border border-editorial-gray rounded-lg 
          text-editorial-light placeholder-editorial-gray focus:outline-none 
          focus:ring-2 focus:ring-accent focus:border-transparent transition-all ${className}`}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-red-400">{error}</p>
      )}
    </div>
  );
};

