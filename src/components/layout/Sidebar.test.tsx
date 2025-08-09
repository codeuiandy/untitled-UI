import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Sidebar from './Sidebar';

describe('Sidebar Component', () => {
  test('renders all navigation items', () => {
    render(<Sidebar />);
    
    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
    expect(screen.getByText('Projects')).toBeInTheDocument();
    expect(screen.getByText('Tasks')).toBeInTheDocument();
    expect(screen.getByText('Reporting')).toBeInTheDocument();
    expect(screen.getByText('Users')).toBeInTheDocument();
    expect(screen.getByText('Support')).toBeInTheDocument();
    expect(screen.getByText('Settings')).toBeInTheDocument();
  });

  test('highlights active item correctly', () => {
    render(<Sidebar activeItem="Settings" />);
    
    const settingsLink = screen.getByText('Settings').closest('a');
    expect(settingsLink).toHaveClass('bg-gray-50');
    expect(settingsLink).toHaveClass('text-black');
  });

  test('displays dashboard count badge', () => {
    render(<Sidebar />);
    
    expect(screen.getByText('10')).toBeInTheDocument();
  });

  test('displays user profile information', () => {
    render(<Sidebar />);
    
    expect(screen.getByText('Olivia Rhye')).toBeInTheDocument();
    expect(screen.getByText('olivia@untitledui.com')).toBeInTheDocument();
  });

  test('displays new features announcement', () => {
    render(<Sidebar />);
    
    expect(screen.getByText('New features available!')).toBeInTheDocument();
    expect(screen.getByText('Check out the new dashboard view. Pages now load faster.')).toBeInTheDocument();
  });

  test('renders brand logo and name', () => {
    render(<Sidebar />);
    
    expect(screen.getByText('Untitled UI')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: '' })).toBeInTheDocument(); // Logo image
  });

  test('renders search input', () => {
    render(<Sidebar />);
    
    expect(screen.getByPlaceholderText('Search user')).toBeInTheDocument();
  });

  test('inactive item has correct styling', () => {
    render(<Sidebar activeItem="Settings" />);
    
    const homeLink = screen.getByText('Home').closest('a');
    expect(homeLink).toHaveClass('text-gray-600');
    expect(homeLink).not.toHaveClass('bg-gray-50');
    expect(homeLink).not.toHaveClass('text-black');
  });
});