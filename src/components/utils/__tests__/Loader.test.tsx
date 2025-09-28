import React from 'react';
import { render, screen } from '@testing-library/react';
import Loader from '../Loader';

describe('Loader', () => {
  it('renders loader when isLoading is true', () => {
    const { container } = render(<Loader isLoading={true} />);
    
    expect(container.firstChild).toBeInTheDocument();
  });

  it('does not render when isLoading is false', () => {
    const { container } = render(<Loader isLoading={false} />);
    
    expect(container.firstChild).toBeNull();
  });

});
