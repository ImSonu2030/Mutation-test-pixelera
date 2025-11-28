import { render, screen } from '@testing-library/react';
import { Header } from './Header';
import { MockProviders } from '../test-utils';
import { describe, it, expect } from 'vitest';

describe('Header Component', () => {
  it('renders the hero text', () => {
    render(<MockProviders><Header /></MockProviders>);
    expect(screen.getByText(/Remove the/i)).toBeInTheDocument();
    expect(screen.getByText(/background/i)).toBeInTheDocument();
  });

  it('renders the upload button', () => {
    render(<MockProviders><Header /></MockProviders>);
    expect(screen.getByText(/Upload Your Image/i)).toBeInTheDocument();
  });
});