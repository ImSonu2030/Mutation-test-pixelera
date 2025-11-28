import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AppContext } from './context/AppContext';
import { vi } from 'vitest';

// Default mock values
const defaultContext = {
  credit: 5,
  loadCreditData: vi.fn(),
  removeBg: vi.fn(),
  image: null,
  resultImage: null,
  createOrder: vi.fn(),
  checkOut: vi.fn(),
};

export const MockProviders = ({ children, contextOverrides = {} }) => {
  return (
    <BrowserRouter>
      <AppContext.Provider value={{ ...defaultContext, ...contextOverrides }}>
        {children}
      </AppContext.Provider>
    </BrowserRouter>
  );
};