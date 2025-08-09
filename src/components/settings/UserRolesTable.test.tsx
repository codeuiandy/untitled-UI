import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import UserRolesTable from './UserRolesTable';

// Mock the UI components
jest.mock('../ui/card', () => ({
  Card: ({ children, className }: { children: React.ReactNode; className?: string }) => 
    <div className={className}>{children}</div>,
  CardHeader: ({ children, className }: { children: React.ReactNode; className?: string }) => 
    <div className={className}>{children}</div>,
  CardTitle: ({ children, className }: { children: React.ReactNode; className?: string }) => 
    <div className={className}>{children}</div>,
  CardContent: ({ children, className }: { children: React.ReactNode; className?: string }) => 
    <div className={className}>{children}</div>,
}));

jest.mock('../ui/button', () => ({
  Button: ({ 
    children, 
    className, 
    variant, 
    size, 
    ...props 
  }: { 
    children: React.ReactNode; 
    className?: string; 
    variant?: string; 
    size?: string;
  } & React.ButtonHTMLAttributes<HTMLButtonElement>) => (
    <button className={className} {...props}>
      {children}
    </button>
  ),
}));

jest.mock('../ui/badge', () => ({
  Badge: ({ 
    children, 
    className, 
    variant 
  }: { 
    children: React.ReactNode; 
    className?: string; 
    variant?: string; 
  }) => (
    <span className={className}>{children}</span>
  ),
}));

jest.mock('../ui/avatar', () => ({
  Avatar: ({ children, className }: { children: React.ReactNode; className?: string }) => 
    <div className={className}>{children}</div>,
  AvatarFallback: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  AvatarImage: ({ src, alt }: { src?: string; alt?: string }) => <img src={src} alt={alt} />,
}));

jest.mock('../ui/table', () => ({
  Table: ({ children, className }: { children: React.ReactNode; className?: string }) => 
    <table className={className}>{children}</table>,
  TableBody: ({ children, className }: { children: React.ReactNode; className?: string }) => 
    <tbody className={className}>{children}</tbody>,
  TableCell: ({ children, className }: { children: React.ReactNode; className?: string }) => 
    <td className={className}>{children}</td>,
  TableHead: ({ children, className }: { children: React.ReactNode; className?: string }) => 
    <th className={className}>{children}</th>,
  TableHeader: ({ children, className }: { children: React.ReactNode; className?: string }) => 
    <thead className={className}>{children}</thead>,
  TableRow: ({ children, className }: { children: React.ReactNode; className?: string }) => 
    <tr className={className}>{children}</tr>,
}));

// Mock lucide-react icons
jest.mock('lucide-react', () => ({
  Download: ({ className }: { className?: string }) => <span className={className}>📥</span>,
  MoreHorizontal: ({ className }: { className?: string }) => <span className={className}>⋯</span>,
  ArrowUpDown: ({ className }: { className?: string }) => <span className={className}>↕</span>,
  Check: ({ className }: { className?: string }) => <span className={className}>✓</span>,
  DownloadCloud: ({ className }: { className?: string }) => <span className={className}>☁️</span>,
}));

// Mock the utils
jest.mock('../../lib/utils', () => ({
  cn: (...args: any[]) => args.filter(Boolean).join(' '),
}));

describe('UserRolesTable Component', () => {
  test('renders user roles table correctly', () => {
    render(<UserRolesTable />);
    
    expect(screen.getByText('User Roles')).toBeInTheDocument();
    expect(screen.getByText('Download all')).toBeInTheDocument();
    
    // Check for table headers
    expect(screen.getByText('Name ↓')).toBeInTheDocument();
    expect(screen.getByText('Type')).toBeInTheDocument();
    expect(screen.getByText('Date created')).toBeInTheDocument();
    expect(screen.getByText('Status')).toBeInTheDocument();
    expect(screen.getByText('Role users')).toBeInTheDocument();
  });

  test('displays all user roles', () => {
    render(<UserRolesTable />);
    
    expect(screen.getByText('Superadmin')).toBeInTheDocument();
    expect(screen.getByText('Merchantadmin')).toBeInTheDocument();
    expect(screen.getByText('supportadmin')).toBeInTheDocument();
    expect(screen.getByText('sales personnel')).toBeInTheDocument();
    expect(screen.getByText('Deputy sales personnel')).toBeInTheDocument();
    expect(screen.getByText('Developereadmin')).toBeInTheDocument();
    expect(screen.getByText('Developer-basic')).toBeInTheDocument();
  });

  test('displays role types correctly', () => {
    render(<UserRolesTable />);
    
    expect(screen.getAllByText('DEFAULT')).toHaveLength(3);
    expect(screen.getAllByText('CUSTOM')).toHaveLength(2);
    expect(screen.getAllByText('SYSTEM-CUSTOM')).toHaveLength(2);
  });

  test('displays status badges correctly', () => {
    render(<UserRolesTable />);
    
    // Check for Active status (6 roles should be active)
    const activeStatuses = screen.getAllByText('Active');
    expect(activeStatuses).toHaveLength(6);
    
    // Check for In Active status (1 role should be inactive)
    expect(screen.getByText('In Active')).toBeInTheDocument();
    
    // Check that active statuses have check marks
    const checkMarks = screen.getAllByText('✓');
    expect(checkMarks).toHaveLength(6); // 6 active roles should have check marks
  });

  test('displays dates correctly', () => {
    render(<UserRolesTable />);
    
    expect(screen.getByText('Jan 1, 2023')).toBeInTheDocument();
    expect(screen.getAllByText('Feb 1, 2023')).toHaveLength(2); // Two roles have this date
    expect(screen.getByText('Mar 1, 2023')).toBeInTheDocument();
    expect(screen.getByText('Apr 1, 2023')).toBeInTheDocument();
    expect(screen.getByText('May 1, 2023')).toBeInTheDocument();
    expect(screen.getByText('Jun 1, 2023')).toBeInTheDocument();
  });

  test('renders checkboxes for selection', () => {
    render(<UserRolesTable />);
    
    // Should have header checkbox plus one for each role (7 roles + 1 header = 8)
    const checkboxes = screen.getAllByRole('checkbox');
    expect(checkboxes).toHaveLength(8);
  });

  test('renders avatar groups for role users', () => {
    render(<UserRolesTable />);
    
    // Check that user avatars are rendered
    const avatarImages = screen.getAllByRole('img');
    expect(avatarImages.length).toBeGreaterThan(0);
    
    // Check for avatar fallbacks - actual count based on component logic:
    // Superadmin: 4 avatars (slice 5 to 4), Merchantadmin: 3, supportadmin: 3, 
    // sales personnel: 2, Deputy sales personnel: 2, Developereadmin: 2, Developer-basic: 2
    // Total: 4 + 3 + 3 + 2 + 2 + 2 + 2 = 18
    expect(screen.getAllByText(/U\d+/)).toHaveLength(18);
  });

  test('renders action buttons correctly', () => {
    render(<UserRolesTable />);
    
    // Should have download buttons for each row plus the main download button
    const downloadIcons = screen.getAllByText('☁️');
    expect(downloadIcons).toHaveLength(8); // 1 main + 7 row actions
  });
});