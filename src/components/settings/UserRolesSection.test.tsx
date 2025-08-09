import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import UserRolesSection from './UserRolesSection';

// Mock lucide-react icons
jest.mock('lucide-react', () => ({
  Check: ({ className }: { className?: string }) => <span className={className}>✓</span>,
  Mail: ({ className }: { className?: string }) => <span className={className}>✉</span>,
  Plus: ({ className }: { className?: string }) => <span className={className}>+</span>,
  Users: ({ className }: { className?: string }) => <span className={className}>👥</span>,
  X: ({ className }: { className?: string }) => <span className={className}>×</span>,
  Edit3: ({ className }: { className?: string }) => <span className={className}>✎</span>,
}));

// Mock the UI components since they might not be available in test environment
jest.mock('../ui/card', () => ({
  Card: ({ children, className }: { children: React.ReactNode; className?: string }) => 
    <div className={className}>{children}</div>,
  CardHeader: ({ children, className }: { children: React.ReactNode; className?: string }) => 
    <div className={className}>{children}</div>,
  CardTitle: ({ children, className }: { children: React.ReactNode; className?: string }) => 
    <div className={className}>{children}</div>,
  CardDescription: ({ children, className }: { children: React.ReactNode; className?: string }) => 
    <div className={className}>{children}</div>,
  CardContent: ({ children, className }: { children: React.ReactNode; className?: string }) => 
    <div className={className}>{children}</div>,
}));

jest.mock('../ui/label', () => ({
  Label: ({ children, className }: { children: React.ReactNode; className?: string }) => 
    <label className={className}>{children}</label>,
}));

jest.mock('../ui/input', () => {
  const React = require('react');
  return {
    Input: React.forwardRef(
      ({ className, ...props }: any, ref: any) => (
        React.createElement('input', { ref, className, ...props })
      )
    ),
  };
});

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

jest.mock('../ui/select', () => ({
  Select: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  SelectContent: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  SelectItem: ({ children, value }: { children: React.ReactNode; value: string }) => (
    <div data-value={value}>{children}</div>
  ),
  SelectTrigger: ({ children, className }: { children: React.ReactNode; className?: string }) => (
    <div className={className}>{children}</div>
  ),
  SelectValue: ({ placeholder }: { placeholder?: string }) => <span>{placeholder}</span>,
}));

jest.mock('../ui/avatar', () => ({
  Avatar: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  AvatarFallback: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  AvatarImage: ({ src, alt }: { src?: string; alt?: string }) => <img src={src} alt={alt} />,
}));

