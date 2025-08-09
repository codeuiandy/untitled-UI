import React, { useState, useCallback } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "../ui/card";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Check, Mail, Plus, Users, X, Edit3 } from "lucide-react";

interface ActiveRole {
  id: string;
  name: string;
  lastActive: string;
  isDefault: boolean;
  permissions?: string[];
  description?: string;
}

interface RoleFormData {
  name: string;
  description: string;
  permissions: string[];
}

// Separate Modal component to prevent re-creation
const Modal = React.memo(({
  isOpen,
  onClose,
  title,
  children,
}: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
        <div className="flex items-center justify-between p-6 border-b">
          <h3 className="text-lg font-medium text-gray-900">{title}</h3>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>
        {children}
      </div>
    </div>
  );
});

// Separate RoleForm component to prevent re-creation
const RoleForm = React.memo(({
  formData,
  onFormDataChange,
  isDropdownOpen,
  onDropdownToggle,
  availablePermissions,
  onPermissionToggle,
  onPermissionRemove,
  onCancel,
  onSubmit,
  submitText,
}: {
  formData: RoleFormData;
  onFormDataChange: (field: keyof RoleFormData, value: any) => void;
  isDropdownOpen: boolean;
  onDropdownToggle: () => void;
  availablePermissions: string[];
  onPermissionToggle: (permission: string) => void;
  onPermissionRemove: (permission: string) => void;
  onCancel: () => void;
  onSubmit: () => void;
  submitText: string;
}) => {
  const handleNameChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    onFormDataChange('name', e.target.value);
  }, [onFormDataChange]);

  const handleDescriptionChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    onFormDataChange('description', e.target.value);
  }, [onFormDataChange]);

  const handlePermissionRemove = useCallback((permission: string) => (e: React.MouseEvent) => {
    e.stopPropagation();
    onPermissionRemove(permission);
  }, [onPermissionRemove]);

  return (
    <div className="p-6 space-y-4">
      <div>
        <Label className="text-sm font-medium text-gray-700 mb-1 block">
          Role Name
        </Label>
        <div className="flex items-center px-3 rounded-md border-gray-200 bg-white border shadow-sm focus-within:border-purple-500">
          <Users className="h-4 w-4 text-gray-500" />
          <input
            value={formData.name}
            onChange={handleNameChange}
            placeholder="Enter role name"
            className="text-sm p-2 border-0 font-light outline-none flex-1"
          />
        </div>
      </div>

      <div>
        <Label className="text-sm font-medium text-gray-700 mb-1 block">
          Description
        </Label>
        <div className="flex items-center px-3 rounded-md border-gray-200 bg-white border shadow-sm focus-within:border-purple-500">
          <Edit3 className="h-4 w-4 text-gray-500" />
          <input
            value={formData.description}
            onChange={handleDescriptionChange}
            placeholder="Enter role description"
            className="text-sm p-2 border-0 font-light outline-none flex-1"
          />
        </div>
      </div>

      <div>
        <Label className="text-sm font-medium text-gray-700 mb-2 block">
          Permissions
        </Label>
        <div className="relative">
          <div
            onClick={onDropdownToggle}
            className="min-h-[40px] w-full px-3 py-2 border border-gray-200 rounded-md cursor-pointer bg-white hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 shadow-sm"
          >
            {formData.permissions.length === 0 ? (
              <span className="text-gray-500 text-sm">
                Select permissions...
              </span>
            ) : (
              <div className="flex flex-wrap gap-1">
                {formData.permissions.map((permission) => (
                  <Badge
                    key={permission}
                    variant="secondary"
                    className="bg-purple-100 text-purple-700 hover:bg-purple-200 text-xs px-2 py-1"
                  >
                    <span className="capitalize">{permission}</span>
                    <button
                      onClick={handlePermissionRemove(permission)}
                      className="ml-1 hover:text-purple-900"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {isDropdownOpen && (
            <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg">
              <div className="py-1">
                {availablePermissions.map((permission) => (
                  <div
                    key={permission}
                    onClick={() => onPermissionToggle(permission)}
                    className={`flex items-center px-3 py-2 cursor-pointer hover:bg-gray-50 ${
                      formData.permissions.includes(permission)
                        ? "bg-purple-50 text-purple-700"
                        : "text-gray-700"
                    }`}
                  >
                    <div
                      className={`w-4 h-4 border rounded mr-3 flex items-center justify-center ${
                        formData.permissions.includes(permission)
                          ? "border-purple-600 bg-purple-600"
                          : "border-gray-300"
                      }`}
                    >
                      {formData.permissions.includes(permission) && (
                        <Check className="h-3 w-3 text-white" />
                      )}
                    </div>
                    <span className="capitalize">{permission}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-end space-x-3 pt-4">
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          onClick={onSubmit}
          disabled={!formData.name.trim()}
          className="bg-purple-600 hover:bg-purple-700"
        >
          {submitText}
        </Button>
      </div>
    </div>
  );
});

const UserRolesSection: React.FC = () => {
  const [alternativeEmail, setAlternativeEmail] = useState(
    "billing@untitledui.com"
  );
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingRole, setEditingRole] = useState<ActiveRole | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const [activeRoles, setActiveRoles] = useState<ActiveRole[]>([
    {
      id: "1",
      name: "Superadmin",
      lastActive: "04/2023",
      isDefault: true,
      permissions: ["read", "write", "delete", "admin"],
      description: "Full system access with all permissions",
    },
    {
      id: "2",
      name: "Developereadmin",
      lastActive: "01/2023",
      isDefault: false,
      permissions: ["read", "write"],
      description: "Development access with read and write permissions",
    },
    {
      id: "3",
      name: "Supportadmin",
      lastActive: "10/2022",
      isDefault: false,
      permissions: ["read"],
      description: "Support access with read-only permissions",
    },
  ]);

  const [formData, setFormData] = useState<RoleFormData>({
    name: "",
    description: "",
    permissions: [],
  });

  const availablePermissions = [
    "read",
    "write",
    "delete",
    "admin",
    "billing",
    "support",
  ];

  // Memoized handlers to prevent re-creation
  const handleSetDefault = useCallback((roleId: string) => {
    setActiveRoles((roles) =>
      roles.map((role) => ({
        ...role,
        isDefault: role.id === roleId,
      }))
    );
  }, []);

  const handleRoleClick = useCallback((roleId: string) => {
    handleSetDefault(roleId);
  }, [handleSetDefault]);

  const openAddModal = useCallback(() => {
    setFormData({ name: "", description: "", permissions: [] });
    setIsDropdownOpen(false);
    setShowAddModal(true);
  }, []);

  const openEditModal = useCallback((role: ActiveRole) => {
    setEditingRole(role);
    setFormData({
      name: role.name,
      description: role.description || "",
      permissions: role.permissions || [],
    });
    setIsDropdownOpen(false);
    setShowEditModal(true);
  }, []);

  const closeModals = useCallback(() => {
    setShowAddModal(false);
    setShowEditModal(false);
    setEditingRole(null);
    setIsDropdownOpen(false);
    setFormData({ name: "", description: "", permissions: [] });
  }, []);

  const handleFormDataChange = useCallback((field: keyof RoleFormData, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  }, []);

  const togglePermission = useCallback((permission: string) => {
    setFormData((prev) => ({
      ...prev,
      permissions: prev.permissions.includes(permission)
        ? prev.permissions.filter((p) => p !== permission)
        : [...prev.permissions, permission],
    }));
  }, []);

  const removePermission = useCallback((permission: string) => {
    setFormData((prev) => ({
      ...prev,
      permissions: prev.permissions.filter((p) => p !== permission),
    }));
  }, []);

  const handleDropdownToggle = useCallback(() => {
    setIsDropdownOpen(prev => !prev);
  }, []);

  const handleAddRole = useCallback(() => {
    if (!formData.name.trim()) return;

    const newRole: ActiveRole = {
      id: Date.now().toString(),
      name: formData.name,
      description: formData.description,
      permissions: formData.permissions,
      lastActive: new Date().toLocaleDateString("en-US", {
        month: "2-digit",
        year: "numeric",
      }),
      isDefault: false,
    };

    setActiveRoles((prev) => [...prev, newRole]);
    closeModals();
  }, [formData, closeModals]);

  const handleEditRole = useCallback(() => {
    if (!formData.name.trim() || !editingRole) return;

    setActiveRoles((prev) =>
      prev.map((role) =>
        role.id === editingRole.id
          ? {
              ...role,
              name: formData.name,
              description: formData.description,
              permissions: formData.permissions,
            }
          : role
      )
    );
    closeModals();
  }, [formData, editingRole, closeModals]);

  return (
    <div className="w-full max-w-4xl p-4 sm:p-6">
      <Card className="border-0 shadow-none bg-transparent">
        <CardHeader className="px-0 pb-4 mb-4 border border-b-gray-200 border-x-0 border-t-0">
          <CardTitle className="text-lg font-normal text-gray-900">
            User Roles
          </CardTitle>
          <CardDescription className="text-sm text-gray-600 font-light">
            Update your role details and information.
          </CardDescription>
        </CardHeader>
        <CardContent className="px-0 space-y-8">
          {/* Connected Email Section */}
          <div className="flex flex-col lg:flex-row lg:items-start gap-6">
            <div className="lg:w-64 flex-shrink-0">
              <Label className="text-sm font-normal text-gray-900 block mb-1">
                Connected email
              </Label>
              <div className="text-xs text-gray-500">Select role account</div>
            </div>

            <div className="flex-1 space-y-4">
              <div className="space-y-3">
                <div className="flex items-baseline space-x-3">
                  <div className="w-4 h-4 border border-purple-600 rounded-full flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-purple-600 rounded-full"></div>
                  </div>
                  <div>
                    <Label className="text-sm font-normal text-gray-900">
                      My account email
                    </Label>
                    <div className="text-xs text-gray-500">
                      olivia@untitledui.com
                    </div>
                  </div>
                </div>
              </div>

              {/* Alternative Email */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 border border-purple-600 rounded-full flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-purple-600 rounded-full"></div>
                  </div>
                  <Label className="text-sm font-normal text-gray-900">
                    An alternative email
                  </Label>
                </div>
                <div className="ml-7 flex items-center px-3 rounded-md border-gray-200 bg-white border shadow-sm">
                  <Mail className="h-4 w-4 text-gray-500" />
                  <input
                    value={alternativeEmail}
                    onChange={(e) => setAlternativeEmail(e.target.value)}
                    className="text-sm p-2 max-w-md border-0 font-light outline-none"
                    placeholder="Enter alternative email"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Active Role Section */}
          <div className="flex flex-col lg:flex-row lg:items-start gap-6">
            <div className="lg:w-64 flex-shrink-0">
              <Label className="text-sm font-medium text-gray-900 block mb-1">
                Active Role
              </Label>
              <p className="text-xs text-gray-500">
                Select active role available to this user
              </p>
            </div>

            <div className="flex-1 space-y-3">
              {activeRoles.map((role) => (
                <div
                  key={role.id}
                  onClick={() => handleRoleClick(role.id)}
                  className={`flex items-center justify-between p-4 rounded-lg border transition-all duration-200 cursor-pointer hover:bg-gray-50 ${
                    role.isDefault
                      ? "border-purple-200 bg-purple-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="flex items-start gap-x-3 w-full">
                    <div className="w-8 h-6 bg-white rounded flex items-center justify-center">
                      <Users className="w-4 h-4 text-gray-500" />
                    </div>
                    <div className="flex-1">
                      <div
                        className={`font-medium ${
                          role.isDefault ? "text-purple-600" : "text-gray-700"
                        } text-sm`}
                      >
                        {role.name}
                      </div>
                      <div
                        className={`text-sm ${
                          role.isDefault ? "text-purple-400" : "text-gray-500"
                        }`}
                      >
                        Last active {role.lastActive}
                      </div>
                      {role.description && (
                        <div className="text-xs text-gray-400 mt-1">
                          {role.description}
                        </div>
                      )}
                      <div className="space-x-3 mt-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSetDefault(role.id);
                          }}
                          className={`${
                            role.isDefault ? "text-purple-400" : "text-gray-500"
                          } hover:text-purple-700 hover:bg-purple-50 text-sm font-normal px-0 py-1.5 h-auto`}
                        >
                          {role.isDefault ? "Default role" : "Set as default"}
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            openEditModal(role);
                          }}
                          className="text-purple-600 hover:text-purple-700 hover:bg-purple-50 text-sm font-normal px-0 py-1.5 h-auto"
                        >
                          <Edit3 className="w-3 h-3 mr-1" />
                          Edit
                        </Button>
                      </div>
                    </div>
                    <div
                      className={`w-4 h-4 border rounded-full flex items-center justify-center ${
                        role.isDefault
                          ? "border-purple-600 bg-purple-600"
                          : "border-gray-300"
                      }`}
                    >
                      {role.isDefault && (
                        <Check className="h-2.5 w-2.5 text-white" />
                      )}
                    </div>
                  </div>
                </div>
              ))}

              <Button
                variant="ghost"
                size="sm"
                onClick={openAddModal}
                className="text-gray-500 hover:text-purple-700 hover:bg-purple-50 font-normal text-sm h-auto px-3 py-2"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add role to user
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Add Role Modal */}
      <Modal isOpen={showAddModal} onClose={closeModals} title="Add New Role">
        <RoleForm
          formData={formData}
          onFormDataChange={handleFormDataChange}
          isDropdownOpen={isDropdownOpen}
          onDropdownToggle={handleDropdownToggle}
          availablePermissions={availablePermissions}
          onPermissionToggle={togglePermission}
          onPermissionRemove={removePermission}
          onCancel={closeModals}
          onSubmit={handleAddRole}
          submitText="Add Role"
        />
      </Modal>

      {/* Edit Role Modal */}
      <Modal isOpen={showEditModal} onClose={closeModals} title="Edit Role">
        <RoleForm
          formData={formData}
          onFormDataChange={handleFormDataChange}
          isDropdownOpen={isDropdownOpen}
          onDropdownToggle={handleDropdownToggle}
          availablePermissions={availablePermissions}
          onPermissionToggle={togglePermission}
          onPermissionRemove={removePermission}
          onCancel={closeModals}
          onSubmit={handleEditRole}
          submitText="Save Changes"
        />
      </Modal>
    </div>
  );
};

export default UserRolesSection;