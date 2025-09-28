import { renderHook } from '@testing-library/react';
import { usePagination } from '../usePagination';

describe('usePagination', () => {
  const mockItems = [
    { id: 1, name: 'Item 1' },
    { id: 2, name: 'Item 2' },
    { id: 3, name: 'Item 3' },
    { id: 4, name: 'Item 4' },
    { id: 5, name: 'Item 5' },
    { id: 6, name: 'Item 6' },
    { id: 7, name: 'Item 7' },
    { id: 8, name: 'Item 8' },
    { id: 9, name: 'Item 9' },
    { id: 10, name: 'Item 10' },
  ];

  it('returns correct paginated items for first page', () => {
    const { result } = renderHook(() =>
      usePagination({
        items: mockItems,
        currentPage: 1,
        itemsPerPage: 3,
      })
    );

    expect(result.current.paginatedItems).toHaveLength(3);
    expect(result.current.paginatedItems).toEqual([
      { id: 1, name: 'Item 1' },
      { id: 2, name: 'Item 2' },
      { id: 3, name: 'Item 3' },
    ]);
    expect(result.current.totalPages).toBe(4); // 10 items / 3 per page = 4 pages
  });

  it('returns correct paginated items for middle page', () => {
    const { result } = renderHook(() =>
      usePagination({
        items: mockItems,
        currentPage: 2,
        itemsPerPage: 3,
      })
    );

    expect(result.current.paginatedItems).toHaveLength(3);
    expect(result.current.paginatedItems).toEqual([
      { id: 4, name: 'Item 4' },
      { id: 5, name: 'Item 5' },
      { id: 6, name: 'Item 6' },
    ]);
  });

  it('returns correct paginated items for last page', () => {
    const { result } = renderHook(() =>
      usePagination({
        items: mockItems,
        currentPage: 4,
        itemsPerPage: 3,
      })
    );

    expect(result.current.paginatedItems).toHaveLength(1); // Only 1 item on last page
    expect(result.current.paginatedItems).toEqual([
      { id: 10, name: 'Item 10' },
    ]);
  });

  it('handles empty items array', () => {
    const { result } = renderHook(() =>
      usePagination({
        items: [],
        currentPage: 1,
        itemsPerPage: 5,
      })
    );

    expect(result.current.paginatedItems).toHaveLength(0);
    expect(result.current.totalPages).toBe(0);
  });

  it('handles single item', () => {
    const singleItem = [{ id: 1, name: 'Only Item' }];
    
    const { result } = renderHook(() =>
      usePagination({
        items: singleItem,
        currentPage: 1,
        itemsPerPage: 5,
      })
    );

    expect(result.current.paginatedItems).toHaveLength(1);
    expect(result.current.paginatedItems[0]).toEqual({ id: 1, name: 'Only Item' });
    expect(result.current.totalPages).toBe(1);
  });

  it('handles page beyond total pages', () => {
    const { result } = renderHook(() =>
      usePagination({
        items: mockItems,
        currentPage: 10, // Way beyond actual pages
        itemsPerPage: 3,
      })
    );

    expect(result.current.paginatedItems).toHaveLength(0);
    expect(result.current.totalPages).toBe(4);
  });

  it('recalculates when items change', () => {
    const { result, rerender } = renderHook(
      ({ items }) =>
        usePagination({
          items,
          currentPage: 1,
          itemsPerPage: 3,
        }),
      {
        initialProps: { items: mockItems.slice(0, 5) },
      }
    );

    // Initial state
    expect(result.current.paginatedItems).toHaveLength(3);
    expect(result.current.totalPages).toBe(2);

    // Update items
    rerender({ items: mockItems });

    // Should recalculate
    expect(result.current.paginatedItems).toHaveLength(3);
    expect(result.current.totalPages).toBe(4);
  });

  it('recalculates when currentPage changes', () => {
    const { result, rerender } = renderHook(
      ({ currentPage }) =>
        usePagination({
          items: mockItems,
          currentPage,
          itemsPerPage: 3,
        }),
      {
        initialProps: { currentPage: 1 },
      }
    );

    // Initial state - page 1
    expect(result.current.paginatedItems[0]).toEqual({ id: 1, name: 'Item 1' });

    // Change to page 2
    rerender({ currentPage: 2 });

    // Should show different items
    expect(result.current.paginatedItems[0]).toEqual({ id: 4, name: 'Item 4' });
  });

  it('recalculates when itemsPerPage changes', () => {
    const { result, rerender } = renderHook(
      ({ itemsPerPage }) =>
        usePagination({
          items: mockItems,
          currentPage: 1,
          itemsPerPage,
        }),
      {
        initialProps: { itemsPerPage: 3 },
      }
    );

    // Initial state - 3 per page
    expect(result.current.paginatedItems).toHaveLength(3);
    expect(result.current.totalPages).toBe(4);

    // Change to 5 per page
    rerender({ itemsPerPage: 5 });

    // Should recalculate
    expect(result.current.paginatedItems).toHaveLength(5);
    expect(result.current.totalPages).toBe(2);
  });
});
