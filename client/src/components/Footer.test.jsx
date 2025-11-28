import { render, screen } from '@testing-library/react';
import { Footer } from './Footer';
import { describe, it, expect } from 'vitest';

describe('Footer Component', () => {
  it('renders the copyright text correctly', () => {
    render(<Footer />);
    expect(screen.getByText(/Copyright © 2025/i)).toBeInTheDocument();
    expect(screen.getByText(/All rights reserved/i)).toBeInTheDocument();
  });

  it('renders the logo', () => {
    render(<Footer />);
    const logo = screen.getByAltText('Company Logo');
    expect(logo).toBeInTheDocument();
  });
});