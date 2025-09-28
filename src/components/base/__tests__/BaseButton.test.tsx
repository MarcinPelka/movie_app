import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import BaseButton from '../BaseButton';

describe('BaseButton', () => {
  const mockOnClick = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders button correctly', () => {
    render(
      <BaseButton onClick={mockOnClick}>
        Click me
      </BaseButton>
    );
    
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('calls onClick when clicked', () => {
    render(
      <BaseButton onClick={mockOnClick}>
        Click me
      </BaseButton>
    );
    
    fireEvent.click(screen.getByRole('button'));
    expect(mockOnClick).toHaveBeenCalledTimes(1);
  });

  it('applies custom className', () => {
    render(
      <BaseButton onClick={mockOnClick} className="custom-class">
        Button
      </BaseButton>
    );
    
    const button = screen.getByRole('button');
    expect(button).toHaveClass('custom-class');
  });

  it('handles disabled state', () => {
    render(
      <BaseButton onClick={mockOnClick} disabled={true}>
        Disabled Button
      </BaseButton>
    );
    
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
    
    fireEvent.click(button);
    expect(mockOnClick).not.toHaveBeenCalled();
  });

  it('sets button type correctly', () => {
    render(
      <BaseButton onClick={mockOnClick} type="submit">
        Submit
      </BaseButton>
    );
    
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('type', 'submit');
  });

  it('defaults to button type', () => {
    render(
      <BaseButton onClick={mockOnClick}>
        Default
      </BaseButton>
    );
    
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('type', 'button');
  });

  it('sets data-testid when provided', () => {
    render(
      <BaseButton onClick={mockOnClick} data-testid="test-button">
        Test Button
      </BaseButton>
    );
    
    expect(screen.getByTestId('test-button')).toBeInTheDocument();
  });

  it('sets title attribute when provided', () => {
    render(
      <BaseButton onClick={mockOnClick} title="Button tooltip">
        Hover me
      </BaseButton>
    );
    
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('title', 'Button tooltip');
  });
});
