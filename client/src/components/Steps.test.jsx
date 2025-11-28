import React from 'react';
import { render, screen } from '@testing-library/react';
import { Steps } from './Steps';
import { describe, it, expect } from 'vitest';

describe('Steps Component', () => {
  it('renders the 3 steps text', () => {
    render(<Steps />);
    expect(screen.getByText(/Remove Background in/i)).toBeInTheDocument();
    expect(screen.getByText(/Upload Image/i)).toBeInTheDocument();
  });
});