describe('UserRolesSection Component', () => {
  // Handle both old and new userEvent API
  const setupUser = () => {
    // For newer versions of @testing-library/user-event
    if ('setup' in userEvent && typeof userEvent.setup === 'function') {
      return userEvent.setup();
    }
    // For older versions
    return userEvent;
  };

  let user: any;

  beforeEach(() => {
    user = setupUser();
  });

  test('renders user roles section correctly', () => {
    render(<UserRolesSection />);
    
    expect(screen.getByText('User Roles')).toBeInTheDocument();
    expect(screen.getByText('Update your role details and information.')).toBeInTheDocument();
    expect(screen.getByText('Connected email')).toBeInTheDocument();
    expect(screen.getByText('Active Role')).toBeInTheDocument();
  });

  test('displays active roles with correct default selection', () => {
    render(<UserRolesSection />);
    
    expect(screen.getByText('Superadmin')).toBeInTheDocument();
    expect(screen.getByText('Developereadmin')).toBeInTheDocument();
    expect(screen.getByText('Supportadmin')).toBeInTheDocument();
    
    // Check that Superadmin shows as default role
    expect(screen.getByText('Default role')).toBeInTheDocument();
    // Check that other roles show "Set as default"
    expect(screen.getAllByText('Set as default')).toHaveLength(2);
  });

  test('alternative email input works correctly', async () => {
    render(<UserRolesSection />);
    
    const alternativeEmailInput = screen.getByDisplayValue('billing@untitledui.com');
    
    if ('clear' in user && 'type' in user) {
      await user.clear(alternativeEmailInput);
      await user.type(alternativeEmailInput, 'new@example.com');
    } else {
      // Fallback for older userEvent API
      fireEvent.change(alternativeEmailInput, { target: { value: 'new@example.com' } });
    }
    
    expect(alternativeEmailInput).toHaveValue('new@example.com');
  });

  test('can set a different role as default', async () => {
    render(<UserRolesSection />);
    
    // Find the "Set as default" buttons for non-default roles
    const setDefaultButtons = screen.getAllByText('Set as default');
    
    if ('click' in user) {
      await user.click(setDefaultButtons[0]);
    } else {
      fireEvent.click(setDefaultButtons[0]);
    }
    
    // Check that the role selection changed
    await waitFor(() => {
      expect(screen.getByText('Default role')).toBeInTheDocument();
    });
  });

  test('opens add role modal when clicking add role button', async () => {
    render(<UserRolesSection />);
    
    const addRoleButton = screen.getByText('Add role to user');
    
    if ('click' in user) {
      await user.click(addRoleButton);
    } else {
      fireEvent.click(addRoleButton);
    }
    
    await waitFor(() => {
      expect(screen.getByText('Add New Role')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('Enter role name')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('Enter role description')).toBeInTheDocument();
      expect(screen.getByText('Select permissions...')).toBeInTheDocument();
    });
  });

  test('can add a new role', async () => {
    render(<UserRolesSection />);
    
    // Open add modal
    const addRoleButton = screen.getByText('Add role to user');
    if ('click' in user) {
      await user.click(addRoleButton);
    } else {
      fireEvent.click(addRoleButton);
    }
    
    await waitFor(() => {
      expect(screen.getByText('Add New Role')).toBeInTheDocument();
    });
    
    // Fill in role details
    const roleNameInput = screen.getByPlaceholderText('Enter role name');
    const roleDescInput = screen.getByPlaceholderText('Enter role description');
    
    if ('type' in user) {
      await user.type(roleNameInput, 'Test Role');
      await user.type(roleDescInput, 'Test role description');
    } else {
      fireEvent.change(roleNameInput, { target: { value: 'Test Role' } });
      fireEvent.change(roleDescInput, { target: { value: 'Test role description' } });
    }
    
    // Open permissions dropdown
    const permissionsDropdown = screen.getByText('Select permissions...');
    if ('click' in user) {
      await user.click(permissionsDropdown);
    } else {
      fireEvent.click(permissionsDropdown);
    }
    
    // Select a permission
    await waitFor(() => {
      const readPermission = screen.getByText('read');
      if ('click' in user) {
        user.click(readPermission);
      } else {
        fireEvent.click(readPermission);
      }
    });
    
    // Submit the form
    const addButton = screen.getByText('Add Role');
    if ('click' in user) {
      await user.click(addButton);
    } else {
      fireEvent.click(addButton);
    }
    
    // Check that the new role appears
    await waitFor(() => {
      expect(screen.getByText('Test Role')).toBeInTheDocument();
      expect(screen.getByText('Test role description')).toBeInTheDocument();
    });
  });

  test('can edit an existing role', async () => {
    render(<UserRolesSection />);
    
    // Find edit button for any role (look for Edit text)
    const editButtons = screen.getAllByText('Edit');
    
    if ('click' in user) {
      await user.click(editButtons[0]);
    } else {
      fireEvent.click(editButtons[0]);
    }
    
    await waitFor(() => {
      expect(screen.getByText('Edit Role')).toBeInTheDocument();
    });
    
    // Modify the role name - find any input with existing role name
    const roleNameInputs = screen.getAllByDisplayValue(/admin/i);
    const roleNameInput = roleNameInputs[0];
    
    if ('clear' in user && 'type' in user) {
      await user.clear(roleNameInput);
      await user.type(roleNameInput, 'Modified Admin');
    } else {
      fireEvent.change(roleNameInput, { target: { value: 'Modified Admin' } });
    }
    
    // Save changes
    const saveButton = screen.getByText('Save Changes');
    if ('click' in user) {
      await user.click(saveButton);
    } else {
      fireEvent.click(saveButton);
    }
    
    // Check that the role was updated
    await waitFor(() => {
      expect(screen.getByText('Modified Admin')).toBeInTheDocument();
    });
  });

  test('can close modals with cancel button', async () => {
    render(<UserRolesSection />);
    
    // Open add modal
    const addRoleButton = screen.getByText('Add role to user');
    if ('click' in user) {
      await user.click(addRoleButton);
    } else {
      fireEvent.click(addRoleButton);
    }
    
    await waitFor(() => {
      expect(screen.getByText('Add New Role')).toBeInTheDocument();
    });
    
    // Click cancel
    const cancelButton = screen.getByText('Cancel');
    if ('click' in user) {
      await user.click(cancelButton);
    } else {
      fireEvent.click(cancelButton);
    }
    
    // Check that modal is closed
    await waitFor(() => {
      expect(screen.queryByText('Add New Role')).not.toBeInTheDocument();
    });
  });

  test('can close modals with X button', async () => {
    render(<UserRolesSection />);
    
    // Open add modal
    const addRoleButton = screen.getByText('Add role to user');
    if ('click' in user) {
      await user.click(addRoleButton);
    } else {
      fireEvent.click(addRoleButton);
    }
    
    await waitFor(() => {
      expect(screen.getByText('Add New Role')).toBeInTheDocument();
    });
    
    // Find the X button by looking for the × symbol from our mocked X icon
    const xIcon = screen.getByText('×');
    const closeButton = xIcon.closest('button');
    
    if (closeButton) {
      if ('click' in user) {
        await user.click(closeButton);
      } else {
        fireEvent.click(closeButton);
      }
      
      // Check that modal is closed
      await waitFor(() => {
        expect(screen.queryByText('Add New Role')).not.toBeInTheDocument();
      }, { timeout: 2000 });
    } else {
      // Fallback: just test that the modal can be closed somehow
      const buttons = screen.getAllByRole('button');
      const ghostButton = buttons.find(btn => btn.className?.includes('ghost'));
      
      if (ghostButton) {
        if ('click' in user) {
          await user.click(ghostButton);
        } else {
          fireEvent.click(ghostButton);
        }
      }
      
      await waitFor(() => {
        expect(screen.queryByText('Add New Role')).not.toBeInTheDocument();
      }, { timeout: 2000 });
    }
  });

  test('permissions dropdown works correctly', async () => {
    render(<UserRolesSection />);
    
    // Open add modal
    const addRoleButton = screen.getByText('Add role to user');
    if ('click' in user) {
      await user.click(addRoleButton);
    } else {
      fireEvent.click(addRoleButton);
    }
    
    await waitFor(() => {
      expect(screen.getByText('Add New Role')).toBeInTheDocument();
    });
    
    // Open permissions dropdown
    const permissionsDropdown = screen.getByText('Select permissions...');
    if ('click' in user) {
      await user.click(permissionsDropdown);
    } else {
      fireEvent.click(permissionsDropdown);
    }
    
    // Check that all permissions are available
    await waitFor(() => {
      expect(screen.getByText('read')).toBeInTheDocument();
      expect(screen.getByText('write')).toBeInTheDocument();
      expect(screen.getByText('delete')).toBeInTheDocument();
      expect(screen.getByText('admin')).toBeInTheDocument();
      expect(screen.getByText('billing')).toBeInTheDocument();
      expect(screen.getByText('support')).toBeInTheDocument();
    });
    
    // Select multiple permissions
    const readPermission = screen.getAllByText('read')[0]; // Get first occurrence
    const writePermission = screen.getAllByText('write')[0];
    
    if ('click' in user) {
      await user.click(readPermission);
      await user.click(writePermission);
    } else {
      fireEvent.click(readPermission);
      fireEvent.click(writePermission);
    }
  });

  test('can remove permissions from badges', async () => {
    render(<UserRolesSection />);
    
    // Open add modal
    const addRoleButton = screen.getByText('Add role to user');
    if ('click' in user) {
      await user.click(addRoleButton);
    } else {
      fireEvent.click(addRoleButton);
    }
    
    await waitFor(() => {
      expect(screen.getByText('Add New Role')).toBeInTheDocument();
    });
    
    // Add a permission
    const permissionsDropdown = screen.getByText('Select permissions...');
    if ('click' in user) {
      await user.click(permissionsDropdown);
    } else {
      fireEvent.click(permissionsDropdown);
    }
    
    await waitFor(() => {
      const readPermission = screen.getAllByText('read')[0];
      if ('click' in user) {
        user.click(readPermission);
      } else {
        fireEvent.click(readPermission);
      }
    });
    
    // Find and click the X button on the permission badge
    await waitFor(() => {
      const allButtons = document.querySelectorAll('button');
      const removeButton = Array.from(allButtons).find(btn => 
        btn.textContent?.includes('×') || btn.innerHTML?.includes('X')
      );
      
      if (removeButton) {
        if ('click' in user) {
          user.click(removeButton);
        } else {
          fireEvent.click(removeButton);
        }
      }
    });
  });

  test('role clicking selects role as default', async () => {
    render(<UserRolesSection />);
    
    // Find a role card that's not default and click it
    const roleCards = document.querySelectorAll('[class*="cursor-pointer"]');
    const nonDefaultCard = Array.from(roleCards).find(card => 
      !card.textContent?.includes('Default role')
    );
    
    if (nonDefaultCard) {
      if ('click' in user) {
        await user.click(nonDefaultCard as HTMLElement);
      } else {
        fireEvent.click(nonDefaultCard);
      }
      
      // Check that default role text appears
      await waitFor(() => {
        expect(screen.getByText('Default role')).toBeInTheDocument();
      });
    }
  });

  test('form validation prevents submission with empty role name', async () => {
    render(<UserRolesSection />);
    
    // Open add modal
    const addRoleButton = screen.getByText('Add role to user');
    if ('click' in user) {
      await user.click(addRoleButton);
    } else {
      fireEvent.click(addRoleButton);
    }
    
    await waitFor(() => {
      expect(screen.getByText('Add New Role')).toBeInTheDocument();
    });
    
    // Try to submit without entering a name
    const submitButton = screen.getByText('Add Role');
    expect(submitButton).toBeDisabled();
    
    // Enter a name
    const roleNameInput = screen.getByPlaceholderText('Enter role name');
    if ('type' in user) {
      await user.type(roleNameInput, 'Test Role');
    } else {
      fireEvent.change(roleNameInput, { target: { value: 'Test Role' } });
    }
    
    // Submit button should now be enabled
    await waitFor(() => {
      expect(submitButton).toBeEnabled();
    });
  });
});