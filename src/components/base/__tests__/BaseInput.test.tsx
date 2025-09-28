import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import BaseInput from '../BaseInput';

describe('BaseInput', () => {
  const mockOnChange = jest.fn();
  const mockOnClear = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders input with value', () => {
    render(
      <BaseInput
        value="test value"
        onChange={mockOnChange}
        placeholder="Enter text"
      />
    );
    
    const input = screen.getByDisplayValue('test value');
    expect(input).toBeInTheDocument();
  });

  it('calls onChange when input changes', () => {
    render(
      <BaseInput
        value=""
        onChange={mockOnChange}
      />
    );
    
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'new value' } });
    
    expect(mockOnChange).toHaveBeenCalledTimes(1);
  });

  it('shows clear button when showClearButton is true and has value', () => {
    render(
      <BaseInput
        value="some text"
        onChange={mockOnChange}
        onClear={mockOnClear}
        showClearButton={true}
      />
    );
    
    const clearButton = screen.getByRole('button');
    expect(clearButton).toBeInTheDocument();
  });

  it('hides clear button when value is empty', () => {
    render(
      <BaseInput
        value=""
        onChange={mockOnChange}
        onClear={mockOnClear}
        showClearButton={true}
      />
    );
    
    const clearButton = screen.queryByRole('button');
    expect(clearButton).not.toBeInTheDocument();
  });

  it('calls onClear when clear button is clicked', () => {
    render(
      <BaseInput
        value="text to clear"
        onChange={mockOnChange}
        onClear={mockOnClear}
        showClearButton={true}
      />
    );
    
    const clearButton = screen.getByRole('button');
    fireEvent.click(clearButton);
    
    expect(mockOnClear).toHaveBeenCalledTimes(1);
  });

  it('handles disabled state', () => {
    render(
      <BaseInput
        value="disabled input"
        onChange={mockOnChange}
        disabled={true}
      />
    );
    
    const input = screen.getByDisplayValue('disabled input');
    expect(input).toBeDisabled();
  });

  it('sets input type correctly', () => {
    render(
      <BaseInput
        value=""
        onChange={mockOnChange}
        type="email"
      />
    );
    
    const input = screen.getByRole('textbox');
    expect(input).toHaveAttribute('type', 'email');
  });

  it('defaults to text type', () => {
    render(
      <BaseInput
        value=""
        onChange={mockOnChange}
      />
    );
    
    const input = screen.getByRole('textbox');
    expect(input).toHaveAttribute('type', 'text');
  });

  it('sets id and name attributes', () => {
    render(
      <BaseInput
        value=""
        onChange={mockOnChange}
        id="test-input"
        name="testName"
      />
    );
    
    const input = screen.getByRole('textbox');
    expect(input).toHaveAttribute('id', 'test-input');
    expect(input).toHaveAttribute('name', 'testName');
  });

  it('sets data-testid when provided', () => {
    render(
      <BaseInput
        value=""
        onChange={mockOnChange}
        data-testid="test-input"
      />
    );
    
    expect(screen.getByTestId('test-input')).toBeInTheDocument();
  });

});
