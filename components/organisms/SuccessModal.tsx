'use client';

import React from 'react';
import { Icon } from '../atoms/Icon';
import { Button } from '../atoms/Button';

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
      {/* Backdrop */}
      <div
        className="fixed inset-0 animate-fadeIn"
        style={{ background: 'rgba(15,23,42,0.65)', backdropFilter: 'blur(6px)' }}
        onClick={onClose}
      />

      {/* Dialog */}
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden animate-zoomIn">

        {/* Gradient top strip */}
        <div
          className="h-2 w-full"
          style={{ background: 'linear-gradient(90deg, #4a9767, #6b69ff, #e67e22)' }}
        />

        <div className="px-8 py-7 flex flex-col items-center text-center">
          {/* Close */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 transition-colors p-1.5 rounded-full hover:bg-slate-100"
          >
            <Icon name="X" size={16} />
          </button>

          {/* Animated icon ring */}
          <div className="relative mb-5">
            {/* Outer glow ring */}
            <div
              className="absolute inset-0 rounded-full animate-pulse-ring"
              style={{ background: 'transparent' }}
            />
            <div
              className="h-20 w-20 rounded-full flex items-center justify-center shadow-lg"
              style={{ background: 'linear-gradient(135deg, #e3f8e7 0%, #b5e8bd 100%)' }}
            >
              <div
                className="h-14 w-14 rounded-full flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #4a9767 0%, #15803d 100%)' }}
              >
                <Icon name="Check" size={28} className="text-white stroke-[3] animate-checkPop" />
              </div>
            </div>
          </div>

          {/* Heading */}
          <h3 className="text-xl font-bold text-slate-900 mb-2">
            {isEditMode ? 'Profile Updated!' : 'User Created!'}
          </h3>

          {/* Sub-text */}
          <p className="text-sm text-slate-500 mb-1 max-w-xs leading-relaxed">
            {isEditMode ? (
              <>
                Changes to{' '}
                <span className="font-semibold text-slate-700">{userName}</span>&apos;s profile
                have been saved successfully.
              </>
            ) : (
              <>
                A new user profile for{' '}
                <span className="font-semibold text-slate-700">{userName}</span> has been
                created and is now active in the system.
              </>
            )}
          </p>

          {/* Decorative divider */}
          <div className="flex items-center gap-2 my-5 w-full">
            <div className="flex-1 h-px bg-slate-100" />
            <span className="text-xs text-slate-400 font-medium px-2">What&apos;s next?</span>
            <div className="flex-1 h-px bg-slate-100" />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 w-full">
            <Button variant="secondary" onClick={onClose} className="flex-1">
              {isEditMode ? 'Close' : 'Add Another'}
            </Button>
            <Button
              variant="primary"
              onClick={onViewUsers}
              className="flex-1"
              rightIcon={<Icon name="ArrowRight" size={15} />}
            >
              View Users
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
