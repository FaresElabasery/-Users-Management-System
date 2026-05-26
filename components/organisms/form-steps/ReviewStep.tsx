'use client';

import React from 'react';

import { UserFormValues } from '@/lib/validations/userSchema';
import { Country } from '@/lib/types';
import { cn } from '@/lib/utils';

import { Icon } from '@/components/atoms/Icon';

interface ReviewStepProps {
  values:    UserFormValues;
  countries: Country[];
}

export const ReviewStep: React.FC<ReviewStepProps> = ({ values, countries }) => {
  const selectedCountry = countries.find((c) => c.code === values.country);

  const rows: { label: string; value: string; muted?: boolean }[] = [
    { label: 'Name',      value: values.name                     },
    { label: 'Email',     value: values.email                    },
    { label: 'Gender',    value: values.gender                   },
    {
      label: 'Country',
      value: selectedCountry ? selectedCountry.name : 'Not provided',
      muted: !selectedCountry,
    },
    { label: 'Age',       value: values.age ? `${values.age}` : '—'  },
    { label: 'Category',  value: values.category || '—'               },
    {
      label: 'Interests',
      value: Array.isArray(values.interests) && values.interests.length > 0
        ? values.interests.join(', ')
        : 'None selected',
    },
  ];

  return (
    <div className="px-8 py-8 space-y-5 animate-fadeIn">
      <h3 className="text-lg font-bold text-slate-800">Review &amp; Submit</h3>

      {/* ── Summary table ── */}
      <div className="rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">
            User Summary
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {rows.map((row) => (
            <div key={row.label} className="flex items-center justify-between px-4 py-3">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
                {row.label}
              </span>
              <span className={cn('text-sm font-medium', row.muted ? 'text-slate-400 italic' : 'text-slate-700')}>
                {row.value}
              </span>
            </div>
          ))}

          {/* Avatar preview row */}
          {values.avatar && (
            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
                Avatar Preview
              </span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={values.avatar}
                alt="Avatar Preview"
                className="h-10 w-10 rounded-full object-cover border border-slate-200"
              />
            </div>
          )}
        </div>
      </div>

      {/* ── Ready banner ── */}
      <div
        className="flex items-start gap-3 px-4 py-3.5 rounded-xl border"
        style={{ background: '#f0fdf4', borderColor: '#b5e8bd' }}
      >
        <Icon name="CheckCircle" size={18} className="shrink-0 mt-0.5" color="#15803d" />
        <div>
          <p className="text-sm font-semibold" style={{ color: '#0e6a32' }}>
            Ready to submit
          </p>
          <p className="text-xs mt-0.5" style={{ color: '#15803d' }}>
            Review all information carefully before submitting. You can go back to make changes.
          </p>
        </div>
      </div>
    </div>
  );
};
