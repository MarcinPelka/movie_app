import React from 'react';
import BaseButton from './BaseButton';
import { X } from 'lucide-react';

interface BaseInputProps {
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onClear?: () => void;
  showClearButton?: boolean;
  className?: string;
  disabled?: boolean;
  id?: string;
  name?: string;
  'data-testid'?: string;
}

const BaseInput: React.FC<BaseInputProps> = ({
  type = 'text',
  placeholder,
  value,
  onChange,
  onClear,
  showClearButton = false,
  className = '',
  disabled = false,
  id,
  name,
  'data-testid': testId,
}) => {
  const defaultClasses = 'w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent';
  const paddingClass = showClearButton && value ? 'pr-10' : '';
  const finalClasses = `${defaultClasses} ${paddingClass} ${className}`;

  return (
    <div className="relative w-full">
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={finalClasses}
        id={id}
        name={name}
        data-testid={testId}
      />
      {showClearButton && value && onClear && (
        <BaseButton
          onClick={onClear}
          aria-label="Clear"
          title="Clear"
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-gray-100"
        >
          <X className="w-4 h-4 text-gray-500" />
        </BaseButton>
      )}
    </div>
  );
};

export default BaseInput;
