import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Download, MoreHorizontal, ArrowUpDown, Check, DownloadCloud } from 'lucide-react';
import { cn } from '../../lib/utils';

interface UserRole {
  id: string;
  name: string;
  type: string;
  dateCreated: string;
  status: 'Active' | 'In Active';
  roleUsers: {
    avatars: string[];
    count: number;
  };
}

const UserRolesTable: React.FC = () => {
  const userRoles: UserRole[] = [
    {
      id: '1',
      name: 'Superadmin',
      type: 'DEFAULT',
      dateCreated: 'Jan 1, 2023',
      status: 'Active',
      roleUsers: {
        avatars: [
          'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
          'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
          'https://images.pexels.com/photos/1674752/pexels-photo-1674752.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
          'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
          'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
        ],
        count: 2,
      },
    },
    {
      id: '2',
      name: 'Merchantadmin',
      type: 'DEFAULT',
      dateCreated: 'Feb 1, 2023',
      status: 'Active',
      roleUsers: {
        avatars: [
          'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
          'https://images.pexels.com/photos/1674752/pexels-photo-1674752.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
          'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
        ],
        count: 1,
      },
    },
    {
      id: '3',
      name: 'supportadmin',
      type: 'DEFAULT',
      dateCreated: 'Feb 1, 2023',
      status: 'Active',
      roleUsers: {
        avatars: [
          'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
          'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
          'https://images.pexels.com/photos/1674752/pexels-photo-1674752.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
        ],
        count: 0,
      },
    },
    {
      id: '4',
      name: 'sales personnel',
      type: 'CUSTOM',
      dateCreated: 'Mar 1, 2023',
      status: 'Active',
      roleUsers: {
        avatars: [
          'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
          'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
        ],
        count: 0,
      },
    },
    {
      id: '5',
      name: 'Deputy sales personnel',
      type: 'CUSTOM',
      dateCreated: 'Apr 1, 2023',
      status: 'In Active',
      roleUsers: {
        avatars: [
          'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
          'https://images.pexels.com/photos/1674752/pexels-photo-1674752.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
        ],
        count: 0,
      },
    },
    {
      id: '6',
      name: 'Developereadmin',
      type: 'SYSTEM-CUSTOM',
      dateCreated: 'May 1, 2023',
      status: 'Active',
      roleUsers: {
        avatars: [
          'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
          'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
        ],
        count: 0,
      },
    },
    {
      id: '7',
      name: 'Developer-basic',
      type: 'SYSTEM-CUSTOM',
      dateCreated: 'Jun 1, 2023',
      status: 'Active',
      roleUsers: {
        avatars: [
          'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
          'https://images.pexels.com/photos/1674752/pexels-photo-1674752.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
        ],
        count: 0,
      },
    },
  ];

  const renderAvatarGroup = (roleUsers: UserRole['roleUsers']) => {
    const { avatars, count } = roleUsers;
    const displayAvatars = avatars.slice(0, 4);
    const remainingCount = count > 0 ? count : Math.max(0, avatars.length - 4);
    
    return (
      <div className="flex -space-x-2">
        {displayAvatars.map((avatar, index) => (
          <Avatar key={index} className="w-8 h-8 border-2 border-white">
            <AvatarImage src={avatar} alt={`User ${index + 1}`} />
            <AvatarFallback>U{index + 1}</AvatarFallback>
          </Avatar>
        ))}
        {remainingCount > 0 && (
          <div className="w-8 h-8 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-xs font-medium text-gray-600">
            +{remainingCount}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="px-4 md:px-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-6">
        <div>
          <h3 className="text-lg font-medium text-gray-900">User Roles</h3>
        </div>
        <Button variant="outline" size="sm" className="mt-4 sm:mt-0 shadow-sm text-gray-600 font-normal w-fit">
          <DownloadCloud className="h-4 w-4 mr-2" />
          Download all
        </Button>
      </div>

      {/* Desktop Table View */}
      <div className="overflow-x-auto border border-gray-200 rounded-lg">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                <input
                    type="checkbox"
                    className="mr-3 h-4 w-4 top-1 relative text-[#6941C6] border-gray-300 rounded focus:ring-[#6941C6]"
                  />
                Name ↓
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Type
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">
                Date created
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Role users
              </th>
              <th className="relative px-6 py-3">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {userRoles.map((role, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <input
                    type="checkbox"
                    className="mr-3 h-4 w-4 top-1 relative text-[#6941C6] border-gray-300 rounded focus:ring-[#6941C6]"
                  />
                  <span className="text-sm font-medium text-gray-900">{role.name}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <Badge 
                    variant="secondary"
                    className={cn(
                      'text-sm text-gray-500 bg-transparent font-normal'
                    )}
                  >
                    {role.type}
                  </Badge>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-normal">
                  {role.dateCreated}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <Badge 
                    variant="secondary"
                    className={cn(
                      'text-sm font-normal bg-orange-400 text-orange-100 gap-1',
                      role.status === 'Active' && 'bg-green-100 text-green-700 font-normal',
                    )}
                  > 
                    {role.status === 'Active' && <Check className='size-3' />}
                    {role.status}
                  </Badge>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {renderAvatarGroup(role.roleUsers)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <Button variant="ghost" size="sm">
                    <DownloadCloud className="h-4 w-4 text-gray-500" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserRolesTable;