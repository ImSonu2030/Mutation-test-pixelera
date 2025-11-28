import React from 'react';
import { render, screen } from '@testing-library/react';
import { Testimonials } from './Testimonials';
import { describe, it, expect } from 'vitest';

describe('Testimonials Component', () => {
  it('renders customer reviews header', () => {
    render(<Testimonials />);
    expect(screen.getByText(/Customer Reviews/i)).toBeInTheDocument();
  });
});