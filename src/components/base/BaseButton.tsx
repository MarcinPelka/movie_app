import React from 'react';

type ButtonVariant = 'primary' | 'danger';

interface BaseButtonProps {
  onClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
  children: React.ReactNode;
  variant?: ButtonVariant;
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  title?: string;
  'data-testid'?: string;
}

const BaseButton: React.FC<BaseButtonProps> = ({
  onClick,
  children,
  variant,
  className = '',
  disabled = false,
  type = 'button',
  title,
  'data-testid': testId,
  ...restProps
}) => {
  const getVariantStyles = () => {
    const baseStyles = 'flex items-center space-x-2 px-4 py-2 rounded-full font-medium transition-all duration-200';
    
    switch (variant) {
      case 'primary':
        return `${baseStyles} border ${disabled 
          ? 'border-gray-200 text-gray-400 bg-gray-50 cursor-not-allowed' 
          : 'border-gray-300 text-gray-700 bg-white hover:bg-gray-50 hover:border-gray-400 shadow-sm hover:shadow-md'
        }`;
      
      case 'danger':
        return `${baseStyles} border ${disabled
          ? 'border-gray-200 text-gray-400 bg-gray-50 cursor-not-allowed'
          : 'border-transparent text-white bg-red-600 hover:bg-red-700'
        }`;
      
      default:
        return `transition-all duration-200 ${disabled ? 'cursor-not-allowed opacity-50' : ''}`;
    }
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${getVariantStyles()} ${className}`}
      disabled={disabled}
      title={title}
      data-testid={testId}
      {...restProps}
    >
      {children}
    </button>
  );
};

export default BaseButton;
