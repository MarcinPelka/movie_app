import { useMemo } from 'react';

interface UsePaginationResult<T> {
  paginatedItems: T[];
  totalPages: number;
}

/**
 * Hook for client-side pagination
 * Used for local data like favorites list
 */
export const usePagination = <T,>({
  items,
  currentPage,
  itemsPerPage,
}: {
  items: T[];
  currentPage: number;
  itemsPerPage: number;
}): UsePaginationResult<T> => {
  return useMemo(() => {
    const totalPages = Math.ceil(items.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedItems = items.slice(startIndex, endIndex);

    return {
      paginatedItems,
      totalPages
    };
  }, [items, currentPage, itemsPerPage]);
};

export default usePagination;
