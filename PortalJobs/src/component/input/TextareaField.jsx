import { AlertCircle } from "lucide-react";
import React from "react";

const TextareaField = ({
  label,
  id,
  value,
  placeholder,
  onChange,
  error,
  helperText,
  required = false,
  disabled = false,
}) => {
  return (
    <div className="space-y-2">
      <label
        className="block text-sm font-medium text-gray-700"
        htmlFor={id}
      >
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>

      <textarea
        id={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        rows={4}
        className={`w-full px-3 py-2.5 border rounded-lg text-base transition-colors duration-200 
        disabled:bg-gray-50 disabled:text-gray-500 
        ${
          error
            ? "border-red-300 focus:border-red-500 focus:ring-red-500"
            : "border-gray-300 focus:border-blue-500 focus:ring-blue-500"
        } focus:outline-none focus:ring-1 bg-white resize-none`}
      />

      {helperText && !error && (
        <p className="text-sm text-gray-500">{helperText}</p>
      )}

      {error && (
        <div className="flex items-center space-x-1 text-sm text-red-600">
          <AlertCircle className="h-4 w-4" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};

export default TextareaField;