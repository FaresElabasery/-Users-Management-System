'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { Button } from '../atoms/Button';
import { Icon } from '../atoms/Icon';

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  onViewUsers: () => void;
  userName?: string;
  isEditMode?: boolean;
}

export const SuccessModal: React.FC<SuccessModalProps> = ({
  isOpen,
  onClose,
  onViewUsers,
  userName = '',
  isEditMode = false,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop overlay */}
      <div
        className="fixed inset-0 bg-neutral-900/60 backdrop-blur-sm animate-fadeIn"
        onClick={onClose}
      />
      
      {/* Modal Dialog Content */}
      <div
        className={cn(
          'relative w-full max-w-md bg-white rounded-2xl shadow-xl border border-neutral-100 p-6 flex flex-col items-center text-center',
          'animate-zoomIn duration-300'
        )}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-neutral-400 hover:text-neutral-600 transition-colors p-1 rounded-full hover:bg-neutral-50"
        >
          <Icon name="X" size={18} />
        </button>

        {/* Animated Checkmark Circle */}
        <div className="h-16 w-16 rounded-full bg-green-50 border border-green-100 flex items-center justify-center text-green-500 mb-4 animate-bounce">
          <Icon name="Check" size={32} className="stroke-[3]" />
        </div>

        {/* Heading */}
        <h3 className="text-h3 font-bold text-neutral-900 mb-2">
          {isEditMode ? 'User Updated Successfully!' : 'User Added Successfully!'}
        </h3>

        {/* Description */}
        <p className="text-body-sm text-neutral-500 mb-6 max-w-sm">
          {isEditMode ? (
            <>
              The profile information for <span className="font-semibold text-neutral-700">{userName}</span> has been successfully updated in the system.
            </>
          ) : (
            <>
              A new user profile for <span className="font-semibold text-neutral-700">{userName}</span> has been created. They can now access the system features.
            </>
          )}
        </p>

        {/* Action Button Row */}
        <div className="flex items-center gap-3 w-full">
          <Button
            variant="secondary"
            onClick={onClose}
            className="flex-1"
          >
            {isEditMode ? 'Close' : 'Add Another'}
          </Button>
          <Button
            variant="primary"
            onClick={onViewUsers}
            className="flex-1"
          >
            View Users
          </Button>
        </div>
      </div>
    </div>
  );
};
