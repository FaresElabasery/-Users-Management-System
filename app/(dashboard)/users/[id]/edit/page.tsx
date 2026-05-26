import React from 'react';
import { UserForm } from '@/components/organisms/UserForm';

export const metadata = {
  title: 'Edit User Profile - Users Management System',
  description: 'Update account details and residence settings for an existing system member.',
};

interface EditUserPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditUserPage({ params }: EditUserPageProps) {
  const { id } = await params;
  
  return (
    <div className="w-full">
      <UserForm mode="edit" userId={id} />
    </div>
  );
}
