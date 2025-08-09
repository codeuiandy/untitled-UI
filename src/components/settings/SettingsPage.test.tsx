import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import SettingsPage from './SettingsPage';

// Mock the child components to avoid conflicts and simplify testing
jest.mock('./SettingsTabs', () => ({
  __esModule: true,
  default: ({ activeTab, onTabChange, isMobile }: any) => (
    <div data-testid="settings-tabs">
      <button onClick={() => onTabChange('profile')}>Profile</button>
      <button onClick={() => onTabChange('roles')}>Roles</button>
      <span>Active: {activeTab}</span>
    </div>
  ),
}));

jest.mock('./UserRolesSection', () => ({
  __esModule: true,
  default: () => (
    <div data-testid="user-roles-section">
      <h3>User Roles Section</h3>
      <p>Update your role details and information.</p>
    </div>
  ),
}));

jest.mock('./UserRolesTable', () => ({
  __esModule: true,
  default: () => (
    <div data-testid="user-roles-table">
      <h3>User Roles Table</h3>
    </div>
  ),
}));

describe('SettingsPage Component', () => {
  test('renders settings page with default roles tab', () => {
    render(<SettingsPage />);
    
    expect(screen.getByText('Settings')).toBeInTheDocument();
    expect(screen.getByText('Manage your team and preferences here.')).toBeInTheDocument();
    
    // Check that roles tab is active and content is shown
    expect(screen.getByText('Active: roles')).toBeInTheDocument();
    expect(screen.getByTestId('user-roles-section')).toBeInTheDocument();
    expect(screen.getByTestId('user-roles-table')).toBeInTheDocument();
    expect(screen.getByText('User Roles Section')).toBeInTheDocument();
  });

  test('shows coming soon message for non-roles tabs', () => {
    render(<SettingsPage />);
    
    // Click on a different tab (e.g., Profile)
    const profileTab = screen.getByText('Profile');
    fireEvent.click(profileTab);
    
    expect(screen.getByText('Profile settings coming soon...')).toBeInTheDocument();
    // User roles sections should not be visible
    expect(screen.queryByTestId('user-roles-section')).not.toBeInTheDocument();
    expect(screen.queryByTestId('user-roles-table')).not.toBeInTheDocument();
  });

  test('renders mobile version correctly', () => {
    render(<SettingsPage isMobile={true} />);
    
    expect(screen.getByText('Settings')).toBeInTheDocument();
    expect(screen.getByText('Manage your team and preferences here.')).toBeInTheDocument();
    
    // Mobile version should still show roles content by default
    expect(screen.getByTestId('user-roles-section')).toBeInTheDocument();
    expect(screen.getByTestId('user-roles-table')).toBeInTheDocument();
  });

  test('switches between tabs correctly', () => {
    render(<SettingsPage />);
    
    // Initially on roles tab
    expect(screen.getByText('Active: roles')).toBeInTheDocument();
    expect(screen.getByTestId('user-roles-section')).toBeInTheDocument();
    
    // Switch to profile tab
    const profileTab = screen.getByText('Profile');
    fireEvent.click(profileTab);
    
    expect(screen.getByText('Active: profile')).toBeInTheDocument();
    expect(screen.getByText('Profile settings coming soon...')).toBeInTheDocument();
    expect(screen.queryByTestId('user-roles-section')).not.toBeInTheDocument();
    
    // Switch back to roles tab
    const rolesTab = screen.getByText('Roles');
    fireEvent.click(rolesTab);
    
    expect(screen.getByText('Active: roles')).toBeInTheDocument();
    expect(screen.getByTestId('user-roles-section')).toBeInTheDocument();
    expect(screen.queryByText('Profile settings coming soon...')).not.toBeInTheDocument();
  });
});