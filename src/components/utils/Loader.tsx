import React from 'react';
import { Loader2 } from 'lucide-react';

interface LoaderProps {
  isLoading: boolean;
  message?: string;
  size?: 'sm' | 'md' | 'lg';
}

const Loader: React.FC<LoaderProps> = ({ 
  isLoading, 
  message = 'Loading...', 
  size = 'md' 
}) => {
  if (!isLoading) return null;

  const sizeClasses = {
    sm: 'my-4 scale-100',
    md: 'my-8 scale-125', 
    lg: 'my-12 scale-150'
  };

  return (
    <div className={`flex justify-center items-center ${sizeClasses[size]}`}>
      <Loader2 className="animate-spin h-8 w-8 text-blue-500" />
      <span className="ml-4 text-gray-500 text-lg">{message}</span>
    </div>
  );
};

export default Loader;
