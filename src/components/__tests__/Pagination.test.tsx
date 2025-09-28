import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Pagination from '../Pagination';

describe('Pagination', () => {
  const defaultProps = {
    currentPage: 3,
    totalPages: 10,
    onPreviousPage: jest.fn(),
    onNextPage: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders pagination controls', () => {
    render(<Pagination {...defaultProps} />);
    
    // Test that buttons exist and are functional, not their text
    const buttons = screen.getAllByRole('button');
    expect(buttons).toHaveLength(2);
  });

  it('calls onPreviousPage when first button is clicked', () => {
    render(<Pagination {...defaultProps} />);
    
    const buttons = screen.getAllByRole('button');
    fireEvent.click(buttons[0]); // First button (previous)
    expect(defaultProps.onPreviousPage).toHaveBeenCalledTimes(1);
  });

  it('calls onNextPage when second button is clicked', () => {
    render(<Pagination {...defaultProps} />);
    
    const buttons = screen.getAllByRole('button');
    fireEvent.click(buttons[1]); // Second button (next)
    expect(defaultProps.onNextPage).toHaveBeenCalledTimes(1);
  });

  it('disables first button on first page', () => {
    render(<Pagination {...defaultProps} currentPage={1} />);
    
    const buttons = screen.getAllByRole('button');
    expect(buttons[0]).toBeDisabled(); // Previous button
  });

  it('disables second button on last page', () => {
    render(<Pagination {...defaultProps} currentPage={10} />);
    
    const buttons = screen.getAllByRole('button');
    expect(buttons[1]).toBeDisabled(); // Next button
  });

  it('enables both buttons on middle page', () => {
    render(<Pagination {...defaultProps} currentPage={5} />);
    
    const buttons = screen.getAllByRole('button');
    expect(buttons[0]).not.toBeDisabled(); // Previous button
    expect(buttons[1]).not.toBeDisabled(); // Next button
  });

  it('applies custom className', () => {
    const { container } = render(
      <Pagination {...defaultProps} className="custom-class" />
    );
    
    expect(container.firstChild).toHaveClass('custom-class');
  });

  it('handles single page scenario', () => {
    render(<Pagination {...defaultProps} currentPage={1} totalPages={1} />);
    
    const buttons = screen.getAllByRole('button');
    expect(buttons).toHaveLength(2);
    expect(buttons[0]).toBeDisabled(); // Previous
    expect(buttons[1]).toBeDisabled(); // Next
  });

  it('does not call handlers when buttons are disabled', () => {
    render(<Pagination {...defaultProps} currentPage={1} />);
    
    const buttons = screen.getAllByRole('button');
    fireEvent.click(buttons[0]); // Disabled previous button
    
    expect(defaultProps.onPreviousPage).not.toHaveBeenCalled();
  });
});
