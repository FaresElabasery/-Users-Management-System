import React from 'react';
import { UserForm } from '@/components/organisms/UserForm';

export const metadata = {
  title: 'Create User Profile - Users Management System',
  description: 'Add a new member to the system by filling out their details across a secure multi-step workflow.',
};

export default function NewUserPage() {
  return (
    <div className="w-full">
      <UserForm mode="create" />
    </div>
  );
}
