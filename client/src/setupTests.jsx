import '@testing-library/jest-dom';
import { vi } from 'vitest';
import React from 'react';

// Global Mock for Clerk (Authentication)
vi.mock('@clerk/clerk-react', () => ({
  ClerkProvider: ({ children }) => <div>{children}</div>,
  useClerk: () => ({ openSignIn: vi.fn() }),
  useUser: () => ({ 
    isSignedIn: false, 
    user: { fullName: "Test User" } 
  }),
  UserButton: () => <button>User Profile</button>,
  useAuth: () => ({ getToken: vi.fn() }),
}));