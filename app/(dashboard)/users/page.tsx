'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useUsersList } from '@/lib/hooks/useUsers';
import { Typography } from '@/components/atoms/Typography';
import { ButtonWithIcon } from '@/components/molecules/ButtonWithIcon';
import { Spinner } from '@/components/atoms/Spinner';
import { Avatar } from '@/components/atoms/Avatar';
import { Badge } from '@/components/atoms/Badge';
import { Icon } from '@/components/atoms/Icon';
import { formatDate } from '@/lib/utils';

export default function UsersPage() {
  const router = useRouter();
  const { data: users = [], isLoading, error } = useUsersList();

  return (
    <div className="space-y-6">
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-neutral-200 pb-4">
        <div>
          <Typography variant="h1" className="mb-1">
            System Users
          </Typography>
          <Typography variant="body-sm" className="text-neutral-500">
            View, add and edit the registered system members.
          </Typography>
        </div>
        
        <ButtonWithIcon
          variant="primary"
          iconName="UserPlus"
          onClick={() => router.push('/users/new')}
        >
          Add New User
        </ButtonWithIcon>
      </div>

      {/* Main Content Area */}
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-4 bg-white border border-neutral-100 rounded-2xl shadow-xs">
          <Spinner size="lg" className="text-brand-500" />
          <Typography variant="body" className="text-neutral-500">
            Fetching registered users...
          </Typography>
        </div>
      ) : error ? (
        <div className="p-4 bg-red-50 border border-red-200 text-error rounded-xl flex items-center gap-3">
          <Icon name="AlertCircle" className="shrink-0" />
          <Typography variant="body-sm" className="font-semibold">
            Failed to retrieve users. Please refresh the page.
          </Typography>
        </div>
      ) : users.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 px-4 bg-white border border-dashed border-neutral-200 rounded-2xl text-center">
          <div className="h-12 w-12 rounded-full bg-neutral-50 flex items-center justify-center text-neutral-400 mb-4">
            <Icon name="Users" size={24} />
          </div>
          <Typography variant="h3" className="mb-2">
            No Users Registered
          </Typography>
          <Typography variant="body-sm" className="text-neutral-400 max-w-sm mb-6">
            There are no members currently registered in the in-memory database. Click the button below to add your first user.
          </Typography>
          <ButtonWithIcon
            variant="primary"
            iconName="UserPlus"
            onClick={() => router.push('/users/new')}
          >
            Create User Profile
          </ButtonWithIcon>
        </div>
      ) : (
        /* Simple preview cards to demonstrate in-memory DB operations (Phase 1 completion proof) */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {users.map((user) => (
            <div
              key={user.id}
              className="bg-white border border-neutral-100 shadow-xs rounded-xl p-5 flex flex-col justify-between hover:shadow-md hover:border-neutral-200 transition-all duration-200"
            >
              <div className="flex items-start gap-4">
                <Avatar name={user.name} size="md" />
                <div className="space-y-1 min-w-0 flex-1">
                  <Typography variant="body-lg" className="font-bold text-neutral-800 truncate">
                    {user.name}
                  </Typography>
                  <Typography variant="caption" className="text-neutral-400 block truncate">
                    {user.email}
                  </Typography>
                  <Typography variant="caption" className="text-neutral-400 block">
                    Gender: {user.gender} {user.country ? `• Country: ${user.country}` : ''}
                  </Typography>
                </div>
              </div>

              {/* Status & Action Info bar */}
              <div className="mt-5 pt-4 border-t border-neutral-50 flex items-center justify-between text-caption font-semibold">
                <div className="flex items-center gap-2">
                  <Badge variant={user.status}>{user.status}</Badge>
                  <span className="text-neutral-400">&bull;</span>
                  <span className="text-neutral-500">{user.role}</span>
                  <span className="text-neutral-400">&bull;</span>
                  <span className="text-neutral-500">Age: {user.age}</span>
                </div>
                
                <button
                  type="button"
                  onClick={() => router.push(`/users/${user.id}/edit`)}
                  className="flex items-center gap-1.5 text-brand-500 hover:text-brand-600 transition-colors p-1.5 rounded-lg hover:bg-brand-50"
                  aria-label={`Edit ${user.name}`}
                >
                  <Icon name="Edit" size={14} />
                  <span>Edit</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
