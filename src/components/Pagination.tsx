import React from 'react';
import BaseButton from './base/BaseButton';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPreviousPage: () => void;
  onNextPage: () => void;
  className?: string;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPreviousPage,
  onNextPage,
  className = ''
}) => {
  const isPreviousDisabled = currentPage === 1;
  const isNextDisabled = currentPage === totalPages;

  return (
    <div className={`flex justify-center items-center space-x-4 ${className}`}>
      <BaseButton
        variant="primary"
        onClick={onPreviousPage}
        disabled={isPreviousDisabled}
      >
        <ChevronLeft className="w-4 h-4" />
        <span>Previous</span>
      </BaseButton>

      <div className="flex items-center space-x-2">
        <span className="text-sm text-gray-600">Page</span>
        <span className="font-semibold text-gray-900">
          {currentPage}
        </span>
        <span className="text-sm text-gray-600">of</span>
        <span className="font-medium text-gray-700">
          {totalPages}
        </span>
      </div>

      <BaseButton
        variant="primary"
        onClick={onNextPage}
        disabled={isNextDisabled}
      >
        <span>Next</span>
        <ChevronRight className="w-4 h-4" />
      </BaseButton>
    </div>
  );
};

export default Pagination;
