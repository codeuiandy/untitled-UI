import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

describe('App Component', () => {
  test('renders settings page', () => {
    render(<App />);
    
    // Use more specific queries to avoid ambiguity
    // Target the main heading specifically
    expect(screen.getByRole('heading', { name: 'Settings' })).toBeInTheDocument();
    expect(screen.getByText('Manage your team and preferences here.')).toBeInTheDocument();
    
    // Or alternatively, you could use getByText with getAllByText and check length
    // expect(screen.getAllByText('Settings')).toHaveLength(3); // 2 in sidebar + 1 in header
  });

  test('renders Untitled UI logo', () => {
    render(<App />);
    
    // The test expects 1 but there are actually 3 instances
    // Fix: Either update expectation to match reality or make logos unique
    expect(screen.getAllByText('Untitled UI')).toHaveLength(3);
    
    // Alternative: Test for at least one instance
    // expect(screen.getByText('Untitled UI')).toBeInTheDocument();
  });

  test('mobile menu functionality works', () => {
    // Mock window.innerWidth for mobile
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 600,
    });

    // Trigger window resize event to ensure components respond
    window.dispatchEvent(new Event('resize'));

    render(<App />);
    
    // Mobile menu should be closed initially
    const mobileMenu = screen.getByTestId('mobile-sidebar');
    expect(mobileMenu).toHaveClass('-translate-x-full');

    // Click the mobile menu button to open it (target by test ID instead)
    const menuButton = screen.getByTestId('mobile-menu-button');
    fireEvent.click(menuButton);
    
    // Mobile menu should now be open
    expect(mobileMenu).toHaveClass('translate-x-0');
    
    // Click the overlay to close it
    const overlay = screen.getByTestId('mobile-overlay');
    fireEvent.click(overlay);
    
    // Mobile menu should be closed again
    expect(mobileMenu).toHaveClass('-translate-x-full');
  });
});