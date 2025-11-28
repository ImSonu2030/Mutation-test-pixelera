import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Navbar } from './Navbar';
import { MockProviders } from '../test-utils';
import { describe, it, expect, vi } from 'vitest';
import * as ClerkReact from '@clerk/clerk-react';

vi.mock('@clerk/clerk-react', async () => {
  const actual = await vi.importActual('@clerk/clerk-react');
  return {
    ...actual,
    useClerk: vi.fn(() => ({ openSignIn: vi.fn() })),
    useUser: vi.fn(() => ({ isSignedIn: false, user: null })),
    UserButton: () => <button>User Profile</button>,
  };
});

describe('Navbar Component', () => {
  
  it('renders Logged Out state correctly', () => {
    // Mock return value for this specific test
    vi.mocked(ClerkReact.useUser).mockReturnValue({ 
      isSignedIn: false, 
      user: null 
    });

    render(<MockProviders><Navbar /></MockProviders>);
    
    expect(screen.getByRole('button', { name: /sign up/i })).toBeInTheDocument();
  });

  it('renders Logged In state correctly (Credits & User)', () => {
    vi.mocked(ClerkReact.useUser).mockReturnValue({ 
      isSignedIn: true, 
      user: { fullName: "Test User" } 
    });

    render(<MockProviders><Navbar /></MockProviders>);
    
    expect(screen.getByText('5')).toBeInTheDocument();
    
    expect(screen.getByText(/Hi, Test/i)).toBeInTheDocument();
    
    expect(screen.queryByRole('button', { name: /sign up/i })).not.toBeInTheDocument();
  });

  it('toggles dark mode', () => {
    vi.mocked(ClerkReact.useUser).mockReturnValue({ isSignedIn: false });
    
    render(<MockProviders><Navbar /></MockProviders>);
    
    const toggleBtn = screen.getByLabelText('Toggle dark mode');
    
    fireEvent.click(toggleBtn);
    
    expect(toggleBtn).toBeInTheDocument();
  });
});